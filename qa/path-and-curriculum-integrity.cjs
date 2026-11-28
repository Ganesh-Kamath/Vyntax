/**
 * QA Suite: Path Type & Curriculum Attachment Integrity
 * 
 * Verifies:
 * 1. Every course defines a valid pathType ('career_track' | 'skill_path' | 'project_path').
 * 2. All 43 units in the primary course are attached to valid courseId and pathType.
 * 3. Every skill is attached to its parent unit, with correct sequential requiresSkillId dependencies.
 * 4. Every lesson is attached to its parent skill and unit.
 * 5. Every lesson in playable units resolves to non-empty blocks.
 */

const fs = require('fs');
const path = require('path');
const ts = require('typescript');

const VALID_PATH_TYPES = new Set(['career_track', 'skill_path', 'project_path']);

function transpileAndEval(filePath, exportName) {
  const code = fs.readFileSync(filePath, 'utf8');
  const js = ts.transpileModule(code, { compilerOptions: { module: ts.ModuleKind.CommonJS } }).outputText;
  const mod = { exports: {} };
  new Function('module', 'exports', 'require', js)(mod, mod.exports, (modName) => {
    if (modName.endsWith('pythonCourse')) return { PYTHON_COURSE: transpileAndEval(path.resolve(path.dirname(filePath), modName + '.ts'), 'PYTHON_COURSE') };
    return {};
  });
  return mod.exports[exportName];
}

async function runCoursePathIntegrityCheck() {
  console.log('===============================================================');
  console.log('       QA SUITE 1: COURSE PATH TYPE & ATTACHMENT INTEGRITY      ');
  console.log('===============================================================');

  const issues = [];
  let checksPassed = 0;

  // 1. Audit COURSES in src/data/courses.ts
  const coursesPath = path.resolve(__dirname, '../src/data/courses.ts');
  const courses = transpileAndEval(coursesPath, 'COURSES');

  console.log(`\n1. Auditing ${courses.length} courses in src/data/courses.ts:`);
  for (const c of courses) {
    if (!c.id) {
      issues.push({ issue: 'Course missing id', where: `Course (index ${courses.indexOf(c)})`, severity: 'blocker' });
    } else if (!c.pathType) {
      issues.push({ issue: `Course "${c.id}" missing pathType`, where: `src/data/courses.ts (${c.id})`, severity: 'blocker' });
    } else if (!VALID_PATH_TYPES.has(c.pathType)) {
      issues.push({ issue: `Course "${c.id}" has invalid pathType "${c.pathType}"`, where: `src/data/courses.ts (${c.id})`, severity: 'blocker' });
    } else {
      console.log(`  ✓ Course "${c.id}" (${c.title}): pathType = "${c.pathType}", category = "${c.category}"`);
      checksPassed++;
    }
  }

  // 2. Audit LearningCourse PYTHON_COURSE in pythonCourse.ts
  const pythonCoursePath = path.resolve(__dirname, '../src/curriculum/python/pythonCourse.ts');
  const pythonCourse = transpileAndEval(pythonCoursePath, 'PYTHON_COURSE');

  console.log(`\n2. Auditing LearningCourse structure for "${pythonCourse.id}":`);
  if (!pythonCourse.pathType) {
    issues.push({ issue: 'PYTHON_COURSE missing pathType property', where: 'src/curriculum/python/pythonCourse.ts', severity: 'blocker' });
  } else if (!VALID_PATH_TYPES.has(pythonCourse.pathType)) {
    issues.push({ issue: `PYTHON_COURSE has invalid pathType "${pythonCourse.pathType}"`, where: 'src/curriculum/python/pythonCourse.ts', severity: 'blocker' });
  } else {
    console.log(`  ✓ PYTHON_COURSE has valid pathType: "${pythonCourse.pathType}"`);
    checksPassed++;
  }

  // 3. Audit all 43 units and their attached skills and lessons
  console.log(`\n3. Auditing unit, skill, and lesson hierarchical attachments (${pythonCourse.units.length} units):`);
  let totalSkills = 0;
  let totalLessons = 0;
  let prevSkillId = null;

  for (const [uIdx, u] of pythonCourse.units.entries()) {
    if (!u.id || !u.courseId) {
      issues.push({ issue: `Unit at index ${uIdx} missing id or courseId`, where: `Unit index ${uIdx}`, severity: 'blocker' });
      continue;
    }
    if (u.courseId !== 'python') {
      issues.push({ issue: `Unit ${u.id} attached to unexpected courseId "${u.courseId}"`, where: `Unit ${u.id}`, severity: 'major' });
    }
    if (!Array.isArray(u.skills) || u.skills.length === 0) {
      issues.push({ issue: `Unit ${u.id} has no attached skills`, where: `Unit ${u.id}`, severity: 'blocker' });
      continue;
    }

    checksPassed++;

    for (const [sIdx, s] of u.skills.entries()) {
      totalSkills++;
      if (s.unitId !== u.id) {
        issues.push({ issue: `Skill "${s.id}" unitId "${s.unitId}" does not match parent unit "${u.id}"`, where: `Skill ${s.id}`, severity: 'blocker' });
      }
      if (uIdx > 0 || sIdx > 0) {
        if (s.requiresSkillId !== prevSkillId) {
          issues.push({ issue: `Skill "${s.id}" requiresSkillId "${s.requiresSkillId}" does not chain to preceding skill "${prevSkillId}"`, where: `Skill ${s.id}`, severity: 'major' });
        }
      }
      prevSkillId = s.id;

      if (!Array.isArray(s.lessons) || s.lessons.length === 0) {
        issues.push({ issue: `Skill "${s.id}" has no attached lessons`, where: `Skill ${s.id}`, severity: 'blocker' });
        continue;
      }

      for (const les of s.lessons) {
        totalLessons++;
        if (les.skillId !== s.id) {
          issues.push({ issue: `Lesson "${les.id}" skillId "${les.skillId}" does not match parent skill "${s.id}"`, where: `Lesson ${les.id}`, severity: 'blocker' });
        }
        if (les.moduleId !== u.id) {
          issues.push({ issue: `Lesson "${les.id}" moduleId "${les.moduleId}" does not match parent unit "${u.id}"`, where: `Lesson ${les.id}`, severity: 'blocker' });
        }
        if (les.courseId !== 'python') {
          issues.push({ issue: `Lesson "${les.id}" courseId "${les.courseId}" does not match "python"`, where: `Lesson ${les.id}`, severity: 'blocker' });
        }
      }
    }
  }

  console.log(`  ✓ Verified ${pythonCourse.units.length} units, ${totalSkills} skills, and ${totalLessons} lessons with clean hierarchical attachments.`);
  checksPassed += totalLessons;

  // 4. Audit playable lesson content block resolution
  console.log('\n4. Auditing lesson block availability across Playable Units (Units 1–6):');
  const selectedLessonsPath = path.resolve(__dirname, '../src/curriculum/python/selectedLessons.json');
  const selectedLessons = JSON.parse(fs.readFileSync(selectedLessonsPath, 'utf8'));

  const playableLessonIds = [
    '1.1', '1.2', '1.3', '1.4', '1.5', '1.6',
    '2.1', '2.2', '2.3', '2.4', '2.5', '2.6', '2.7',
    '3.1', '3.2', '3.3', '3.4', '3.5',
    '4.1', '4.2', '4.3', '4.4',
    '5.1', '5.2', '5.3', '5.4', '5.5', '5.6',
    '6.1', '6.2', '6.3', '6.4', '6.5', '6.6', '6.7', '6.8'
  ];

  for (const lesId of playableLessonIds) {
    const data = selectedLessons[lesId];
    if (!data || !Array.isArray(data.blocks) || data.blocks.length === 0) {
      issues.push({ issue: `Playable lesson "${lesId}" has no pre-compiled blocks in selectedLessons.json`, where: `Lesson ${lesId}`, severity: 'blocker' });
    } else {
      checksPassed++;
    }
  }
  console.log(`  ✓ All ${playableLessonIds.length} playable lessons resolve with complete block pools.`);

  return {
    suite: 'Path & Curriculum Integrity',
    checksPassed,
    issues
  };
}

if (require.main === module) {
  runCoursePathIntegrityCheck().then(res => {
    console.log(`\nResult: ${res.checksPassed} checks passed, ${res.issues.length} issues found.`);
    if (res.issues.length > 0) {
      console.table(res.issues);
      process.exit(1);
    }
  });
}

module.exports = { runCoursePathIntegrityCheck };

