const fs = require('fs');
const path = require('path');

const { buildJavaLessonsForUnits } = require('./java-builder.cjs');
const { JAVA_UNIT_SPECS_1 } = require('./java-catalog-1.cjs');
const { JAVA_UNIT_SPECS_2 } = require('./java-catalog-2.cjs');
const { JAVA_UNIT_SPECS_3 } = require('./java-catalog-3.cjs');

const ALL_SPECS = [...JAVA_UNIT_SPECS_1, ...JAVA_UNIT_SPECS_2, ...JAVA_UNIT_SPECS_3];

const OUT_ROOT = path.resolve('src/curriculum/java');
const CONTENT_DIR = path.join(OUT_ROOT, 'content');

const PATH_OFFSETS = [0, -0.6, 0.6, -0.5, 0.5, 0, -0.7, 0.7];
const PALETTES = [
  { themeColor: '#EA580C', accentBg: '#FFF7ED' }, // Java Orange
  { themeColor: '#DC2626', accentBg: '#FEF2F2' }, // Crimson
  { themeColor: '#D97706', accentBg: '#FFFBEB' }, // Amber
  { themeColor: '#059669', accentBg: '#ECFDF5' }, // Emerald
  { themeColor: '#2563EB', accentBg: '#EFF6FF' }, // Blue
  { themeColor: '#7C3AED', accentBg: '#F5F3FF' }, // Violet
  { themeColor: '#0891B2', accentBg: '#ECFEFF' }, // Cyan
  { themeColor: '#DB2777', accentBg: '#FDF2F8' }, // Pink
];

function getIconForLesson(title, unitTitle) {
  const t = `${title} ${unitTitle}`.toLowerCase();
  if (t.includes('spring') || t.includes('http') || t.includes('rest')) return 'globe';
  if (t.includes('sql') || t.includes('jdbc') || t.includes('jpa') || t.includes('redis')) return 'database';
  if (t.includes('thread') || t.includes('concurrent') || t.includes('kafka')) return 'zap';
  if (t.includes('tree') || t.includes('graph') || t.includes('dsa') || t.includes('dp')) return 'git-branch';
  if (t.includes('junit') || t.includes('mockito') || t.includes('ci/cd')) return 'check-circle';
  if (t.includes('class') || t.includes('oop') || t.includes('record')) return 'box';
  if (t.includes('docker') || t.includes('architecture') || t.includes('mastery')) return 'award';
  return 'code';
}

function main() {
  if (fs.existsSync(CONTENT_DIR)) {
    fs.rmSync(CONTENT_DIR, { recursive: true, force: true });
  }
  fs.mkdirSync(CONTENT_DIR, { recursive: true });

  const builtEntries = buildJavaLessonsForUnits(ALL_SPECS);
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
    const unitId = `java_unit_${unitPad}`;
    const skills = [];
    const manifestLessons = [];

    unit.lessons.forEach((lessonObj, idx) => {
      const lessonFileName = `${lessonObj.slug}.json`;
      const lessonPath = path.join(unitDir, lessonFileName);

      const prefixedLessonId = `java_${lessonObj.lesson_id}`;
      const prefixedItems = lessonObj.items.map((item) => ({
        ...item,
        id: item.id.startsWith('java_') ? item.id : `java_${item.id}`,
        lessonId: prefixedLessonId,
        language: 'java',
      }));

      const normalizedLesson = {
        ...lessonObj,
        lesson_id: prefixedLessonId,
        course_id: 'java',
        language: 'java',
        items: prefixedItems,
      };

      fs.writeFileSync(lessonPath, JSON.stringify(normalizedLesson, null, 2), 'utf8');
      selectedLessons[prefixedLessonId] = normalizedLesson;

      totalItems += prefixedItems.length;
      totalInteractive += prefixedItems.filter((it) => it.type !== 'micro_lesson').length;

      const skillId = `java_skill_${unit.unitNumber}_${idx + 1}`;
      const skillObj = {
        id: skillId,
        unitId,
        title: lessonObj.title,
        slug: lessonObj.slug,
        description: `Master ${lessonObj.title} through ${prefixedItems.length} interactive Java exercises.`,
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
            courseId: 'java',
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
      courseId: 'java',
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
        description: `Demonstrate mastery of all Java concepts in ${unit.title}.`,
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
        courseId: 'java',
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

export const JAVA_COURSE: LearningCourse = {
  id: 'java',
  title: 'Java Engineering Track',
  slug: 'java',
  icon: 'Coffee',
  description: 'Complete 16-stage, 19-unit Java engineering track from JDK/JVM foundations and OOP to Collections, Concurrency, DSA, Spring Boot, Microservices, and Distributed Systems.',
  pathType: 'career_track',
  units: ${JSON.stringify(courseUnits, null, 2)}
};
`;

  fs.writeFileSync(path.join(OUT_ROOT, 'javaCourse.ts'), courseTs, 'utf8');

  console.log(
    `Generated Java curriculum: ${courseUnits.length} units, ${Object.keys(selectedLessons).length} lessons, ${totalItems} total blocks (${totalInteractive} interactive exercises).`
  );
}

main();
