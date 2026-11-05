#!/usr/bin/env node
/**
 * VYNTAX Sarvam AI Content Factory CLI
 * 
 * Usage:
 *   node scripts/authoring/sarvam-cli.cjs --status
 *   node scripts/authoring/sarvam-cli.cjs --generate --type=debugging_challenge --unit=unit_01 --lesson=1.4_the_print_function.json --concept=print_syntax
 *   node scripts/authoring/sarvam-cli.cjs --batch-target
 *   node scripts/authoring/sarvam-cli.cjs --drafts
 *   node scripts/authoring/sarvam-cli.cjs --publish <draftId>
 *   node scripts/authoring/sarvam-cli.cjs --publish-all-reviewed
 */

const path = require('path');
const fs = require('fs');
const { SarvamAuthoringService } = require('./sarvamService.cjs');
const { buildPrompt } = require('./sarvamPromptEngine.cjs');
const { validateContentItem } = require('./contentValidator.cjs');
const {
  listDrafts,
  getDraft,
  saveDraft,
  publishDraft
} = require('./draftStorageService.cjs');
const { BatchCurriculumGenerator } = require('./batchGenerator.cjs');

const args = process.argv.slice(2);
const command = args[0] || '--help';

function parseFlags() {
  const flags = {};
  for (const arg of args.slice(1)) {
    if (arg.startsWith('--')) {
      const parts = arg.slice(2).split('=');
      flags[parts[0]] = parts[1] || true;
    }
  }
  return flags;
}

async function main() {
  const flags = parseFlags();

  // 1. STATUS
  if (command === '--status') {
    const s = new SarvamAuthoringService();
    const drafts = listDrafts();
    console.log('===============================================================');
    console.log('       VYNTAX SARVAM AI CONTENT FACTORY STATUS                 ');
    console.log('===============================================================');
    console.log(`Configured:      ${s.isConfigured() ? '✅ YES' : '❌ NO'}`);
    console.log(`Model:           ${s.getModel()}`);
    console.log(`Total Drafts:    ${drafts.length}`);
    console.log(`  - Draft:       ${drafts.filter(d => d.status === 'draft').length}`);
    console.log(`  - Reviewed:    ${drafts.filter(d => d.status === 'reviewed').length}`);
    console.log(`  - Published:   ${drafts.filter(d => d.status === 'published').length}`);
    return;
  }

  // 2. DRAFTS
  if (command === '--drafts') {
    const drafts = listDrafts({
      unit: flags.unit || null,
      lesson: flags.lesson || null,
      contentType: flags.type || null,
      status: flags.status || null
    });

    console.log(`\n=== VYNTAX DRAFTS (${drafts.length} found) ===\n`);
    for (const d of drafts) {
      const qScore = d.qualityScore ?? (d.validation ? d.validation.qualityScore : 'N/A');
      console.log(`[${d.status.toUpperCase()}] ${d.id}`);
      console.log(`  Target: ${d.targetUnit} / ${d.targetLesson}`);
      console.log(`  Type: ${d.contentType} | Score: ${qScore}/100`);
      if (d.data?.prompt || d.data?.title) {
        console.log(`  Title/Prompt: ${(d.data.prompt || d.data.title).slice(0, 90)}...`);
      }
      console.log('');
    }
    return;
  }

  // 3. GENERATE SINGLE
  if (command === '--generate') {
    const s = new SarvamAuthoringService();
    if (!s.isConfigured()) {
      console.error('Error: Sarvam API is not configured.');
      process.exit(1);
    }

    const contentType = flags.type || 'coding_exercise';
    const unit = flags.unit || 'unit_01';
    const lesson = flags.lesson || '1.4_the_print_function.json';
    const concept = flags.concept || 'print';
    const difficulty = flags.difficulty || 'medium';

    console.log(`Generating ${contentType} for ${unit}/${lesson} (${concept})...`);

    const { systemPrompt, userPrompt, schemaHint } = buildPrompt({
      contentType,
      unitTitle: unit,
      lessonTitle: lesson,
      concept,
      difficulty
    });

    const res = await s.generateStructuredJson({
      systemPrompt,
      userPrompt,
      schemaHint,
      temperature: 0.25,
      max_tokens: 3000
    });

    const validation = validateContentItem(res.data);
    const draftId = `draft_${unit}_${lesson.replace(/\.json$/, '')}_${contentType}_${Date.now()}`;
    const draft = saveDraft({
      id: draftId,
      targetUnit: unit,
      targetLesson: lesson,
      contentType,
      status: validation.isValid ? 'reviewed' : 'draft',
      qualityScore: validation.qualityScore,
      data: res.data,
      validation
    });

    console.log(`\n✅ Generated successfully!`);
    console.log(`Draft ID: ${draft.id}`);
    console.log(`Quality Score: ${validation.qualityScore}/100 (Valid: ${validation.isValid})`);
    if (validation.issues.length > 0) {
      console.log('Issues identified:');
      validation.issues.forEach(iss => console.log(`  [${iss.severity}] ${iss.message}`));
    }

    if (flags.publish && validation.isValid) {
      console.log('Publishing directly to lesson...');
      const pubRes = publishDraft(draft.id);
      console.log(`Published as ${pubRes.publishedId} in ${lesson}!`);
    }
    return;
  }

  // 4. PUBLISH DRAFT
  if (command === '--publish') {
    const draftId = args[1];
    if (!draftId) {
      console.error('Usage: node sarvam-cli.cjs --publish <draftId>');
      process.exit(1);
    }
    const pub = publishDraft(draftId);
    console.log(`✅ Draft ${draftId} published successfully as item ${pub.publishedId}!`);
    return;
  }

  // 5. PUBLISH ALL REVIEWED
  if (command === '--publish-all-reviewed') {
    const reviewed = listDrafts({ status: 'reviewed' }).filter(d => d.qualityScore >= 80);
    console.log(`Found ${reviewed.length} reviewed drafts with quality score >= 80.`);
    let count = 0;
    for (const d of reviewed) {
      try {
        const res = publishDraft(d.id);
        count++;
        console.log(`✓ Published [${d.id}] -> ${res.publishedId} in ${d.targetLesson}`);
      } catch (err) {
        console.error(`✗ Error publishing ${d.id}:`, err.message);
      }
    }
    console.log(`\nSuccessfully published ${count} items!`);
    return;
  }

  // 6. TARGET CAMPAIGN BATCH GENERATION
  if (command === '--batch-target') {
    const gen = new BatchCurriculumGenerator();
    const tasks = [
      // Batch 1: Unit 1 foundational exercises & debugging
      { taskId: 'u1_l1_debug_sandwich', unit: 'unit_01', lesson: '1.1_what_is_programming.json', unitTitle: 'Unit 1: Python Foundations', lessonTitle: 'What Is Programming?', contentType: 'debugging_challenge', concept: 'algorithm_sequence', difficulty: 'easy' },
      { taskId: 'u1_l2_predict_bytecode', unit: 'unit_01', lesson: '1.2_how_python_works.json', unitTitle: 'Unit 1: Python Foundations', lessonTitle: 'How Python Works', contentType: 'output_prediction', concept: 'pvm_execution', difficulty: 'easy' },
      { taskId: 'u1_l4_debug_quotes', unit: 'unit_01', lesson: '1.4_the_print_function.json', unitTitle: 'Unit 1: Python Foundations', lessonTitle: 'The Print Function', contentType: 'debugging_challenge', concept: 'print_quotes', difficulty: 'easy' },
      { taskId: 'u1_l4_code_multiline', unit: 'unit_01', lesson: '1.4_the_print_function.json', unitTitle: 'Unit 1: Python Foundations', lessonTitle: 'The Print Function', contentType: 'coding_exercise', concept: 'print_end_sep', difficulty: 'medium' },
      { taskId: 'u1_l6_debug_syntax', unit: 'unit_01', lesson: '1.6_basic_errors.json', unitTitle: 'Unit 1: Python Foundations', lessonTitle: 'Basic Errors', contentType: 'debugging_challenge', concept: 'syntax_error_colon', difficulty: 'easy' },

      // Batch 2: Unit 2 Variables, Data types, Naming
      { taskId: 'u2_l1_predict_reassign', unit: 'unit_02', lesson: '2.1_variables.json', unitTitle: 'Unit 2: Variables', lessonTitle: 'Variables', contentType: 'output_prediction', concept: 'variable_reassignment', difficulty: 'easy' },
      { taskId: 'u2_l2_debug_leading_digit', unit: 'unit_02', lesson: '2.2_naming_variables.json', unitTitle: 'Unit 2: Variables', lessonTitle: 'Naming Variables', contentType: 'debugging_challenge', concept: 'snake_case_syntax', difficulty: 'easy' },
      { taskId: 'u2_l3_code_tip_calc', unit: 'unit_02', lesson: '2.3_integers_and_floats.json', unitTitle: 'Unit 2: Variables', lessonTitle: 'Integers and Floats', contentType: 'real_world_problem', concept: 'float_division_rounding', difficulty: 'medium' },
      { taskId: 'u2_l4_debug_apostrophe', unit: 'unit_02', lesson: '2.4_strings.json', unitTitle: 'Unit 2: Variables', lessonTitle: 'Strings', contentType: 'debugging_challenge', concept: 'escape_quotes', difficulty: 'medium' },
      { taskId: 'u2_l7_predict_type_cast', unit: 'unit_02', lesson: '2.7_type_conversion_casting.json', unitTitle: 'Unit 2: Variables', lessonTitle: 'Type Conversion Casting', contentType: 'output_prediction', concept: 'int_float_conversion', difficulty: 'medium' },

      // Batch 3: Unit 3 Operators & PEMDAS
      { taskId: 'u3_l1_code_floor_modulo', unit: 'unit_03', lesson: '3.1_arithmetic_operators.json', unitTitle: 'Unit 3: Operators', lessonTitle: 'Arithmetic Operators', contentType: 'coding_exercise', concept: 'modulo_arithmetic', difficulty: 'medium' },
      { taskId: 'u3_l2_predict_pemdas', unit: 'unit_03', lesson: '3.2_order_of_operations_pemdas.json', unitTitle: 'Unit 3: Operators', lessonTitle: 'Order of Operations PEMDAS', contentType: 'output_prediction', concept: 'pemdas_precedence', difficulty: 'medium' },
      { taskId: 'u3_l4_debug_comparison_eq', unit: 'unit_03', lesson: '3.4_comparison_operators.json', unitTitle: 'Unit 3: Operators', lessonTitle: 'Comparison Operators', contentType: 'debugging_challenge', concept: 'assignment_vs_comparison', difficulty: 'easy' },
      { taskId: 'u3_l5_predict_short_circuit', unit: 'unit_03', lesson: '3.5_logical_operators.json', unitTitle: 'Unit 3: Operators', lessonTitle: 'Logical Operators', contentType: 'output_prediction', concept: 'short_circuit_evaluation', difficulty: 'hard' },

      // Batch 4: Unit 4 I/O & F-strings
      { taskId: 'u4_l2_debug_input_str', unit: 'unit_04', lesson: '4.2_processing_numeric_input.json', unitTitle: 'Unit 4: Input and Output', lessonTitle: 'Processing Numeric Input', contentType: 'debugging_challenge', concept: 'input_int_cast', difficulty: 'medium' },
      { taskId: 'u4_l4_code_receipt', unit: 'unit_04', lesson: '4.4_f_strings.json', unitTitle: 'Unit 4: Input and Output', lessonTitle: 'F-Strings', contentType: 'real_world_problem', concept: 'f_string_formatting', difficulty: 'medium' },

      // Batch 5: Unit 5 Conditionals & Project
      { taskId: 'u5_l1_debug_indentation', unit: 'unit_05', lesson: '5.1_the_if_statement.json', unitTitle: 'Unit 5: Conditionals', lessonTitle: 'The If Statement', contentType: 'debugging_challenge', concept: 'indentation_syntax', difficulty: 'easy' },
      { taskId: 'u5_l3_predict_elif_order', unit: 'unit_05', lesson: '5.3_multiple_paths_with_elif.json', unitTitle: 'Unit 5: Conditionals', lessonTitle: 'Multiple Paths with Elif', contentType: 'output_prediction', concept: 'elif_branch_order', difficulty: 'medium' },
      { taskId: 'u5_l6_project_calc', unit: 'unit_05', lesson: '5.6_project_interactive_calculator.json', unitTitle: 'Unit 5: Conditionals', lessonTitle: 'Project Interactive Calculator', contentType: 'mini_project', concept: 'calculator_state', difficulty: 'hard' },

      // Batch 6: Unit 6 Loops & Game Project
      { taskId: 'u6_l2_predict_while_count', unit: 'unit_06', lesson: '6.2_the_while_loop.json', unitTitle: 'Unit 6: Loops', lessonTitle: 'The While Loop', contentType: 'output_prediction', concept: 'while_counter_update', difficulty: 'medium' },
      { taskId: 'u6_l3_debug_infinite_loop', unit: 'unit_06', lesson: '6.3_avoiding_infinite_loops.json', unitTitle: 'Unit 6: Loops', lessonTitle: 'Avoiding Infinite Loops', contentType: 'debugging_challenge', concept: 'loop_increment_omitted', difficulty: 'medium' },
      { taskId: 'u6_l5_predict_range_stop', unit: 'unit_06', lesson: '6.5_the_range_function.json', unitTitle: 'Unit 6: Loops', lessonTitle: 'The Range Function', contentType: 'output_prediction', concept: 'range_non_inclusive', difficulty: 'medium' },
      { taskId: 'u6_l8_project_guess_game', unit: 'unit_06', lesson: '6.8_project_number_guessing_game.json', unitTitle: 'Unit 6: Loops', lessonTitle: 'Project Number Guessing Game', contentType: 'mini_project', concept: 'binary_search_guessing', difficulty: 'hard' }
    ];

    console.log(`Running targeted batch generation campaign of ${tasks.length} curriculum items...`);
    await gen.runCampaign(tasks);
    console.log('\nCampaign generation complete!');

    if (flags.publish) {
      console.log('\nAuto-publishing all reviewed drafts with score >= 80...');
      const reviewed = listDrafts({ status: 'reviewed' }).filter(d => d.qualityScore >= 80);
      let count = 0;
      for (const d of reviewed) {
        try {
          const res = publishDraft(d.id);
          count++;
          console.log(`✓ Published [${d.id}] -> ${res.publishedId} in ${d.targetLesson}`);
        } catch (err) {
          console.error(`✗ Error publishing ${d.id}:`, err.message);
        }
      }
      console.log(`\nSuccessfully published ${count} high-quality items into canonical lessons!`);
    }
    return;
  }

  console.log(`
VYNTAX Sarvam AI Content Factory CLI

Available Commands:
  --status                       Check Sarvam service status, model, and draft counts
  --drafts                       List saved drafts (--unit, --lesson, --type, --status)
  --generate                     Generate content item (--type, --unit, --lesson, --concept, --publish)
  --batch-target                 Run high-value curriculum generation campaign
  --publish <draftId>            Publish an approved draft into target lesson
  --publish-all-reviewed         Publish all reviewed drafts with score >= 80
`);
}

main().catch(err => {
  console.error('Fatal CLI Error:', err);
  process.exit(1);
});

