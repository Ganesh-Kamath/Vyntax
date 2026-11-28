const fs = require('fs');
const path = require('path');

const { buildTsLessonsForUnits } = require('./ts-builder.cjs');
const { TS_UNIT_SPECS_1 } = require('./ts-catalog-1.cjs');
const { TS_UNIT_SPECS_2 } = require('./ts-catalog-2.cjs');

const ALL_SPECS = [...TS_UNIT_SPECS_1, ...TS_UNIT_SPECS_2];

const OUT_ROOT = path.resolve('src/curriculum/typescript');
const CONTENT_DIR = path.join(OUT_ROOT, 'content');

const PATH_OFFSETS = [0, -0.6, 0.6, -0.5, 0.5, 0, -0.7, 0.7];
const PALETTES = [
  { themeColor: '#3178C6', accentBg: '#EFF6FF' }, // TypeScript Blue
  { themeColor: '#6366F1', accentBg: '#EEF2FF' }, // Indigo
  { themeColor: '#06B6D4', accentBg: '#ECFEFF' }, // Cyan
  { themeColor: '#8B5CF6', accentBg: '#F5F3FF' }, // Purple
  { themeColor: '#10B981', accentBg: '#ECFDF5' }, // Emerald
  { themeColor: '#F59E0B', accentBg: '#FFFBEB' }, // Amber
  { themeColor: '#14B8A6', accentBg: '#F0FDFA' }, // Teal
  { themeColor: '#EC4899', accentBg: '#FDF2F8' }, // Pink
];

function getIconForLesson(title, unitTitle) {
  const t = `${title} ${unitTitle}`.toLowerCase();
  if (t.includes('react') || t.includes('component') || t.includes('next')) return 'box';
  if (t.includes('node') || t.includes('express') || t.includes('api')) return 'zap';
  if (t.includes('sql') || t.includes('prisma') || t.includes('database')) return 'database';
  if (t.includes('test') || t.includes('zod') || t.includes('valid')) return 'check-circle';
  if (t.includes('class') || t.includes('oop') || t.includes('pattern')) return 'git-branch';
  if (t.includes('generic') || t.includes('mapped') || t.includes('infer')) return 'sparkles';
  if (t.includes('security') || t.includes('ci/cd') || t.includes('saas')) return 'award';
  return 'code';
}

function main() {
  if (fs.existsSync(CONTENT_DIR)) {
    fs.rmSync(CONTENT_DIR, { recursive: true, force: true });
  }
  fs.mkdirSync(CONTENT_DIR, { recursive: true });

  const builtEntries = buildTsLessonsForUnits(ALL_SPECS);
  const unitMap = new Map();
  for (const spec of ALL_SPECS) {
    unitMap.set(spec.unitNum, {
      unitNumber: spec.unitNum,
      title: spec.title,
      lessons: [],
    });
  }

  for (const entry of builtEntries) {
    const lessonObj = entry.data;
    const uNum = lessonObj.unit_num;
    const bucket = unitMap.get(uNum);
    if (bucket) {
      bucket.lessons.push({
        ...lessonObj,
        slug: entry.fileName.replace(/^\d+\.\d+_/, '').replace(/\.json$/, ''),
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
    const unitId = `ts_unit_${unitPad}`;
    const skills = [];
    const manifestLessons = [];

    unit.lessons.forEach((lessonObj, idx) => {
      const lessonFileName = `${lessonObj.slug}.json`;
      const lessonPath = path.join(unitDir, lessonFileName);

      const prefixedLessonId = `ts_${lessonObj.lesson_id}`;
      const prefixedItems = lessonObj.items.map((item) => ({
        ...item,
        id: item.id.startsWith('ts_') ? item.id : `ts_${item.id}`,
        lessonId: prefixedLessonId,
        language: 'typescript',
      }));

      const normalizedLesson = {
        ...lessonObj,
        lesson_id: prefixedLessonId,
        course_id: 'typescript',
        language: 'typescript',
        items: prefixedItems,
      };

      fs.writeFileSync(lessonPath, JSON.stringify(normalizedLesson, null, 2), 'utf8');
      selectedLessons[prefixedLessonId] = normalizedLesson;

      totalItems += prefixedItems.length;
      totalInteractive += prefixedItems.filter((it) => it.type !== 'micro_lesson').length;

      const skillId = `ts_skill_${unit.unitNumber}_${idx + 1}`;
      const skillObj = {
        id: skillId,
        unitId,
        title: lessonObj.title,
        slug: lessonObj.slug,
        description: `Master ${lessonObj.title} through ${prefixedItems.length} strict TypeScript exercises.`,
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
            courseId: 'typescript',
            title: lessonObj.title,
            order: idx + 1,
            estimatedMinutes: 15,
            xpReward: 35,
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
      courseId: 'typescript',
      unitNumber: unit.unitNumber,
      title: `Unit ${unit.unitNumber}: ${unit.title}`,
      subtitle: `${unit.lessons.length} interactive lessons • 16 blocks per lesson`,
      description: `Comprehensive strict-mode mastery of ${unit.title}.`,
      themeColor: palette.themeColor,
      accentBg: palette.accentBg,
      skills,
      checkpoint: {
        id: `chk_${unitId}`,
        unitId,
        title: `${unit.title} Checkpoint`,
        description: `Demonstrate mastery of all TypeScript concepts in ${unit.title}.`,
        status: unit.unitNumber === 1 ? 'unlocked' : 'locked',
        xpReward: 120,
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
        courseId: 'typescript',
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

export const TS_COURSE: LearningCourse = {
  id: 'typescript',
  title: 'TypeScript Engineering Track',
  slug: 'typescript',
  icon: 'Code',
  description: 'Complete 14-stage, 16-unit TypeScript engineering track from static type fundamentals and advanced type manipulation to React, Next.js, Node.js, Prisma, monorepos, and production safety.',
  pathType: 'career_track',
  units: ${JSON.stringify(courseUnits, null, 2)}
};
`;

  fs.writeFileSync(path.join(OUT_ROOT, 'tsCourse.ts'), courseTs, 'utf8');

  console.log(
    `Generated TypeScript curriculum: ${courseUnits.length} units, ${Object.keys(selectedLessons).length} lessons, ${totalItems} total blocks (${totalInteractive} interactive exercises).`
  );
}

main();
