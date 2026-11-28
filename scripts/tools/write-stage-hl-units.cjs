#!/usr/bin/env node
const fs = require('fs');
const path = require('path');
const { LESSONS_PART1 } = require('./stage-hl-part1.cjs');
const { LESSONS_PART2 } = require('./stage-hl-part2.cjs');

const CONTENT_DIR = path.resolve(__dirname, '../../src/curriculum/python/content');
const MANIFEST_PATH = path.resolve(__dirname, '../../src/curriculum/python/manifest.json');
const SYLLABUS_PATH = path.resolve(__dirname, '../../src/curriculum/python/PYTHON_MASTER_SYLLABUS.txt');

const ALL_NEW_LESSONS = [...LESSONS_PART1, ...LESSONS_PART2];

const UNIT_META = {
  44: { unit_id: 'unit_44', title: 'Professional Python Workflows & Architecture' },
  45: { unit_id: 'unit_45', title: 'Modern Backend Engineering: FastAPI, Auth & PostgreSQL' },
  46: { unit_id: 'unit_46', title: 'Data Science with NumPy & Pandas' },
  47: { unit_id: 'unit_47', title: 'Mathematics for Machine Learning' },
  48: { unit_id: 'unit_48', title: 'Machine Learning with Scikit-Learn' },
  49: { unit_id: 'unit_49', title: 'Deep Learning & Neural Networks with PyTorch' },
  50: { unit_id: 'unit_50', title: 'Modern AI: Transformers, LLMs & RAG' }
};

let writtenFiles = 0;
let totalItems = 0;

const lessonsByUnit = new Map();
for (const entry of ALL_NEW_LESSONS) {
  const uDir = path.join(CONTENT_DIR, entry.unitDir);
  fs.mkdirSync(uDir, { recursive: true });
  const outPath = path.join(uDir, entry.fileName);
  fs.writeFileSync(outPath, JSON.stringify(entry.data, null, 2));
  writtenFiles++;
  totalItems += entry.data.items.length;

  const uNum = entry.data.unit_num;
  if (!lessonsByUnit.has(uNum)) lessonsByUnit.set(uNum, []);
  lessonsByUnit.get(uNum).push(entry);
}

// Update manifest.json
const manifest = JSON.parse(fs.readFileSync(MANIFEST_PATH, 'utf8'));
manifest.units = manifest.units.filter(u => !Object.values(UNIT_META).some(m => m.unit_id === u.unit_id));

for (const uNum of [44, 45, 46, 47, 48, 49, 50]) {
  const meta = UNIT_META[uNum];
  const entries = lessonsByUnit.get(uNum) || [];
  manifest.units.push({
    unit_id: meta.unit_id,
    title: meta.title,
    lessons: entries.map(e => ({
      lesson_id: e.data.lesson_id,
      title: e.data.title,
      file: `python_content/${e.unitDir}/${e.fileName}`,
      item_count: e.data.items.length,
      is_project: false,
      concepts: Array.from(new Set(e.data.items.map(i => i.concept))),
      skills: Array.from(new Set(e.data.items.map(i => i.skill)))
    }))
  });
}
fs.writeFileSync(MANIFEST_PATH, JSON.stringify(manifest, null, 2));

// Update PYTHON_MASTER_SYLLABUS.txt
let syllabus = fs.readFileSync(SYLLABUS_PATH, 'utf8');
const marker = '44. Professional Python Workflows & Architecture';
if (!syllabus.includes(marker)) {
  const additions = [''];
  for (const uNum of [44, 45, 46, 47, 48, 49, 50]) {
    additions.push(`${uNum}. ${UNIT_META[uNum].title}`);
    for (const e of lessonsByUnit.get(uNum) || []) {
      additions.push(`    ${e.data.lesson_id} ${e.data.title}`);
    }
    additions.push('');
  }
  syllabus = syllabus.trimEnd() + '\n\n' + additions.join('\n');
  fs.writeFileSync(SYLLABUS_PATH, syllabus);
}

console.log(`Generated ${writtenFiles} lesson files across Units 44–50 (${totalItems} exercises).`);
