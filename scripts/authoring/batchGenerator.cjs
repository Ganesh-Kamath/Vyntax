/**
 * VYNTAX Resumable Batch Curriculum Generator
 * 
 * Executes autonomous, resilient batch generation workflows using Sarvam API:
 * - Resumable progress tracking via checkpoint file
 * - Integrated validation gate (syntax, assertions, pedagogy, duplicates)
 * - Persists all generated content into drafts repository
 * - Generates exercises, debugging challenges, output-predictions, mini-projects, assessments
 */

const fs = require('fs');
const path = require('path');
const { SarvamAuthoringService } = require('./sarvamService.cjs');
const { buildPrompt } = require('./sarvamPromptEngine.cjs');
const { validateContentItem } = require('./contentValidator.cjs');
const { saveDraft, listDrafts } = require('./draftStorageService.cjs');

const CHECKPOINT_FILE = path.resolve(__dirname, '../../src/curriculum/drafts/.batch_checkpoint.json');
const CONTENT_DIR = path.resolve(__dirname, '../../src/curriculum/python/content');

function loadCheckpoint() {
  if (fs.existsSync(CHECKPOINT_FILE)) {
    try {
      return JSON.parse(fs.readFileSync(CHECKPOINT_FILE, 'utf8'));
    } catch (e) {
      return { completedTasks: [], stats: {} };
    }
  }
  return { completedTasks: [], stats: {} };
}

function saveCheckpoint(state) {
  const dir = path.dirname(CHECKPOINT_FILE);
  if (!fs.existsSync(dir)) fs.mkdirSync(dir, { recursive: true });
  fs.writeFileSync(CHECKPOINT_FILE, JSON.stringify(state, null, 2), 'utf8');
}

/**
 * Loads existing items from a lesson file to supply to the duplicate detector
 */
function loadExistingLessonItems(unitDirName, lessonFileName) {
  const lessonPath = path.join(CONTENT_DIR, unitDirName, lessonFileName);
  if (!fs.existsSync(lessonPath)) return [];
  try {
    const data = JSON.parse(fs.readFileSync(lessonPath, 'utf8'));
    return Array.isArray(data.items) ? data.items : [];
  } catch (e) {
    return [];
  }
}

class BatchCurriculumGenerator {
  constructor(model = null) {
    this.sarvam = new SarvamAuthoringService();
    if (model) {
      this.sarvam.model = model;
    } else if (!process.env.SARVAM_MODEL || process.env.SARVAM_MODEL === 'sarvam-105b') {
      // Use conversations model for batch tasks to guarantee fast JSON generation without reasoning timeouts
      this.sarvam.model = 'sarvam-105b-conversations';
    }
  }

  async runBatchItem({
    taskId,
    unit,
    lesson,
    unitTitle,
    lessonTitle,
    contentType,
    concept,
    difficulty = 'medium',
    instructions = '',
    quantity = 1
  }) {
    const checkpoint = loadCheckpoint();
    if (checkpoint.completedTasks.includes(taskId)) {
      console.log(`[Batch] Skipping already completed task: ${taskId}`);
      return { skipped: true, taskId };
    }

    console.log(`[Batch] Generating ${contentType} for ${unit}/${lesson} (${concept})...`);

    // Fetch existing items for context & duplicate avoidance
    const existingItems = loadExistingLessonItems(unit, lesson);
    const existingSnippets = existingItems.slice(0, 5).map(item => item.prompt || item.title || '');

    const { systemPrompt, userPrompt, schemaHint } = buildPrompt({
      contentType,
      unitTitle,
      lessonTitle,
      concept,
      difficulty,
      quantity,
      additionalInstructions: instructions,
      existingContentSnippets: existingSnippets
    });

    try {
      const response = await this.sarvam.generateStructuredJson({
        systemPrompt,
        userPrompt,
        schemaHint,
        temperature: 0.25,
        max_tokens: 3000
      });

      const generatedData = response.data;

      // If response is an array or object with items
      const itemsToProcess = Array.isArray(generatedData)
        ? generatedData
        : Array.isArray(generatedData.items)
        ? generatedData.items
        : [generatedData];

      const savedDrafts = [];

      for (let i = 0; i < itemsToProcess.length; i++) {
        const item = itemsToProcess[i];
        
        // Run full validation gate
        const validation = validateContentItem(item, existingItems);

        // Save as persistent draft
        const draftId = `draft_${unit}_${lesson.replace(/\.json$/, '')}_${contentType}_${Date.now()}_${i + 1}`;
        const draft = saveDraft({
          id: draftId,
          targetUnit: unit,
          targetLesson: lesson,
          contentType,
          status: validation.isValid ? 'reviewed' : 'draft',
          qualityScore: validation.qualityScore,
          data: item,
          validation
        });

        savedDrafts.push(draft);
        console.log(`  ✓ Draft saved [${draft.id}]: Quality Score ${draft.qualityScore}/100, Valid: ${validation.isValid}`);
      }

      // Mark task as completed in checkpoint
      checkpoint.completedTasks.push(taskId);
      checkpoint.stats = checkpoint.stats || {};
      checkpoint.stats[contentType] = (checkpoint.stats[contentType] || 0) + itemsToProcess.length;
      saveCheckpoint(checkpoint);

      return {
        success: true,
        taskId,
        savedCount: savedDrafts.length,
        drafts: savedDrafts
      };
    } catch (err) {
      console.error(`[Batch] Error generating ${taskId}:`, err.message);
      return {
        success: false,
        taskId,
        error: err.message
      };
    }
  }

  /**
   * Run a high-volume batch campaign across target units
   */
  async runCampaign(tasks, delayMs = 1200) {
    console.log(`[Batch] Starting campaign of ${tasks.length} tasks...`);
    const results = [];

    for (let i = 0; i < tasks.length; i++) {
      const task = tasks[i];
      console.log(`[Batch] Progress: Task ${i + 1}/${tasks.length}`);
      const res = await this.runBatchItem(task);
      results.push(res);

      if (!res.skipped && i < tasks.length - 1) {
        await new Promise(r => setTimeout(r, delayMs));
      }
    }

    return results;
  }
}

module.exports = {
  BatchCurriculumGenerator,
  loadCheckpoint,
  saveCheckpoint
};

