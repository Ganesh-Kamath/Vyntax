import React, { useState, useMemo, useEffect } from 'react';
import Editor from '@monaco-editor/react';
import { useApp } from '../context/AppContext';
import { MistakeRecord } from '../types';
import { sound } from '../utils/audio';
import { Icon } from '../components/ui/Icon';
import { Button } from '../components/common/Button';
import { Badge } from '../components/common/Badge';
import { Card } from '../components/common/Card';
import { ProgressBar } from '../components/common/ProgressBar';
import { codeExecutionService } from '../services/codeExecutionService';
import { progressionService } from '../services/progressionService';
import {
  ALL_REPAIR_DRILLS,
  REPAIR_DRILLS,
  ConceptRepairDrill,
  RepairStep
} from '../curriculum/python/repair';
import { MisconceptionTag } from '../types/question';

function stripDuplicateCodeFence(prompt: string, snippet?: string): string {
  if (!snippet || !prompt.includes('```')) return prompt;
  return prompt.replace(/```python[\s\S]*?```/g, '').trim();
}

export const MistakeReviewView: React.FC = () => {
  const { 
    userProgress,
    mistakes, 
    resolveMistake,
    recordProactiveRepair,
    navigateTo, 
    theme, 
    currentRoute,
    freezeInventory,
    freezeRepairsProgress
  } = useApp();

  // Active repair drill state
  const [activeDrill, setActiveDrill] = useState<ConceptRepairDrill | null>(null);
  const [activeMistake, setActiveMistake] = useState<MistakeRecord | null>(null);
  const [activeSteps, setActiveSteps] = useState<[RepairStep, RepairStep, RepairStep, RepairStep] | null>(null);
  const [currentStepIndex, setCurrentStepIndex] = useState<number>(0);
  const [missingDrillTag, setMissingDrillTag] = useState<string | null>(null);

  // Interaction states inside drill
  const [selectedOptionId, setSelectedOptionId] = useState<string | null>(null);
  const [optionSubmitted, setOptionSubmitted] = useState<boolean>(false);
  const [optionIsCorrect, setOptionIsCorrect] = useState<boolean>(false);
  const [userCode, setUserCode] = useState<string>('');
  const [terminalOutput, setTerminalOutput] = useState<string>('');
  const [isExecuting, setIsExecuting] = useState<boolean>(false);
  const [testResult, setTestResult] = useState<{ passed: boolean; message: string } | null>(null);
  const [currentHintLevel, setCurrentHintLevel] = useState<number>(0);
  const [drillCompleted, setDrillCompleted] = useState<boolean>(false);
  const [completionMode, setCompletionMode] = useState<'resolved_mistake' | 'proactive_drill'>('resolved_mistake');

  // Check URL or route for deep link drill (?drill=<tag>)
  useEffect(() => {
    let drillParam: string | null = null;
    if (typeof window !== 'undefined' && window.location.search) {
      const params = new URLSearchParams(window.location.search);
      drillParam = params.get('drill');
    }
    if (!drillParam && currentRoute.includes('drill=')) {
      const parts = currentRoute.split('drill=');
      if (parts[1]) {
        drillParam = decodeURIComponent(parts[1].split('&')[0]);
      }
    }

    if (drillParam) {
      const normalized = drillParam.trim().toUpperCase().replace(/\s+/g, '_') as MisconceptionTag;
      const matched = REPAIR_DRILLS[normalized];
      if (matched) {
        setMissingDrillTag(null);
        startDrill(matched);
      } else {
        setMissingDrillTag(drillParam);
        setActiveDrill(null);
        setActiveSteps(null);
      }
    } else {
      setMissingDrillTag(null);
    }
  }, [currentRoute]);

  // Compute honest mastery status for each concept drill using progressionService single source of truth
  const getConceptStatus = (tag: MisconceptionTag) => {
    const mastery = progressionService.getRepairConceptMastery(tag, userProgress);
    const color =
      mastery.status === 'needs_repair'
        ? ('warning' as const)
        : mastery.status === 'improving'
        ? ('brand' as const)
        : mastery.status === 'solid'
        ? ('success' as const)
        : ('neutral' as const);
    return {
      ...mastery,
      color
    };
  };

  const startDrill = (drill: ConceptRepairDrill, mistake?: MistakeRecord) => {
    sound.playClick();
    const targetMistake =
      mistake ||
      mistakes.find(m => String(m.mistakeType || '').toUpperCase().replace(/\s+/g, '_') === drill.tag && !m.resolved) ||
      mistakes.find(m => String(m.mistakeType || '').toUpperCase().replace(/\s+/g, '_') === drill.tag);
    setActiveDrill(drill);
    setActiveMistake(targetMistake || null);
    // Keep canonical starter bug for Step 3 tests; targetMistake.userCode is shown as reference context
    const steps = drill.getSteps();
    setActiveSteps(steps);
    setCurrentStepIndex(0);
    resetStepState(steps[0]);
    setDrillCompleted(false);
    setMissingDrillTag(null);
  };

  const resetStepState = (step: RepairStep) => {
    setSelectedOptionId(null);
    setOptionSubmitted(false);
    setOptionIsCorrect(false);
    setUserCode(step.starterCode || '');
    setTerminalOutput('');
    setTestResult(null);
    setCurrentHintLevel(0);
  };

  const handleExitDrill = () => {
    setActiveDrill(null);
    setActiveSteps(null);
    setDrillCompleted(false);
    if (currentRoute.includes('drill=')) {
      navigateTo('/app/review');
    }
  };

  const handleNextStep = () => {
    if (!activeSteps || !activeDrill) return;
    if (currentStepIndex < activeSteps.length - 1) {
      const nextIndex = currentStepIndex + 1;
      setCurrentStepIndex(nextIndex);
      resetStepState(activeSteps[nextIndex]);
      sound.playClick();
    } else {
      // Completed all 4 steps! Only complete once per drill run
      if (drillCompleted) return;
      sound.playRepair();
      setDrillCompleted(true);
      if (activeMistake && !activeMistake.resolved) {
        setCompletionMode('resolved_mistake');
        resolveMistake(activeMistake.id);
      } else {
        setCompletionMode('proactive_drill');
        recordProactiveRepair(activeDrill.tag);
      }
    }
  };

  const handleRunCode = async () => {
    if (isExecuting) return;
    sound.playClick();
    setIsExecuting(true);
    setTerminalOutput('Executing Python...\n');
    try {
      const res = await codeExecutionService.executeRaw(userCode);
      if (res.error) {
        setTerminalOutput(`${res.error}\n`);
      } else {
        setTerminalOutput(res.stdout || '(Program completed with no terminal output)\n');
      }
    } catch (err) {
      setTerminalOutput(`Execution error: ${err}\n`);
    } finally {
      setIsExecuting(false);
    }
  };

  const handleCheckCode = async (step: RepairStep) => {
    if (isExecuting) return;
    sound.playClick();
    setIsExecuting(true);
    try {
      const tests = (step.testCases || []).map((tc, idx) => ({
        id: tc.id || `tc_${idx + 1}`,
        description: tc.description || `Check ${idx + 1}`,
        expectedOutput: tc.expectedOutput || step.expectedOutput || '',
        input: tc.input || '',
        isHidden: false,
        assertionPython: tc.assertionPython || ''
      }));
      if (tests.length === 0 && step.expectedOutput) {
        tests.push({
          id: 'tc_expected',
          description: 'Expected output check',
          expectedOutput: step.expectedOutput,
          input: '',
          isHidden: false,
          assertionPython: ''
        });
      }

      const execRes = await codeExecutionService.execute(userCode, {
        id: `repair_${activeDrill?.tag || 'step'}_${step.stepNumber}`,
        lessonId: activeMistake?.lessonId || '1.1',
        title: step.title,
        instructionMarkdown: step.prompt,
        starterCode: step.starterCode || '',
        solutionCode: step.referenceSolution || '',
        type: 'repair',
        tests
      });

      setTerminalOutput(execRes.stdout || execRes.error || '');

      if (execRes.success) {
        sound.playSuccess();
        setTestResult({
          passed: true,
          message: '[PASS] All checks passed! Your code runs cleanly and verifies the concept.'
        });
      } else {
        sound.playError();
        const failedDetail = execRes.testResults?.find(t => !t.passed)?.error || execRes.diagnostic?.message || execRes.error;
        setTestResult({
          passed: false,
          message: `[FAIL] ${failedDetail || 'Code did not satisfy all checks yet. Review the hints and try again.'}`
        });
      }
    } catch (err) {
      sound.playError();
      setTestResult({ passed: false, message: `[FAIL] Evaluation error: ${err}` });
    } finally {
      setIsExecuting(false);
    }
  };

  // Group drills by categories
  const categories = useMemo(() => {
    const map: { [cat: string]: ConceptRepairDrill[] } = {};
    ALL_REPAIR_DRILLS.forEach(drill => {
      if (!map[drill.category]) map[drill.category] = [];
      map[drill.category].push(drill);
    });
    return map;
  }, []);

  const totalUnresolved = mistakes.filter(m => !m.resolved).length;
  const totalSolid = ALL_REPAIR_DRILLS.filter(d => getConceptStatus(d.tag).status === 'solid').length;
  const totalAssessed = ALL_REPAIR_DRILLS.filter(d => getConceptStatus(d.tag).status !== 'unassessed').length;

  // Missing deep-linked repair drill state
  if (missingDrillTag) {
    return (
      <div style={{ maxWidth: '580px', margin: '48px auto', padding: '32px 24px', textAlign: 'center' }} className="animate-fade-in">
        <div style={{ width: '64px', height: '64px', borderRadius: '50%', backgroundColor: 'var(--warning-bg)', color: 'var(--warning-text)', border: '1.5px solid var(--warning-border)', margin: '0 auto 16px', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
          <Icon name="alert-triangle" size={32} />
        </div>
        <h2 style={{ fontSize: '1.5rem', fontWeight: 800, color: 'var(--text-primary)', fontFamily: 'var(--font-display)', marginBottom: '8px' }}>
          Repair Drill Unavailable
        </h2>
        <p style={{ color: 'var(--text-secondary)', fontSize: '0.95rem', lineHeight: 1.5, marginBottom: '24px' }}>
          The requested concept drill (&ldquo;{missingDrillTag}&rdquo;) was not found in the Fix-It Lab catalog. Choose a verified concept drill below.
        </p>
        <Button variant="primary" size="md" onClick={() => navigateTo('/app/review')}>
          View All Fix-It Drills
        </Button>
      </div>
    );
  }

  // -------------------------------------------------------------
  // RENDER: 4-Step Repair Drill Runner Modal / View
  // -------------------------------------------------------------
  if (activeDrill && activeSteps) {
    const currentStep = activeSteps[currentStepIndex];

    if (drillCompleted) {
      return (
        <div style={{ maxWidth: '640px', margin: '40px auto', padding: '40px 24px', textAlign: 'center' }} className="animate-pop-in">
          <div style={{ width: '80px', height: '80px', borderRadius: '50%', backgroundColor: 'var(--success-bg)', color: 'var(--success-solid)', border: '2px solid var(--success-solid)', margin: '0 auto 20px', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
            <Icon name="check" size={48} stroke={3} />
          </div>
          <Badge variant="success" size="md">
            {completionMode === 'resolved_mistake' ? 'Mistake Resolved' : 'Drill Completed'}
          </Badge>
          <h1 style={{ fontSize: '2rem', fontWeight: 800, marginTop: '12px', marginBottom: '8px', color: 'var(--text-primary)', fontFamily: 'var(--font-display)' }}>
            {activeDrill.friendlyTitle}
          </h1>
          <p style={{ color: 'var(--text-secondary)', fontSize: '1rem', lineHeight: 1.5, marginBottom: '28px' }}>
            You completed the 4-step repair drill! You spotted the bug, mastered the mental model, fixed the syntax, and proved your understanding with a transfer challenge.
          </p>

          <div style={{ display: 'inline-flex', alignItems: 'center', gap: '8px', padding: '8px 18px', borderRadius: 'var(--radius-full)', backgroundColor: 'var(--bg-surface)', border: '1px solid var(--border-default)', marginBottom: '32px' }}>
            <Icon name="sparkles" size={18} color="var(--warning-text)" />
            <span style={{ fontSize: '0.9rem', fontWeight: 800, color: 'var(--text-primary)' }}>
              +{completionMode === 'resolved_mistake' ? 50 : 25} XP Banked • Mastery Updated
            </span>
          </div>

          <div>
            <Button
              variant="primary"
              size="lg"
              onClick={handleExitDrill}
              icon={<Icon name="arrow-right" size={18} />}
              iconPosition="right"
            >
              Return to Fix-It Lab
            </Button>
          </div>
        </div>
      );
    }

    return (
      <div style={{ maxWidth: '840px', margin: '20px auto', padding: '20px 20px 80px' }} className="animate-fade-in">
        {/* Drill Header */}
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '16px' }}>
          <button
            onClick={handleExitDrill}
            style={{ display: 'inline-flex', alignItems: 'center', gap: '6px', background: 'none', border: 'none', color: 'var(--text-secondary)', cursor: 'pointer', fontWeight: 600, fontSize: '0.88rem' }}
          >
            <Icon name="arrow-left" size={16} /> Exit Drill
          </button>
          <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
            <Badge variant="brand" size="sm">STEP {currentStepIndex + 1} OF 4</Badge>
            <span style={{ fontSize: '0.85rem', fontWeight: 700, color: 'var(--text-muted)' }}>{currentStep.title}</span>
          </div>
        </div>

        {/* Progress Bar */}
        <div style={{ marginBottom: '24px' }}>
          <ProgressBar progress={((currentStepIndex + 1) / 4) * 100} height={6} />
        </div>

        {/* Drill Title & Subtitle */}
        <div style={{ marginBottom: '24px' }}>
          <h2 style={{ fontSize: '1.5rem', fontWeight: 800, color: 'var(--text-primary)', fontFamily: 'var(--font-display)', marginBottom: '4px' }}>
            {currentStep.title}: {currentStep.whatWereFixing}
          </h2>
          <p style={{ color: 'var(--text-secondary)', fontSize: '0.92rem', margin: 0 }}>
            {activeDrill.friendlyTitle} • {activeDrill.category}
          </p>
        </div>

        {/* STEP 1: SPOT IT (Multiple Choice / Predict Output) */}
        {currentStep.stepNumber === 1 && (
          <div style={{ backgroundColor: 'var(--bg-surface)', padding: '24px', borderRadius: 'var(--radius-xl)', border: '1px solid var(--border-default)', marginBottom: '24px' }}>
            <p style={{ fontSize: '1.05rem', fontWeight: 700, color: 'var(--text-primary)', marginBottom: '16px', lineHeight: 1.5 }}>
              {stripDuplicateCodeFence(currentStep.prompt, currentStep.codeSnippet)}
            </p>

            {currentStep.codeSnippet && (
              <pre style={{ backgroundColor: 'var(--code-bg, #1E1E1E)', color: 'var(--code-text, #D4D4D4)', padding: '16px', borderRadius: 'var(--radius-md)', fontFamily: 'var(--font-mono)', fontSize: '0.9rem', marginBottom: '20px', overflowX: 'auto', border: '1px solid var(--border-subtle)' }}>
                <code>{currentStep.codeSnippet}</code>
              </pre>
            )}

            <div style={{ display: 'flex', flexDirection: 'column', gap: '10px', marginBottom: '24px' }} role="radiogroup" aria-label="Spot the bug options">
              {currentStep.options?.map((opt) => {
                const isSelected = selectedOptionId === opt.id;
                let bg = 'var(--bg-surface)';
                let border = isSelected ? '2px solid var(--brand-primary)' : '1px solid var(--border-default)';

                if (optionSubmitted) {
                  if (opt.isCorrect && (optionIsCorrect || isSelected)) {
                    bg = 'var(--success-bg)';
                    border = '2px solid var(--success-solid)';
                  } else if (isSelected && !opt.isCorrect) {
                    bg = 'var(--error-bg)';
                    border = '2px solid var(--error-solid)';
                  }
                }

                return (
                  <button
                    type="button"
                    key={opt.id}
                    role="radio"
                    aria-checked={isSelected}
                    disabled={optionSubmitted && optionIsCorrect}
                    onClick={() => {
                      if (!optionSubmitted) setSelectedOptionId(opt.id);
                    }}
                    style={{
                      width: '100%',
                      textAlign: 'left',
                      padding: '14px 18px',
                      borderRadius: 'var(--radius-lg)',
                      backgroundColor: bg,
                      border,
                      cursor: optionSubmitted ? 'default' : 'pointer',
                      transition: 'all var(--transition-fast)'
                    }}
                  >
                    <div style={{ fontWeight: 600, fontSize: '0.95rem', color: 'var(--text-primary)' }}>{opt.text}</div>
                    {optionSubmitted && isSelected && (
                      <div style={{ fontSize: '0.82rem', marginTop: '6px', color: opt.isCorrect ? 'var(--success-text)' : 'var(--error-text)' }}>
                        <strong>{opt.isCorrect ? '[Correct] ' : '[Try Again] '}</strong>
                        {opt.explanation}
                      </div>
                    )}
                  </button>
                );
              })}
            </div>

            <div style={{ display: 'flex', justifyContent: 'flex-end', gap: '12px' }}>
              {!optionSubmitted ? (
                <Button
                  variant="primary"
                  size="md"
                  disabled={!selectedOptionId}
                  onClick={() => {
                    sound.playClick();
                    const opt = currentStep.options?.find(o => o.id === selectedOptionId);
                    const ok = Boolean(opt?.isCorrect);
                    setOptionSubmitted(true);
                    setOptionIsCorrect(ok);
                    if (ok) sound.playSuccess();
                    else sound.playError();
                  }}
                >
                  Confirm Choice
                </Button>
              ) : !optionIsCorrect ? (
                <Button
                  variant="secondary"
                  size="md"
                  onClick={() => {
                    setOptionSubmitted(false);
                    setSelectedOptionId(null);
                  }}
                >
                  Try Another Choice
                </Button>
              ) : (
                <Button
                  variant="success"
                  size="md"
                  onClick={handleNextStep}
                  icon={<Icon name="arrow-right" size={16} />}
                  iconPosition="right"
                >
                  Continue to Step 2
                </Button>
              )}
            </div>
          </div>
        )}

        {/* STEP 2: UNDERSTAND WHY (Mental model explanation + Diagram) */}
        {currentStep.stepNumber === 2 && (
          <div style={{ backgroundColor: 'var(--bg-surface)', padding: '24px', borderRadius: 'var(--radius-xl)', border: '1px solid var(--border-default)', marginBottom: '24px' }}>
            <div style={{ display: 'inline-flex', alignItems: 'center', gap: '6px', padding: '4px 10px', borderRadius: 'var(--radius-full)', backgroundColor: 'var(--brand-light)', color: 'var(--brand-text)', fontSize: '0.78rem', fontWeight: 800, textTransform: 'uppercase', marginBottom: '12px' }}>
              <Icon name="bulb" size={14} /> Mental Model
            </div>

            <p style={{ fontSize: '1.02rem', lineHeight: 1.6, color: 'var(--text-primary)', marginBottom: '18px' }}>
              {currentStep.explanationText}
            </p>

            {currentStep.diagram && (
              <pre style={{ backgroundColor: 'var(--bg-app)', color: 'var(--brand-primary)', padding: '16px 20px', borderRadius: 'var(--radius-lg)', fontFamily: 'var(--font-mono)', fontSize: '0.88rem', fontWeight: 700, lineHeight: 1.5, marginBottom: '20px', border: '1px solid var(--border-subtle)', whiteSpace: 'pre-wrap' }}>
                {currentStep.diagram}
              </pre>
            )}

            <p style={{ fontSize: '0.95rem', fontWeight: 700, color: 'var(--text-primary)', marginBottom: '14px' }}>
              {currentStep.prompt}
            </p>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '10px', marginBottom: '24px' }} role="radiogroup" aria-label="Understand why options">
              {currentStep.options?.map((opt) => {
                const isSelected = selectedOptionId === opt.id;
                let bg = 'var(--bg-surface)';
                let border = isSelected ? '2px solid var(--brand-primary)' : '1px solid var(--border-default)';

                if (optionSubmitted) {
                  if (opt.isCorrect && (optionIsCorrect || isSelected)) {
                    bg = 'var(--success-bg)';
                    border = '2px solid var(--success-solid)';
                  } else if (isSelected && !opt.isCorrect) {
                    bg = 'var(--error-bg)';
                    border = '2px solid var(--error-solid)';
                  }
                }

                return (
                  <button
                    type="button"
                    key={opt.id}
                    role="radio"
                    aria-checked={isSelected}
                    disabled={optionSubmitted && optionIsCorrect}
                    onClick={() => {
                      if (!optionSubmitted) setSelectedOptionId(opt.id);
                    }}
                    style={{
                      width: '100%',
                      textAlign: 'left',
                      padding: '12px 16px',
                      borderRadius: 'var(--radius-md)',
                      backgroundColor: bg,
                      border,
                      cursor: optionSubmitted ? 'default' : 'pointer'
                    }}
                  >
                    <div style={{ fontWeight: 600, fontSize: '0.9rem', color: 'var(--text-primary)' }}>{opt.text}</div>
                    {optionSubmitted && isSelected && (
                      <div style={{ fontSize: '0.8rem', marginTop: '4px', color: opt.isCorrect ? 'var(--success-text)' : 'var(--error-text)' }}>
                        <strong>{opt.isCorrect ? '[Correct] ' : '[Try Again] '}</strong>
                        {opt.explanation}
                      </div>
                    )}
                  </button>
                );
              })}
            </div>

            <div style={{ display: 'flex', justifyContent: 'space-between', gap: '12px' }}>
              <Button
                variant="secondary"
                size="md"
                onClick={() => {
                  setCurrentStepIndex(0);
                  resetStepState(activeSteps[0]);
                }}
              >
                Back to Step 1
              </Button>
              {!optionSubmitted ? (
                <Button
                  variant="primary"
                  size="md"
                  disabled={!selectedOptionId}
                  onClick={() => {
                    sound.playClick();
                    const opt = currentStep.options?.find(o => o.id === selectedOptionId);
                    const ok = Boolean(opt?.isCorrect);
                    setOptionSubmitted(true);
                    setOptionIsCorrect(ok);
                    if (ok) sound.playSuccess();
                    else sound.playError();
                  }}
                >
                  Verify Understanding
                </Button>
              ) : !optionIsCorrect ? (
                <Button
                  variant="secondary"
                  size="md"
                  onClick={() => {
                    setOptionSubmitted(false);
                    setSelectedOptionId(null);
                  }}
                >
                  Try Another Choice
                </Button>
              ) : (
                <Button
                  variant="success"
                  size="md"
                  onClick={handleNextStep}
                  icon={<Icon name="arrow-right" size={16} />}
                  iconPosition="right"
                >
                  Continue to Fix It
                </Button>
              )}
            </div>
          </div>
        )}

        {/* STEP 3 & STEP 4: CODE EDITOR (FIX IT & PROVE IT with Run + Check) */}
        {(currentStep.stepNumber === 3 || currentStep.stepNumber === 4) && (
          <div style={{ backgroundColor: 'var(--bg-surface)', padding: '24px', borderRadius: 'var(--radius-xl)', border: '1px solid var(--border-default)', marginBottom: '24px' }}>
            {currentStep.stepNumber === 3 && activeMistake?.userCode && (
              <div style={{ marginBottom: '16px', padding: '12px 14px', borderRadius: 'var(--radius-md)', backgroundColor: 'var(--bg-surface-subtle)', border: '1px solid var(--border-default)' }}>
                <div style={{ fontSize: '0.72rem', fontWeight: 800, color: 'var(--text-muted)', textTransform: 'uppercase', marginBottom: '6px' }}>
                  Your Recorded Mistake Snapshot ({activeMistake.lessonTitle || `Lesson ${activeMistake.lessonId}`}):
                </div>
                <pre style={{ margin: 0, fontFamily: 'var(--font-mono)', fontSize: '0.8rem', color: 'var(--text-secondary)', overflowX: 'auto' }}>
                  <code>{activeMistake.userCode}</code>
                </pre>
              </div>
            )}
            <p style={{ fontSize: '1rem', fontWeight: 700, color: 'var(--text-primary)', marginBottom: '16px', lineHeight: 1.5 }}>
              {currentStep.prompt}
            </p>

            <div style={{ borderRadius: 'var(--radius-lg)', overflow: 'hidden', border: '1px solid var(--border-default)', marginBottom: '14px' }}>
              <Editor
                height="180px"
                language="python"
                value={userCode}
                onChange={(val) => setUserCode(val || '')}
                theme={theme === 'dark' ? 'vs-dark' : 'light'}
                options={{
                  fontSize: 14,
                  minimap: { enabled: false },
                  scrollBeyondLastLine: false,
                  lineNumbers: 'on',
                  tabSize: 4
                }}
              />
            </div>

            {/* Run / Check Controls */}
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: '10px', marginBottom: '16px' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '8px', flexWrap: 'wrap' }}>
                <Button
                  variant="secondary"
                  size="sm"
                  onClick={handleRunCode}
                  disabled={isExecuting}
                  icon={<Icon name="player-play" size={14} />}
                >
                  Run Output
                </Button>
                <Button
                  variant="primary"
                  size="sm"
                  onClick={() => handleCheckCode(currentStep)}
                  disabled={isExecuting}
                  icon={<Icon name="check" size={14} />}
                >
                  {isExecuting ? 'Evaluating...' : 'Check Solution'}
                </Button>
              </div>

              {/* Progressive Hints Button */}
              {currentHintLevel < 3 && (
                <button
                  type="button"
                  onClick={() => {
                    sound.playClick();
                    setCurrentHintLevel(prev => Math.min(3, prev + 1));
                  }}
                  style={{ background: 'none', border: 'none', color: 'var(--brand-primary)', cursor: 'pointer', fontSize: '0.82rem', fontWeight: 700, display: 'flex', alignItems: 'center', gap: '4px' }}
                >
                  <Icon name="help" size={14} /> Need a hint? ({currentHintLevel}/3)
                </button>
              )}
            </div>

            {/* Hint Box */}
            {currentHintLevel > 0 && (
              <div style={{ backgroundColor: 'var(--brand-light)', padding: '12px 16px', borderRadius: 'var(--radius-md)', marginBottom: '14px', border: '1px solid var(--brand-border)', fontSize: '0.86rem', color: 'var(--text-primary)' }}>
                <strong>Hint {currentHintLevel}:</strong> {currentStep.progressiveHints[currentHintLevel - 1]}
              </div>
            )}

            {/* Terminal Output */}
            {terminalOutput && (
              <div style={{ marginBottom: '14px' }}>
                <div style={{ fontSize: '0.72rem', fontWeight: 800, textTransform: 'uppercase', color: 'var(--text-muted)', marginBottom: '4px' }}>
                  Standard Output (stdout):
                </div>
                <pre style={{ backgroundColor: '#18181B', color: '#FAFAFA', padding: '10px 14px', borderRadius: 'var(--radius-sm)', fontSize: '0.82rem', fontFamily: 'var(--font-mono)', margin: 0, overflowX: 'auto', maxHeight: '100px' }}>
                  {terminalOutput}
                </pre>
              </div>
            )}

            {/* Test Case Feedback */}
            <div aria-live="polite">
              {testResult && (
                <div style={{ padding: '12px 16px', borderRadius: 'var(--radius-md)', backgroundColor: testResult.passed ? 'var(--success-bg)' : 'var(--error-bg)', border: testResult.passed ? '1px solid var(--success-solid)' : '1px solid var(--error-solid)', color: testResult.passed ? 'var(--success-text)' : 'var(--error-text)', fontSize: '0.88rem', fontWeight: 600, marginBottom: '16px' }}>
                  {testResult.message}
                </div>
              )}
            </div>

            {testResult?.passed && (
              <div style={{ display: 'flex', justifyContent: 'flex-end' }}>
                <Button
                  variant="success"
                  size="md"
                  onClick={handleNextStep}
                  icon={<Icon name="arrow-right" size={16} />}
                  iconPosition="right"
                >
                  {currentStep.stepNumber === 3 ? 'Continue to Prove It' : 'Complete Concept Repair'}
                </Button>
              </div>
            )}
          </div>
        )}
      </div>
    );
  }

  // -------------------------------------------------------------
  // RENDER: Fix-It Lab Main View (Concept Cards & Categories)
  // -------------------------------------------------------------
  return (
    <div style={{ maxWidth: '1080px', margin: '0 auto', padding: 'clamp(18px, 3vw, 28px) clamp(14px, 3vw, 20px) 80px' }} className="animate-fade-in">
      {/* Header Banner */}
      <div style={{ marginBottom: '28px' }}>
        <div style={{ display: 'flex', alignItems: 'center', flexWrap: 'wrap', gap: '10px', marginBottom: '8px' }}>
          <h1 style={{ fontSize: '2rem', fontWeight: 800, color: 'var(--text-primary)', fontFamily: 'var(--font-display)', margin: 0 }}>
            Fix-It Lab
          </h1>
          {totalUnresolved > 0 ? (
            <Badge variant="warning" size="md">{totalUnresolved} Needs Practice</Badge>
          ) : totalAssessed > 0 ? (
            <Badge variant="success" size="md">{totalSolid}/{ALL_REPAIR_DRILLS.length} Concepts Solid</Badge>
          ) : (
            <Badge variant="neutral" size="md">No Mistakes Logged Yet</Badge>
          )}
        </div>
        <p style={{ color: 'var(--text-secondary)', fontSize: '0.95rem', margin: 0, maxWidth: '700px', lineHeight: 1.5 }}>
          Repair real Python misconceptions through a 4-step workflow: Spot It, Understand Why, Fix It, and Prove It. Concepts start as <strong>Unassessed</strong> and reach <strong>Solid</strong> after you complete repair drills with zero unresolved mistakes.
        </p>
      </div>

      {/* Streak Freeze Earning Card */}
      <div
        style={{
          background: 'linear-gradient(135deg, rgba(56, 189, 248, 0.08) 0%, rgba(14, 165, 233, 0.12) 100%)',
          border: '1.5px solid #38BDF8',
          borderRadius: 'var(--radius-xl)',
          padding: '16px 22px',
          marginBottom: '28px',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          flexWrap: 'wrap',
          gap: '14px'
        }}
      >
        <div style={{ display: 'flex', alignItems: 'center', gap: '14px' }}>
          <div
            style={{
              width: '42px',
              height: '42px',
              borderRadius: '50%',
              background: '#E0F2FE',
              border: '2px solid #38BDF8',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              fontSize: '1.35rem',
              flexShrink: 0
            }}
          >
            ❄️
          </div>
          <div>
            <div style={{ fontWeight: 800, fontSize: '0.95rem', color: 'var(--text-primary)' }}>
              Earn Streak Protection
            </div>
            <div style={{ fontSize: '0.8125rem', color: 'var(--text-secondary)' }}>
              Resolve 3 misconceptions to earn a Streak Freeze ({freezeRepairsProgress}/3 resolved). Owned: <strong>{freezeInventory}/2</strong>
            </div>
          </div>
        </div>
        <div style={{ display: 'flex', gap: '6px', alignItems: 'center' }}>
          {[0, 1, 2].map(idx => (
            <div
              key={idx}
              style={{
                width: '32px',
                height: '8px',
                borderRadius: '4px',
                backgroundColor: idx < freezeRepairsProgress ? '#0284C7' : 'rgba(2, 132, 199, 0.2)'
              }}
              title={idx < freezeRepairsProgress ? 'Resolved bug' : 'Pending resolution'}
            />
          ))}
        </div>
      </div>

      {/* If 0 mistakes total: Inviting Honest Empty State */}
      {mistakes.length === 0 && (
        <Card variant="default" padding="lg" style={{ marginBottom: '36px', textAlign: 'center', backgroundColor: 'var(--bg-surface)' }}>
          <div style={{ width: '64px', height: '64px', borderRadius: '50%', backgroundColor: 'var(--brand-light)', color: 'var(--brand-primary)', margin: '0 auto 16px', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
            <Icon name="tool" size={32} />
          </div>
          <h2 style={{ fontSize: '1.25rem', fontWeight: 800, color: 'var(--text-primary)', marginBottom: '8px', fontFamily: 'var(--font-display)' }}>
            No Mistakes Recorded Yet
          </h2>
          <p style={{ color: 'var(--text-secondary)', fontSize: '0.92rem', maxWidth: '520px', margin: '0 auto 20px', lineHeight: 1.5 }}>
            When you encounter a misconception in a lesson or challenge, it automatically appears here for targeted repair. Your concepts currently show <strong>Unassessed</strong> until you complete their Fix-It drills below.
          </p>
          <Button
            variant="secondary"
            size="md"
            onClick={() => startDrill(ALL_REPAIR_DRILLS[0])}
            icon={<Icon name="tool" size={16} />}
          >
            Start a Proactive Concept Drill
          </Button>
        </Card>
      )}

      {/* Categorized Concept Grid */}
      {Object.entries(categories).map(([categoryName, drills]) => (
        <div key={categoryName} style={{ marginBottom: '36px' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '16px' }}>
            <Icon name="tag" size={18} color="var(--brand-primary)" />
            <h2 style={{ fontSize: '1.2rem', fontWeight: 800, color: 'var(--text-primary)', margin: 0, fontFamily: 'var(--font-display)' }}>
              {categoryName}
            </h2>
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 300px), 1fr))', gap: '18px' }}>
            {drills.map((drill) => {
              const { status, label, color, unresolvedCount, evidenceCount } = getConceptStatus(drill.tag);
              const latestMistake = mistakes.find(m => String(m.mistakeType || '').toUpperCase().replace(/\s+/g, '_') === drill.tag && !m.resolved)
                || mistakes.find(m => String(m.mistakeType || '').toUpperCase().replace(/\s+/g, '_') === drill.tag);

              return (
                <div
                  key={drill.tag}
                  style={{
                    backgroundColor: 'var(--bg-surface)',
                    borderRadius: 'var(--radius-xl)',
                    border: unresolvedCount > 0 ? '1.5px solid var(--warning-border)' : status === 'solid' ? '1.5px solid var(--success-border)' : '1px solid var(--border-default)',
                    padding: '20px',
                    display: 'flex',
                    flexDirection: 'column',
                    justifyContent: 'space-between',
                    boxShadow: 'var(--shadow-xs)'
                  }}
                  className="hover-elevate"
                >
                  <div>
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', gap: '10px', marginBottom: '10px' }}>
                      <h3 style={{ fontSize: '1.05rem', fontWeight: 800, color: 'var(--text-primary)', margin: 0 }}>
                        {drill.friendlyTitle}
                      </h3>
                      <Badge variant={color} size="sm">{label}</Badge>
                    </div>

                    <p style={{ fontSize: '0.86rem', color: 'var(--text-secondary)', lineHeight: 1.5, marginBottom: '14px' }}>
                      {drill.description}
                    </p>

                    {/* Most recent code snippet if available */}
                    {latestMistake?.userCode && (
                      <div style={{ marginBottom: '16px' }}>
                        <div style={{ fontSize: '0.72rem', fontWeight: 700, color: 'var(--text-muted)', textTransform: 'uppercase', marginBottom: '4px' }}>
                          Recent Snippet:
                        </div>
                        <pre style={{ backgroundColor: 'var(--bg-app)', color: 'var(--text-primary)', padding: '8px 12px', borderRadius: 'var(--radius-md)', fontFamily: 'var(--font-mono)', fontSize: '0.78rem', margin: 0, overflowX: 'auto', border: '1px solid var(--border-subtle)', maxHeight: '70px' }}>
                          <code>{latestMistake.userCode}</code>
                        </pre>
                      </div>
                    )}
                  </div>

                  <div style={{ paddingTop: '10px', borderTop: '1px solid var(--border-subtle)', display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: '8px' }}>
                    <span style={{ fontSize: '0.75rem', color: 'var(--text-muted)', fontWeight: 600 }}>
                      {evidenceCount > 0 ? `${evidenceCount} repair${evidenceCount === 1 ? '' : 's'} verified` : '4-Step Concept Drill'}
                    </span>
                    <Button
                      variant={unresolvedCount > 0 ? 'primary' : 'secondary'}
                      size="sm"
                      onClick={() => startDrill(drill, latestMistake)}
                      icon={<Icon name="tool" size={14} />}
                    >
                      {unresolvedCount > 0 ? 'Repair Concept (4 steps)' : 'Practice Concept'}
                    </Button>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      ))}
    </div>
  );
};
