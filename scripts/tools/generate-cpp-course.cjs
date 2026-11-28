const fs = require('fs');
const path = require('path');

const { buildCppLessonsForUnits } = require('./cpp-builder.cjs');
const { CPP_UNIT_SPECS_1 } = require('./cpp-catalog-1.cjs');
const { CPP_UNIT_SPECS_2 } = require('./cpp-catalog-2.cjs');
const { CPP_UNIT_SPECS_3 } = require('./cpp-catalog-3.cjs');

const ALL_SPECS = [...CPP_UNIT_SPECS_1, ...CPP_UNIT_SPECS_2, ...CPP_UNIT_SPECS_3];

const OUT_ROOT = path.resolve('src/curriculum/cpp');
const CONTENT_DIR = path.join(OUT_ROOT, 'content');

const PATH_OFFSETS = [0, -0.6, 0.6, -0.5, 0.5, 0, -0.7, 0.7];
const PALETTES = [
  { themeColor: '#00599C', accentBg: '#EFF6FF' }, // C++ Blue
  { themeColor: '#4F46E5', accentBg: '#EEF2FF' }, // Indigo
  { themeColor: '#0891B2', accentBg: '#ECFEFF' }, // Cyan
  { themeColor: '#7C3AED', accentBg: '#F5F3FF' }, // Violet
  { themeColor: '#059669', accentBg: '#ECFDF5' }, // Emerald
  { themeColor: '#D97706', accentBg: '#FFFBEB' }, // Amber
  { themeColor: '#DC2626', accentBg: '#FEF2F2' }, // Red (CP Track)
  { themeColor: '#0D9488', accentBg: '#F0FDFA' }, // Teal
];

function getIconForLesson(title, unitTitle) {
  const t = `${title} ${unitTitle}`.toLowerCase();
  if (t.includes('pointer') || t.includes('memory') || t.includes('raii') || t.includes('smart')) return 'cpu';
  if (t.includes('thread') || t.includes('atomic') || t.includes('socket') || t.includes('server')) return 'zap';
  if (t.includes('tree') || t.includes('graph') || t.includes('dsu') || t.includes('segtree') || t.includes('cp')) return 'git-branch';
  if (t.includes('cmake') || t.includes('gtest') || t.includes('sanitizer') || t.includes('ci/cd')) return 'check-circle';
  if (t.includes('class') || t.includes('oop') || t.includes('virtual') || t.includes('template')) return 'box';
  if (t.includes('stl') || t.includes('range') || t.includes('concept')) return 'sparkles';
  if (t.includes('mastery') || t.includes('game') || t.includes('embedded')) return 'award';
  return 'code';
}

function main() {
  if (fs.existsSync(CONTENT_DIR)) {
    fs.rmSync(CONTENT_DIR, { recursive: true, force: true });
  }
  fs.mkdirSync(CONTENT_DIR, { recursive: true });

  const builtEntries = buildCppLessonsForUnits(ALL_SPECS);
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
    const unitId = `cpp_unit_${unitPad}`;
    const skills = [];
    const manifestLessons = [];

    unit.lessons.forEach((lessonObj, idx) => {
      const lessonFileName = `${lessonObj.slug}.json`;
      const lessonPath = path.join(unitDir, lessonFileName);

      const prefixedLessonId = `cpp_${lessonObj.lesson_id}`;
      const prefixedItems = lessonObj.items.map((item) => ({
        ...item,
        id: item.id.startsWith('cpp_') ? item.id : `cpp_${item.id}`,
        lessonId: prefixedLessonId,
        language: 'cpp',
      }));

      const normalizedLesson = {
        ...lessonObj,
        lesson_id: prefixedLessonId,
        course_id: 'cpp',
        language: 'cpp',
        items: prefixedItems,
      };

      fs.writeFileSync(lessonPath, JSON.stringify(normalizedLesson, null, 2), 'utf8');
      selectedLessons[prefixedLessonId] = normalizedLesson;

      totalItems += prefixedItems.length;
      totalInteractive += prefixedItems.filter((it) => it.type !== 'micro_lesson').length;

      const skillId = `cpp_skill_${unit.unitNumber}_${idx + 1}`;
      const skillObj = {
        id: skillId,
        unitId,
        title: lessonObj.title,
        slug: lessonObj.slug,
        description: `Master ${lessonObj.title} through ${prefixedItems.length} systems & algorithmic C++ exercises.`,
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
            courseId: 'cpp',
            title: lessonObj.title,
            order: idx + 1,
            estimatedMinutes: 16,
            xpReward: 40,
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
      courseId: 'cpp',
      unitNumber: unit.unitNumber,
      title: `Unit ${unit.unitNumber}: ${unit.title}`,
      subtitle: `${unit.lessons.length} interactive lessons • 16 blocks per lesson`,
      description: `Deep systems & algorithmic mastery of ${unit.title}.`,
      themeColor: palette.themeColor,
      accentBg: palette.accentBg,
      skills,
      checkpoint: {
        id: `chk_${unitId}`,
        unitId,
        title: `${unit.title} Checkpoint`,
        description: `Demonstrate mastery of all C++ concepts in ${unit.title}.`,
        status: unit.unitNumber === 1 ? 'unlocked' : 'locked',
        xpReward: 150,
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
        courseId: 'cpp',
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

export const CPP_COURSE: LearningCourse = {
  id: 'cpp',
  title: 'C++ Systems & Competitive Programming',
  slug: 'cpp',
  icon: 'Cpu',
  description: 'Complete 18-stage, 24-unit C++20 curriculum from pointers, RAII, templates, and Modern C++ to Data Structures, Systems Programming, and a full Competitive Programming track.',
  pathType: 'career_track',
  units: ${JSON.stringify(courseUnits, null, 2)}
};
`;

  fs.writeFileSync(path.join(OUT_ROOT, 'cppCourse.ts'), courseTs, 'utf8');

  console.log(
    `Generated C++ curriculum: ${courseUnits.length} units, ${Object.keys(selectedLessons).length} lessons, ${totalItems} total blocks (${totalInteractive} interactive exercises).`
  );
}

main();
