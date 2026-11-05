/**
 * VYNTAX Persistent Draft Storage & Publishing Service
 * 
 * Manages drafts separated from published canonical curriculum:
 * - Persistent disk storage under `src/curriculum/drafts/`
 * - Filter and retrieve drafts by unit, lesson, contentType, status
 * - Non-destructive publishing into canonical lesson files with automated course re-indexing
 */

const fs = require('fs');
const path = require('path');
const { spawnSync } = require('child_process');
const { inferMisconceptionTag, verifyOutputPredictionSnippet } = require('./contentValidator.cjs');

const DRAFTS_DIR = path.resolve(__dirname, '../../src/curriculum/drafts');
const CONTENT_DIR = path.resolve(__dirname, '../../src/curriculum/python/content');
const GENERATE_COURSE_SCRIPT = path.resolve(__dirname, '../tools/generate-python-course.cjs');

function ensureDraftsDir() {
  if (!fs.existsSync(DRAFTS_DIR)) {
    fs.mkdirSync(DRAFTS_DIR, { recursive: true });
  }
}

/**
 * List all saved drafts with optional filters
 */
function listDrafts({ unit = null, lesson = null, contentType = null, status = null } = {}) {
  ensureDraftsDir();
  const files = fs.readdirSync(DRAFTS_DIR).filter(f => f.endsWith('.json'));
  const drafts = [];

  for (const file of files) {
    try {
      const fullPath = path.join(DRAFTS_DIR, file);
      const raw = fs.readFileSync(fullPath, 'utf8');
      const draft = JSON.parse(raw);

      if (unit && draft.targetUnit !== unit) continue;
      if (lesson && draft.targetLesson !== lesson) continue;
      if (contentType && draft.contentType !== contentType) continue;
      if (status && draft.status !== status) continue;

      drafts.push(draft);
    } catch (e) {
      // skip corrupted file
    }
  }

  // Sort by updatedAt descending
  drafts.sort((a, b) => new Date(b.updatedAt || b.createdAt) - new Date(a.updatedAt || a.createdAt));
  return drafts;
}

/**
 * Get a single draft by ID
 */
function getDraft(id) {
  ensureDraftsDir();
  const safeId = path.basename(id).replace(/[^a-zA-Z0-9_\-.]/g, '');
  const filePath = path.join(DRAFTS_DIR, `${safeId}.json`);
  if (!fs.existsSync(filePath)) {
    return null;
  }
  return JSON.parse(fs.readFileSync(filePath, 'utf8'));
}

/**
 * Save or update a draft
 */
function saveDraft(draftData) {
  ensureDraftsDir();
  const now = new Date().toISOString();
  const id = draftData.id || `draft_${draftData.targetUnit || 'unit'}_${Date.now()}_${Math.random().toString(36).substring(2, 7)}`;
  const safeId = path.basename(id).replace(/[^a-zA-Z0-9_\-.]/g, '');

  const existing = getDraft(safeId);
  const draft = {
    id: safeId,
    targetUnit: draftData.targetUnit || 'unit_01',
    targetLesson: draftData.targetLesson || '',
    contentType: draftData.contentType || 'coding_exercise',
    status: draftData.status || (existing ? existing.status : 'draft'),
    qualityScore: typeof draftData.qualityScore === 'number' ? draftData.qualityScore : 0,
    data: draftData.data || {},
    validation: draftData.validation || null,
    createdAt: existing ? existing.createdAt : now,
    updatedAt: now
  };

  const filePath = path.join(DRAFTS_DIR, `${safeId}.json`);
  fs.writeFileSync(filePath, JSON.stringify(draft, null, 2), 'utf8');
  return draft;
}

/**
 * Delete a draft by ID
 */
function deleteDraft(id) {
  ensureDraftsDir();
  const safeId = path.basename(id).replace(/[^a-zA-Z0-9_\-.]/g, '');
  const filePath = path.join(DRAFTS_DIR, `${safeId}.json`);
  if (fs.existsSync(filePath)) {
    fs.unlinkSync(filePath);
    return true;
  }
  return false;
}

/**
 * Publish an approved draft directly into the target canonical lesson JSON
 */
function publishDraft(id) {
  const draft = getDraft(id);
  if (!draft) {
    throw new Error(`Draft not found: ${id}`);
  }

  const { targetUnit, targetLesson, data } = draft;
  if (!targetUnit || !targetLesson) {
    throw new Error('Draft is missing targetUnit or targetLesson configuration.');
  }

  const lessonPath = path.join(CONTENT_DIR, targetUnit, targetLesson);
  if (!fs.existsSync(lessonPath)) {
    throw new Error(`Target lesson file does not exist: ${lessonPath}`);
  }

  const lessonJson = JSON.parse(fs.readFileSync(lessonPath, 'utf8'));
  if (!Array.isArray(lessonJson.items)) {
    lessonJson.items = [];
  }

  // Determine lessonId prefix (e.g. "1.1")
  const lessonId = lessonJson.lesson_id || targetLesson.split('_')[0] || 'item';

  // Format the item into VYNTAX question schema
  const existingCount = lessonJson.items.length;
  const nextNum = existingCount + 1;
  const canonicalId = `${lessonId}_gen_${nextNum}`;

  const itemToInsert = {
    id: canonicalId,
    type: data.type || (draft.contentType === 'debugging_challenge' ? 'debugging' : draft.contentType === 'output_prediction' ? 'output_prediction' : 'code_writing'),
    concept: data.concept || lessonJson.title.toLowerCase().replace(/\s+/g, '_'),
    skill: data.skill || 'application',
    difficulty: data.difficulty || 'medium',
    prerequisites: [],
    prompt: data.prompt || data.title || '',
    explanation: data.explanation || '',
    mental_model: data.mental_model || '',
    misconception_tag: data.misconception_tag || inferMisconceptionTag(data.concept || lessonJson.title, data.type || draft.contentType, data.error_type),
    progressive_hints: Array.isArray(data.progressive_hints) && data.progressive_hints.length === 3
      ? data.progressive_hints
      : [
          'Recall: Review the core syntax and operation rules for this concept.',
          'Next Step: Break the problem into the immediate next step.',
          'Structural Clue: Look closely at matching types, delimiters, and operators.'
        ],
    hint: Array.isArray(data.progressive_hints) && data.progressive_hints.length > 0
      ? data.progressive_hints[0]
      : 'Review the concept rules.'
  };

  // Add specific fields based on item type
  if (data.starter_code || data.buggy_code) {
    itemToInsert.starter_code = data.starter_code || data.buggy_code;
  }
  if (data.solution_code) {
    itemToInsert.solution_code = data.solution_code;
  }
  if (data.code_snippet) {
    itemToInsert.code_snippet = data.code_snippet;
    if (itemToInsert.type === 'output_prediction' || itemToInsert.type === 'code_prediction') {
      const predRes = verifyOutputPredictionSnippet(data.code_snippet);
      if (predRes.success) {
        itemToInsert.correct_answer = predRes.stdout;
        itemToInsert.expected_output = predRes.stdout;
      }
    }
  }
  if (data.correct_answer && !itemToInsert.correct_answer) {
    itemToInsert.correct_answer = data.correct_answer;
  }
  if (Array.isArray(data.options)) {
    itemToInsert.options = data.options.map(opt => typeof opt === 'string' ? opt : (opt.text || opt.id));
  }
  if (Array.isArray(data.test_cases)) {
    itemToInsert.test_cases = data.test_cases;
  }

  // Append item
  lessonJson.items.push(itemToInsert);

  // Write updated lesson JSON with clean formatting
  fs.writeFileSync(lessonPath, JSON.stringify(lessonJson, null, 2) + '\n', 'utf8');

  // Mark draft as published
  draft.status = 'published';
  draft.updatedAt = new Date().toISOString();
  draft.publishedCanonicalId = canonicalId;
  saveDraft(draft);

  // Re-generate course caches so the app and tests pick it up immediately
  const genResult = spawnSync('node', [GENERATE_COURSE_SCRIPT], { encoding: 'utf8' });

  return {
    success: true,
    publishedId: canonicalId,
    totalItems: lessonJson.items.length,
    generatorOutput: (genResult.stdout || '').trim()
  };
}

module.exports = {
  DRAFTS_DIR,
  listDrafts,
  getDraft,
  saveDraft,
  deleteDraft,
  publishDraft
};

