const fs = require('fs');
const path = require('path');

const { buildLessonsForUnits } = require('./jsweb-catalog-1.cjs');
const { UNIT_SPECS_1 } = require('./jsweb-catalog-1.cjs');
const { UNIT_SPECS_2 } = require('./jsweb-catalog-2.cjs');
const { UNIT_SPECS_3 } = require('./jsweb-catalog-3.cjs');
const { UNIT_SPECS_4 } = require('./jsweb-catalog-4.cjs');
const { UNIT_SPECS_5 } = require('./jsweb-catalog-5.cjs');

const ALL_SPECS = [
  ...UNIT_SPECS_1,
  ...UNIT_SPECS_2,
  ...UNIT_SPECS_3,
  ...UNIT_SPECS_4,
  ...UNIT_SPECS_5,
];

const OUT_ROOT = path.resolve('src/curriculum/javascript-web');
const CONTENT_DIR = path.join(OUT_ROOT, 'content');

const PATH_OFFSETS = [0, -0.6, 0.6, -0.5, 0.5, 0, -0.7, 0.7];
const PALETTES = [
  { themeColor: '#F59E0B', accentBg: '#FFFBEB' }, // Amber (JS)
  { themeColor: '#10B981', accentBg: '#ECFDF5' }, // Emerald
  { themeColor: '#3B82F6', accentBg: '#EFF6FF' }, // Blue
  { themeColor: '#8B5CF6', accentBg: '#F5F3FF' }, // Purple
  { themeColor: '#06B6D4', accentBg: '#ECFEFF' }, // Cyan
  { themeColor: '#EC4899', accentBg: '#FDF2F8' }, // Pink
  { themeColor: '#6366F1', accentBg: '#EEF2FF' }, // Indigo
  { themeColor: '#14B8A6', accentBg: '#F0FDFA' }, // Teal
  { themeColor: '#F97316', accentBg: '#FFF7ED' }, // Orange
  { themeColor: '#E11D48', accentBg: '#FFF1F2' }, // Rose
];

function getIconForLesson(title, unitTitle) {
  const t = `${title} ${unitTitle}`.toLowerCase();
  if (t.includes('html') || t.includes('svg') || t.includes('canvas')) return 'file-text';
  if (t.includes('css') || t.includes('layout') || t.includes('animation')) return 'sparkles';
  if (t.includes('dom') || t.includes('event') || t.includes('browser')) return 'globe';
  if (t.includes('react') || t.includes('next') || t.includes('component')) return 'box';
  if (t.includes('node') || t.includes('express') || t.includes('api') || t.includes('http')) return 'zap';
  if (t.includes('sql') || t.includes('postgres') || t.includes('mongo') || t.includes('prisma')) return 'database';
  if (t.includes('git') || t.includes('ci/cd')) return 'git-branch';
  if (t.includes('test') || t.includes('security') || t.includes('audit')) return 'check-circle';
  if (t.includes('capstone') || t.includes('mastery')) return 'award';
  return 'code';
}

function main() {
  if (fs.existsSync(CONTENT_DIR)) {
    fs.rmSync(CONTENT_DIR, { recursive: true, force: true });
  }
  fs.mkdirSync(CONTENT_DIR, { recursive: true });

  const builtEntries = buildLessonsForUnits(ALL_SPECS);
  const unitMap = new Map();
  for (const spec of ALL_SPECS) {
    unitMap.set(spec.unitNum, {
      unitNumber: spec.unitNum,
      title: spec.title,
      lessons: [],
    });
  }
  for (const entry of builtEntries) {
    const lessonObj = entry.data || entry;
    const uNum = lessonObj.unit_num || Number(String(lessonObj.lesson_id).split('.')[0]);
    const bucket = unitMap.get(uNum);
    if (bucket) {
      bucket.lessons.push({
        ...lessonObj,
        slug: (entry.fileName || `${lessonObj.lesson_id}.json`).replace(/^\d+\.\d+_/, '').replace(/\.json$/, ''),
        fileName: entry.fileName,
      });
    }
  }
  const builtUnits = Array.from(unitMap.values()).sort((a, b) => a.unitNumber - b.unitNumber);
  const selectedLessons = {};
  const courseUnits = [];
  const manifestUnits = [];
  let totalItems = 0;
  let totalInteractive = 0;
  let globalSkillOrder = 0;
  let prevSkillId = undefined;

  for (const unit of builtUnits) {
    const unitPad = String(unit.unitNumber).padStart(2, '0');
    const unitDir = path.join(CONTENT_DIR, `unit_${unitPad}`);
    fs.mkdirSync(unitDir, { recursive: true });

    const palette = PALETTES[(unit.unitNumber - 1) % PALETTES.length];
    const unitId = `js_unit_${unitPad}`;
    const skills = [];
    const manifestLessons = [];

    unit.lessons.forEach((lessonObj, idx) => {
      const lessonFileName = `${lessonObj.slug}.json`;
      const lessonPath = path.join(unitDir, lessonFileName);

      // Prefix lessonId with js_ so codeExecutionService routes to JS runner cleanly
      const prefixedLessonId = `js_${lessonObj.lesson_id}`;
      const prefixedItems = lessonObj.items.map((item) => ({
        ...item,
        id: item.id.startsWith('js_') ? item.id : `js_${item.id}`,
        lessonId: prefixedLessonId,
        language: 'javascript',
      }));

      const normalizedLesson = {
        ...lessonObj,
        lesson_id: prefixedLessonId,
        course_id: 'javascript-web',
        language: 'javascript',
        items: prefixedItems,
      };

      fs.writeFileSync(lessonPath, JSON.stringify(normalizedLesson, null, 2), 'utf8');
      selectedLessons[prefixedLessonId] = normalizedLesson;

      totalItems += prefixedItems.length;
      totalInteractive += prefixedItems.filter((it) => it.type !== 'micro_lesson').length;

      const skillId = `js_skill_${unit.unitNumber}_${idx + 1}`;
      const skillObj = {
        id: skillId,
        unitId,
        title: lessonObj.title,
        slug: lessonObj.slug,
        description: `Master ${lessonObj.title} through ${prefixedItems.length} interactive JavaScript & Web exercises.`,
        order: idx + 1,
        status: unit.unitNumber === 1 && idx === 0 ? 'unlocked' : 'locked',
        mastery: 0,
        maxMastery: 5,
        iconName: getIconForLesson(lessonObj.title, unit.title),
        ...(prevSkillId ? { requiresSkillId: prevSkillId } : {}),
        lessons: [
          {
            id: prefixedLessonId,
            skillId,
            moduleId: unitId,
            courseId: 'javascript-web',
            title: lessonObj.title,
            order: idx + 1,
            estimatedMinutes: 14,
            xpReward: 30,
            conceptIds: lessonObj.concepts || [],
          },
        ],
        pathOffset: PATH_OFFSETS[globalSkillOrder % PATH_OFFSETS.length],
      };

      prevSkillId = skillId;
      globalSkillOrder++;
      skills.push(skillObj);

      manifestLessons.push({
        lesson_id: prefixedLessonId,
        title: lessonObj.title,
        slug: lessonObj.slug,
        file: `unit_${unitPad}/${lessonFileName}`,
        itemCount: prefixedItems.length,
      });
    });

    courseUnits.push({
      id: unitId,
      courseId: 'javascript-web',
      unitNumber: unit.unitNumber,
      title: `Unit ${unit.unitNumber}: ${unit.title}`,
      subtitle: `${unit.lessons.length} interactive lessons • 16 blocks per lesson`,
      description: `Comprehensive mastery of ${unit.title}.`,
      themeColor: palette.themeColor,
      accentBg: palette.accentBg,
      skills,
      checkpoint: {
        id: `chk_${unitId}`,
        unitId,
        title: `${unit.title} Checkpoint`,
        description: `Demonstrate mastery of all concepts in ${unit.title}.`,
        status: unit.unitNumber === 1 ? 'unlocked' : 'locked',
        xpReward: 100,
      },
    });

    manifestUnits.push({
      unitNumber: unit.unitNumber,
      title: unit.title,
      lessons: manifestLessons,
    });
  }

  fs.writeFileSync(
    path.join(OUT_ROOT, 'selectedLessons.json'),
    JSON.stringify(selectedLessons, null, 2),
    'utf8'
  );

  fs.writeFileSync(
    path.join(OUT_ROOT, 'manifest.json'),
    JSON.stringify(
      {
        courseId: 'javascript-web',
        totalUnits: courseUnits.length,
        totalLessons: Object.keys(selectedLessons).length,
        totalItems,
        totalInteractiveExercises: totalInteractive,
        units: manifestUnits,
      },
      null,
      2
    ),
    'utf8'
  );

  const courseTs = `import { LearningCourse } from '../../types';

export const JS_WEB_COURSE: LearningCourse = {
  id: 'javascript-web',
  title: 'JavaScript & Web Development',
  slug: 'javascript-web',
  icon: 'Globe',
  description: 'Complete 20-stage, 24-unit full-stack web engineering track from JS foundations, HTML/CSS, and DOM to React, Next.js, Node.js, PostgreSQL, and production deployment.',
  pathType: 'career_track',
  units: ${JSON.stringify(courseUnits, null, 2)}
};
`;

  fs.writeFileSync(path.join(OUT_ROOT, 'jsWebCourse.ts'), courseTs, 'utf8');

  console.log(
    `Generated JavaScript & Web Development curriculum: ${courseUnits.length} units, ${Object.keys(selectedLessons).length} lessons, ${totalItems} total blocks (${totalInteractive} interactive exercises).`
  );
}

main();
