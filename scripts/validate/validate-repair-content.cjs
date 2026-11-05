/**
 * Unit & Integration Test Suite for Fix-It Lab Repair Drills
 * Validates all 13 misconception tags and their 4-step drill contracts.
 */
const fs = require('fs');
const path = require('path');

const REQUIRED_TAGS = [
  'STRING_VS_NUMBER',
  'ASSIGNMENT_VS_COMPARISON',
  'INPUT_IS_STRING',
  'CONDITION_BOUNDARY',
  'PRECEDENCE_CONFUSION',
  'VARIABLE_VALUE_CONFUSION',
  'SYNTAX_ERROR',
  'INDENTATION_ERROR',
  'WRONG_OPERATOR',
  'BOOLEAN_LOGIC_CONFUSION',
  'WRONG_TYPE',
  'OFF_BY_ONE',
  'LOOP_EXECUTION_CONFUSION'
];

const drillNames = [
  { name: 'assignmentVsComparison', exportName: 'assignmentVsComparisonDrill' },
  { name: 'stringVsNumber', exportName: 'stringVsNumberDrill' },
  { name: 'inputIsString', exportName: 'inputIsStringDrill' },
  { name: 'conditionBoundary', exportName: 'conditionBoundaryDrill' },
  { name: 'precedenceConfusion', exportName: 'precedenceConfusionDrill' },
  { name: 'variableValueConfusion', exportName: 'variableValueConfusionDrill' },
  { name: 'syntaxError', exportName: 'syntaxErrorDrill' },
  { name: 'indentationError', exportName: 'indentationErrorDrill' },
  { name: 'wrongOperator', exportName: 'wrongOperatorDrill' },
  { name: 'booleanLogicConfusion', exportName: 'booleanLogicConfusionDrill' },
  { name: 'wrongType', exportName: 'wrongTypeDrill' },
  { name: 'offByOne', exportName: 'offByOneDrill' },
  { name: 'loopExecutionConfusion', exportName: 'loopExecutionConfusionDrill' }
];

const repairDir = path.resolve(__dirname, '../../src/curriculum/python/repair');

let testsPassed = 0;
let testsFailed = 0;

function assert(condition, message) {
  if (condition) {
    console.log(`  ✓ ${message}`);
    testsPassed++;
  } else {
    console.error(`  ✗ FAIL: ${message}`);
    testsFailed++;
  }
}

console.log('--- Validating Repair Drills Content ---');

const drillsPath = path.join(repairDir, 'drills.ts');
const drillsContent = fs.readFileSync(drillsPath, 'utf8');

// Check all 13 drills defined in drills.ts
drillNames.forEach(drill => {
  const startIdx = drillsContent.indexOf(`export const ${drill.exportName}`);
  assert(startIdx !== -1, `Drill definition exists in drills.ts: ${drill.name}`);
  const nextExport = drillsContent.indexOf('export const ', startIdx + 15);
  const content = nextExport === -1 ? drillsContent.slice(startIdx) : drillsContent.slice(startIdx, nextExport);

  // Verify it exports a ConceptRepairDrill
  assert(content.includes('tag:'), `${drill.name} defines a tag`);
  assert(content.includes('friendlyTitle:'), `${drill.name} defines friendlyTitle`);
  assert(content.includes('description:'), `${drill.name} defines description`);
  assert(content.includes('category:'), `${drill.name} defines category`);
  assert(content.includes('getSteps:'), `${drill.name} implements getSteps`);

  // Verify all 4 steps are defined
  assert(content.includes('stepNumber: 1') && content.includes('SPOT IT'), `${drill.name} implements Step 1 (SPOT IT)`);
  assert(content.includes('stepNumber: 2') && content.includes('UNDERSTAND WHY'), `${drill.name} implements Step 2 (UNDERSTAND WHY)`);
  assert(content.includes('stepNumber: 3') && content.includes('FIX IT'), `${drill.name} implements Step 3 (FIX IT)`);
  assert(content.includes('stepNumber: 4') && content.includes('PROVE IT'), `${drill.name} implements Step 4 (PROVE IT)`);

  // Verify hints and testcases exist
  assert(content.includes('progressiveHints:'), `${drill.name} includes progressive hints`);
  assert(content.includes('referenceSolution:'), `${drill.name} defines reference solutions`);
});

// Check index.ts registry covers all REQUIRED_TAGS
const indexPath = path.join(repairDir, 'index.ts');
assert(fs.existsSync(indexPath), 'Repair index.ts registry exists');
const indexContent = fs.readFileSync(indexPath, 'utf8');

REQUIRED_TAGS.forEach(tag => {
  assert(indexContent.includes(tag), `Registry includes required tag ${tag}`);
});

console.log(`\nRepair Drills Validation: ${testsPassed} passed, ${testsFailed} failed`);

if (testsFailed > 0) {
  process.exit(1);
}
