import React, { useState, useEffect, useRef } from 'react';
import Editor from '@monaco-editor/react';
import { fireCelebrationConfetti } from '../utils/confetti';
import { useApp } from '../context/AppContext';
import { Lesson, LessonBlock, Challenge, TestResult } from '../types';
import { courseService } from '../services/courseService';
import { codeExecutionService } from '../services/codeExecutionService';
import { sound } from '../utils/audio';
import { Icon } from '../components/ui/Icon';
import { Button, ProgressBar, Badge, Modal, SortableCodeList, ModelViewerFrame, Counter } from '../components/common';
import { formatMisconceptionTag } from '../utils/formatters';

interface MultiStepLessonViewProps {
  lessonId: string;
}

type SessionPhase = 'initial' | 'review_intro' | 'review' | 'completed';
type ExerciseState = 'unanswered' | 'answering' | 'validating' | 'correct' | 'incorrect' | 'completed';

interface WrongQuestionRecord {
  block: LessonBlock;
  userAnswer?: string;
  concept?: string;
  isReviewCorrect?: boolean;
}

interface SavedBlockStepState {
  exerciseState: ExerciseState;
  selectedOptionId: string | null;
  blankAnswer: string;
  orderedItems: string[];
  matchedPairs: Record<string, string>;
  code: string;
  traceInputs: Record<number, string>;
  traceFeedback: { checked: boolean; allPassed: boolean; failedIndex?: number; message?: string } | null;
  debugAttempts: number;
  testResults: TestResult[];
  executionOutput: string;
  feedbackMsg: { title: string; msg: string; detail?: string };
  showRepairFlow: boolean;
  repairSelectedOptId: string | null;
  repairAnswerChecked: boolean;
  repairIsCorrect: boolean;
}

const stripOptionPrefix = (text: string): string =>
  text.replace(/^[A-D][\.\)\:]\s+/, '');

const normalizeCodeToken = (value: string): string =>
  value
    .trim()
    .replace(/\s*([()\[\]{},:=<>!+\-*/]+)\s*/g, '$1')
    .replace(/\s+/g, ' ');

export const MultiStepLessonView: React.FC<MultiStepLessonViewProps> = ({ lessonId }) => {
  const { course, userProgress, reducedMotion, navigateTo, exitLesson, recordLessonProgress, completeLesson, recordMistake, theme } = useApp();

  // Resolve against the owning course so direct links across tracks always work
  const targetCourse = courseService.findCourseForLesson(lessonId) || course;
  const targetCourseId = targetCourse.id || 'python';
  const editorLanguage =
    targetCourseId === 'javascript-web'
      ? 'javascript'
      : targetCourseId === 'typescript'
      ? 'typescript'
      : targetCourseId === 'java'
      ? 'java'
      : targetCourseId === 'cpp'
      ? 'cpp'
      : 'python';

  // Find target lesson metadata in targetCourse units
  let lessonMeta: Lesson | null = null;
  let unitTitle = '';
  for (const unit of targetCourse.units) {
    for (const skill of unit.skills) {
      const l = skill.lessons.find(item => item.id === lessonId);
      if (l) {
        lessonMeta = l;
        unitTitle = unit.title;
        break;
      }
    }
  }

  // Load selected blocks asynchronously or from pre-indexed store
  const [blocks, setBlocks] = useState<LessonBlock[]>([]);
  const [loadStatus, setLoadStatus] = useState<'loading' | 'ok' | 'not_found' | 'error'>('loading');
  const [loadErrorReason, setLoadErrorReason] = useState<string>('');
  const [loadingSlow, setLoadingSlow] = useState<boolean>(false);
  const [reloadCounter, setReloadCounter] = useState<number>(0);

  // Lesson Progression Flow State
  const [sessionPhase, setSessionPhase] = useState<SessionPhase>('initial');
  const [currentBlockIndex, setCurrentBlockIndex] = useState<number>(0);
  const [wrongQuestions, setWrongQuestions] = useState<WrongQuestionRecord[]>([]);
  const [reviewIndex, setReviewIndex] = useState<number>(0);
  const [firstAttemptCorrectCount, setFirstAttemptCorrectCount] = useState<number>(0);
  const [reviewCorrectCount, setReviewCorrectCount] = useState<number>(0);
  const [isCompletionRecorded, setIsCompletionRecorded] = useState<boolean>(false);

  useEffect(() => {
    let isMounted = true;
    setLoadStatus('loading');
    setLoadingSlow(false);
    setShowExitModal(false);

    const slowTimer = setTimeout(() => {
      if (isMounted) setLoadingSlow(true);
    }, 10000);

    if (typeof window !== 'undefined' && (window as any).__SIMULATE_LOAD_ERROR) {
      clearTimeout(slowTimer);
      setBlocks([]);
      setLoadStatus('error');
      setLoadErrorReason('Failed to load lesson blocks: Simulated network connection error.');
      return;
    }

    if (typeof window !== 'undefined' && (window as any).__SIMULATE_UNSUPPORTED_TYPE && lessonMeta) {
      clearTimeout(slowTimer);
      setBlocks([{
        id: 'unsupported_test',
        type: 'quantum_code_circuit' as any,
        title: 'Quantum Circuit Simulator',
        explanation: 'Interactive qubit entanglement challenge'
      }]);
      setCurrentBlockIndex(0);
      setWrongQuestions([]);
      setReviewIndex(0);
      setFirstAttemptCorrectCount(0);
      setReviewCorrectCount(0);
      setIsCompletionRecorded(false);
      setSessionPhase('initial');
      setLoadStatus('ok');
      return;
    }

    courseService.resolveLessonBlocks(targetCourseId, lessonId).then((result) => {
      if (!isMounted) return;
      clearTimeout(slowTimer);

      if (result.status === 'ok' && result.blocks.length > 0 && lessonMeta) {
        const isAlreadyCompleted = userProgress.completedLessonIds.includes(lessonId);
        const saved = !isAlreadyCompleted ? userProgress.lessonProgress?.[lessonId] : undefined;
        const resumeIdx = saved && typeof saved.currentBlockIndex === 'number'
          ? Math.min(result.blocks.length - 1, Math.max(0, saved.currentBlockIndex))
          : 0;
        savedStepStatesRef.current = {};
        gradedBlockIdsRef.current = new Set();
        setBlocks(result.blocks);
        setCurrentBlockIndex(resumeIdx);
        setWrongQuestions([]);
        setReviewIndex(0);
        setFirstAttemptCorrectCount(0);
        setReviewCorrectCount(0);
        setIsCompletionRecorded(false);
        setSessionPhase('initial');
        setLoadStatus('ok');
      } else if (result.status === 'not_found' || result.blocks.length === 0 || !lessonMeta) {
        setBlocks([]);
        setLoadStatus('not_found');
        setLoadErrorReason(result.reason || `Lesson "${lessonId}" could not be found.`);
      } else {
        setBlocks([]);
        setLoadStatus('error');
        setLoadErrorReason(result.reason || `Failed to load lesson "${lessonId}".`);
      }
    }).catch((err) => {
      if (!isMounted) return;
      clearTimeout(slowTimer);
      console.error('Failed to load blocks for lesson', lessonId, err);
      setBlocks([]);
      setLoadStatus('error');
      setLoadErrorReason(err?.message || 'Unexpected network or runtime error.');
    });

    return () => {
      isMounted = false;
      clearTimeout(slowTimer);
    };
  }, [lessonId, targetCourseId, reloadCounter]);

  useEffect(() => {
    if (loadStatus === 'ok' && sessionPhase === 'initial' && blocks.length > 0 && !isCompletionRecorded) {
      recordLessonProgress(lessonId, currentBlockIndex, blocks.length);
    }
  }, [loadStatus, sessionPhase, blocks.length, currentBlockIndex, lessonId, isCompletionRecorded]);

  // Current active block depending on session phase
  const currentBlock: LessonBlock = sessionPhase === 'review'
    ? (wrongQuestions[reviewIndex]?.block || { id: 'default', type: 'explanation', title: 'Review Exercise' })
    : (blocks[currentBlockIndex] || { id: 'default', type: 'explanation', title: 'Loading exercise...' });

  // Interaction State
  const [exerciseState, setExerciseState] = useState<ExerciseState>('unanswered');
  const [selectedOptionId, setSelectedOptionId] = useState<string | null>(null);
  const [blankAnswer, setBlankAnswer] = useState<string>('');
  const [orderedItems, setOrderedItems] = useState<string[]>([]);
  const [matchedPairs, setMatchedPairs] = useState<Record<string, string>>({});
  const [code, setCode] = useState<string>('');
  const [showHint, setShowHint] = useState<boolean>(false);
  const [currentHintLevel, setCurrentHintLevel] = useState<number>(0);
  const [hintsUsedCount, setHintsUsedCount] = useState<number>(0);
  const [feedbackMsg, setFeedbackMsg] = useState<{ title: string; msg: string; detail?: string }>({ title: '', msg: '' });
  const [executionOutput, setExecutionOutput] = useState<string>('');

  // Enhanced Question Type States: Tracing, Debugging attempts, Test Results, and Repair Flow
  const [traceInputs, setTraceInputs] = useState<Record<number, string>>({});
  const [traceFeedback, setTraceFeedback] = useState<{ checked: boolean; allPassed: boolean; failedIndex?: number; message?: string } | null>(null);
  const [debugAttempts, setDebugAttempts] = useState<number>(0);
  const [testResults, setTestResults] = useState<TestResult[]>([]);
  const [showRepairFlow, setShowRepairFlow] = useState<boolean>(false);
  const [repairSelectedOptId, setRepairSelectedOptId] = useState<string | null>(null);
  const [repairAnswerChecked, setRepairAnswerChecked] = useState<boolean>(false);
  const [repairIsCorrect, setRepairIsCorrect] = useState<boolean>(false);

  // Phase 2 Interactive Upgrades: Exit Modal, Keyboard Nav, XP Animation & Diagnostics
  const [showExitModal, setShowExitModal] = useState<boolean>(false);
  const [lessonStartTime] = useState<number>(() => Date.now());
  const [elapsedSeconds, setElapsedSeconds] = useState<number>(0);
  const [displayedXp, setDisplayedXp] = useState<number>(0);
  const [isEngineWarming, setIsEngineWarming] = useState<boolean>(false);
  const [expandedTests, setExpandedTests] = useState<Record<number, boolean>>({});
  const [monacoLoaded, setMonacoLoaded] = useState<boolean>(false);
  const [monacoTimedOut, setMonacoTimedOut] = useState<boolean>(false);
  const [showCoachMarks, setShowCoachMarks] = useState<boolean>(false);
  const [wasAlreadyCompletedOnStart] = useState<boolean>(() => userProgress.completedLessonIds.includes(lessonId));
  const savedStepStatesRef = useRef<Record<string, SavedBlockStepState>>({});
  const gradedBlockIdsRef = useRef<Set<string>>(new Set());

  // Reset overlay & modal states on lessonId change
  useEffect(() => {
    setShowExitModal(false);
    setShowCoachMarks(false);
  }, [lessonId]);

  // Monaco 8s timeout watchdog for coding questions
  useEffect(() => {
    setMonacoTimedOut(false);
    setMonacoLoaded(false);
    const isCoding = currentBlock.type === 'write_code' || currentBlock.type === 'fix_code' || currentBlock.type === 'mini_challenge' || currentBlock.type === 'refactoring_challenge';
    if (!isCoding) return;

    const timer = setTimeout(() => {
      setMonacoTimedOut(true);
    }, 8000);
    return () => clearTimeout(timer);
  }, [currentBlockIndex, sessionPhase, currentBlock.type]);

  // Calculate elapsed time upon completion
  useEffect(() => {
    if (sessionPhase === 'completed') {
      const elapsed = Math.max(1, Math.floor((Date.now() - lessonStartTime) / 1000));
      setElapsedSeconds(elapsed);
    }
  }, [sessionPhase, lessonStartTime]);

  // Animated count-up for XP upon completion
  useEffect(() => {
    if (sessionPhase === 'completed' && lessonMeta) {
      const target = wasAlreadyCompletedOnStart ? 0 : lessonMeta.xpReward;
      const isMotionReduced = reducedMotion || (typeof window !== 'undefined' && window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches);
      if (isMotionReduced) {
        setDisplayedXp(target);
        return;
      }
      let start = 0;
      const duration = 1000;
      const interval = 25;
      const step = Math.max(1, Math.ceil(Math.max(1, target) / (duration / interval)));
      const timer = setInterval(() => {
        start += step;
        if (start >= target) {
          setDisplayedXp(target);
          clearInterval(timer);
        } else {
          setDisplayedXp(start);
        }
      }, interval);
      return () => clearInterval(timer);
    }
  }, [sessionPhase, lessonMeta, reducedMotion, wasAlreadyCompletedOnStart]);

  // Restore or initialize state when navigating to a block or changing phase
  useEffect(() => {
    const cacheKey = `${lessonId}:${sessionPhase}:${currentBlock.id}`;
    const saved = sessionPhase === 'initial' ? savedStepStatesRef.current[cacheKey] : undefined;

    if (saved) {
      setExerciseState(saved.exerciseState);
      setSelectedOptionId(saved.selectedOptionId);
      setBlankAnswer(saved.blankAnswer);
      setOrderedItems(saved.orderedItems);
      setMatchedPairs(saved.matchedPairs);
      setCode(saved.code);
      setTraceInputs(saved.traceInputs);
      setTraceFeedback(saved.traceFeedback);
      setDebugAttempts(saved.debugAttempts);
      setTestResults(saved.testResults);
      setExecutionOutput(saved.executionOutput);
      setFeedbackMsg(saved.feedbackMsg);
      setShowRepairFlow(saved.showRepairFlow);
      setRepairSelectedOptId(saved.repairSelectedOptId);
      setRepairAnswerChecked(saved.repairAnswerChecked);
      setRepairIsCorrect(saved.repairIsCorrect);
      setShowHint(false);
      setCurrentHintLevel(0);
      return;
    }

    setExerciseState('unanswered');
    setSelectedOptionId(null);
    setBlankAnswer('');
    setShowHint(false);
    setCurrentHintLevel(0);
    setExecutionOutput('');
    setFeedbackMsg({ title: '', msg: '' });

    // Reset extended interactive states
    setTraceInputs({});
    setTraceFeedback(null);
    setDebugAttempts(0);
    setTestResults([]);
    setShowRepairFlow(false);
    setRepairSelectedOptId(null);
    setRepairAnswerChecked(false);
    setRepairIsCorrect(false);

    // Initialize code editor
    setCode(currentBlock.starterCode || '');

    // Initialize code ordering (ensure initial view is not already solved when >1 items)
    if (currentBlock.orderingOptions && currentBlock.orderingOptions.length > 0) {
      const opts = [...currentBlock.orderingOptions];
      if (opts.length > 1) {
        const last = opts.pop()!;
        opts.unshift(last);
      }
      setOrderedItems(opts);
    } else {
      setOrderedItems([]);
    }

    // Initialize matching
    setMatchedPairs({});

    // If explanation / micro_lesson, mark ready to continue
    if (currentBlock.type === 'explanation' || currentBlock.type === 'code_example') {
      setExerciseState('completed');
    }
  }, [currentBlockIndex, reviewIndex, sessionPhase, currentBlock.id, lessonId]);

  // Handler: Option Selection
  const handleOptionSelect = (optionId: string) => {
    if (exerciseState === 'correct' || exerciseState === 'incorrect') return;
    sound.playClick();
    setSelectedOptionId(optionId);
    setExerciseState('answering');
  };

  // Keyboard-first listener: Enter=Check/Continue, 1-4=Select Option, Esc=Exit
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (showExitModal) return;

      const target = e.target as HTMLElement | null;
      const isInput = target && (
        target.tagName === 'INPUT' ||
        target.tagName === 'TEXTAREA' ||
        target.isContentEditable ||
        Boolean(target.closest('.monaco-editor'))
      );

      if (e.key === 'Escape') {
        e.preventDefault();
        setShowExitModal(true);
        return;
      }

      if (isInput) return;

      // 1-4 option selection for multiple choice
      if (['1', '2', '3', '4'].includes(e.key) && currentBlock.options && currentBlock.options.length > 0) {
        const optIdx = parseInt(e.key, 10) - 1;
        if (optIdx >= 0 && optIdx < currentBlock.options.length) {
          e.preventDefault();
          handleOptionSelect(currentBlock.options[optIdx].id);
          return;
        }
      }

      // Enter for Check / Continue
      if (e.key === 'Enter') {
        e.preventDefault();
        if (exerciseState === 'correct' || exerciseState === 'incorrect' || exerciseState === 'completed') {
          handleNextStep();
        } else if (exerciseState === 'answering' || currentBlock.type === 'fill_in_the_blank' || currentBlock.type === 'code_ordering' || currentBlock.type === 'match_code_to_concept' || currentBlock.type === 'trace_code') {
          if (currentBlock.type === 'fill_in_the_blank') checkBlankAnswer();
          else if (currentBlock.type === 'code_ordering') checkOrderingAnswer();
          else if (currentBlock.type === 'match_code_to_concept') checkMatchAnswer();
          else if (currentBlock.type === 'trace_code') checkTraceAnswer();
          else if (selectedOptionId) checkOptionAnswer();
        } else if (['write_code', 'fix_code', 'mini_challenge', 'refactoring_challenge'].includes(currentBlock.type)) {
          handleRunCode();
        }
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  });

  // Helper: Retrieve formatted correct answer display text
  const getCorrectAnswerDisplay = (block: LessonBlock): string => {
    if (block.options && block.options.length > 0) {
      const correctOpt = block.options.find(o => o.isCorrect);
      if (correctOpt) return stripOptionPrefix(correctOpt.text);
    }
    if (block.acceptedAnswers && block.acceptedAnswers.length > 0) {
      return block.acceptedAnswers.join('  OR  ');
    }
    if (block.correctAnswer) {
      if (Array.isArray(block.correctAnswer)) {
        return block.correctAnswer.map((s, i) => `${i + 1}. ${s}`).join('\n');
      }
      if (typeof block.correctAnswer === 'object') {
        return Object.entries(block.correctAnswer).map(([k, v]) => `• ${k}  ➔  ${v}`).join('\n');
      }
      return String(block.correctAnswer);
    }
    if (block.solutionCode) {
      return block.solutionCode;
    }
    return 'See explanation below';
  };

  const saveCurrentBlockState = () => {
    const cacheKey = `${lessonId}:${sessionPhase}:${currentBlock.id}`;
    savedStepStatesRef.current[cacheKey] = {
      exerciseState,
      selectedOptionId,
      blankAnswer,
      orderedItems,
      matchedPairs,
      code,
      traceInputs,
      traceFeedback,
      debugAttempts,
      testResults,
      executionOutput,
      feedbackMsg,
      showRepairFlow,
      repairSelectedOptId,
      repairAnswerChecked,
      repairIsCorrect
    };
  };

  const markFirstAttemptResult = (isCorrectFirstTry: boolean, userAnswerSummary: string, mistakeType: string, mistakeExplanation: string) => {
    if (sessionPhase === 'initial') {
      if (gradedBlockIdsRef.current.has(currentBlock.id)) return;
      gradedBlockIdsRef.current.add(currentBlock.id);
      if (isCorrectFirstTry) {
        setFirstAttemptCorrectCount(prev => prev + 1);
      } else {
        setWrongQuestions(prev =>
          prev.some(q => q.block.id === currentBlock.id)
            ? prev
            : [...prev, { block: currentBlock, userAnswer: userAnswerSummary, concept: currentBlock.concept }]
        );
        if (lessonMeta) {
          recordMistake({
            skillId: lessonMeta.skillId,
            lessonId: lessonMeta.id,
            mistakeType,
            explanation: mistakeExplanation,
            userCode: userAnswerSummary
          });
        }
      }
    } else if (sessionPhase === 'review' && isCorrectFirstTry) {
      setReviewCorrectCount(prev => prev + 1);
      setWrongQuestions(prev => prev.map((q, idx) => idx === reviewIndex ? { ...q, isReviewCorrect: true } : q));
    }
  };

  // Handler: Check Multiple Choice / Prediction / Scenario Answer
  const checkOptionAnswer = () => {
    if (!selectedOptionId || !currentBlock.options) return;
    const chosen = currentBlock.options.find(o => o.id === selectedOptionId);

    if (chosen?.isCorrect) {
      sound.playSuccess();
      setExerciseState('correct');
      setFeedbackMsg({
        title: sessionPhase === 'review' ? 'Great recovery! Concept reinforced.' : 'Spot on!',
        msg: chosen.explanation || currentBlock.explanation || 'That is the correct answer.'
      });
      markFirstAttemptResult(true, chosen.text, '', '');
    } else {
      sound.playError();
      setExerciseState('incorrect');
      const tag = currentBlock.misconceptionTag || 'MISCONCEPTION_DETECTED';
      const detailMsg = currentBlock.mentalModel
        ? `Mental Model: ${currentBlock.mentalModel}`
        : (currentBlock.commonMistake ? `Common Misconception: ${currentBlock.commonMistake}` : undefined);

      setFeedbackMsg({
        title: sessionPhase === 'review' ? 'Review feedback:' : 'Misconception Identified',
        msg: chosen?.explanation || currentBlock.commonMistake || 'Review the explanation below.',
        detail: detailMsg
      });

      if (currentBlock.repairQuestion) {
        setShowRepairFlow(true);
      }

      markFirstAttemptResult(false, chosen?.text || selectedOptionId, tag, chosen?.explanation || 'Incorrect option selected');
    }
  };

  // Handler: Verify repair question attempt
  const handleVerifyRepair = () => {
    if (!repairSelectedOptId || !currentBlock.repairQuestion) return;
    const chosen = currentBlock.repairQuestion.options.find((o: any) => o.id === repairSelectedOptId);
    setRepairAnswerChecked(true);

    if (chosen?.isCorrect) {
      sound.playSuccess();
      setRepairIsCorrect(true);
    } else {
      sound.playError();
      setRepairIsCorrect(false);
    }
  };

  // Handler: Check Fill In The Blank
  const checkBlankAnswer = () => {
    const trimmed = blankAnswer.trim();
    if (!trimmed) return;

    const accepted = currentBlock.acceptedAnswers || (currentBlock.correctAnswer ? [String(currentBlock.correctAnswer)] : []);
    const stripQuotes = (s: string) => {
      const t = s.trim();
      if ((t.startsWith('"') && t.endsWith('"')) || (t.startsWith("'") && t.endsWith("'"))) {
        return t.slice(1, -1);
      }
      return t;
    };

    const userNorm = normalizeCodeToken(stripQuotes(trimmed));

    const isMatch = accepted.some(ans => {
      const rawAns = String(ans).trim();
      const unquotedAns = stripQuotes(rawAns);
      // Enforce case sensitivity for Python capitalized literals True/False/None
      const requiresExactCase = ['True', 'False', 'None'].includes(unquotedAns);
      const ansNorm = normalizeCodeToken(unquotedAns);
      if (requiresExactCase) {
        return userNorm === ansNorm;
      }
      return userNorm.toLowerCase() === ansNorm.toLowerCase();
    });

    if (isMatch) {
      sound.playSuccess();
      setExerciseState('correct');
      setFeedbackMsg({
        title: sessionPhase === 'review' ? 'Great recovery! Syntax confirmed.' : 'Perfect!',
        msg: currentBlock.explanation || `Correct syntax: "${trimmed}" fits the statement properly.`
      });
      markFirstAttemptResult(true, trimmed, '', '');
    } else {
      sound.playError();
      setExerciseState('incorrect');
      setFeedbackMsg({
        title: 'Incorrect syntax',
        msg: currentBlock.explanation || currentBlock.commonMistake || `"${trimmed}" is not the expected token.`
      });
      markFirstAttemptResult(false, trimmed, 'syntax_blank_error', `Entered "${trimmed}" instead of expected answer.`);
    }
  };

  // Handler: Code Ordering Step Movement
  const moveOrderItem = (index: number, direction: 'up' | 'down') => {
    if (exerciseState === 'correct' || exerciseState === 'incorrect') return;
    sound.playClick();
    const newItems = [...orderedItems];
    const targetIndex = direction === 'up' ? index - 1 : index + 1;
    if (targetIndex < 0 || targetIndex >= newItems.length) return;
    const temp = newItems[index];
    newItems[index] = newItems[targetIndex];
    newItems[targetIndex] = temp;
    setOrderedItems(newItems);
  };

  const checkOrderingAnswer = () => {
    const correct = (currentBlock.correctAnswer as string[]) || currentBlock.orderingOptions || [];
    const isMatch = orderedItems.length === correct.length && orderedItems.every((item, idx) => item.trim() === correct[idx]?.trim());

    if (isMatch) {
      sound.playSuccess();
      setExerciseState('correct');
      setFeedbackMsg({
        title: sessionPhase === 'review' ? 'Sequence reinforced!' : 'Algorithm correctly ordered!',
        msg: currentBlock.explanation || 'Every instruction executes in the correct logical sequence.'
      });
      markFirstAttemptResult(true, orderedItems.join(' -> '), '', '');
    } else {
      sound.playError();
      setExerciseState('incorrect');
      setFeedbackMsg({
        title: 'Sequence error',
        msg: currentBlock.explanation || 'One or more instructions were out of order. See correct sequence below.'
      });
      markFirstAttemptResult(false, orderedItems.join(' -> '), 'algorithm_sequence_error', 'Code sequence was arranged incorrectly.');
    }
  };

  // Handler: Match Code to Concept
  const handleMatchSelect = (key: string, value: string) => {
    if (exerciseState === 'correct' || exerciseState === 'incorrect') return;
    sound.playClick();
    setMatchedPairs(prev => ({ ...prev, [key]: value }));
  };

  const checkMatchAnswer = () => {
    const targetObj = (currentBlock.correctAnswer || currentBlock.rawOptions) as Record<string, string>;
    if (!targetObj) return;

    const keys = Object.keys(targetObj);
    const allPaired = keys.every(k => matchedPairs[k]);
    if (!allPaired) return;

    const isMatch = keys.every(k => matchedPairs[k] === targetObj[k]);

    if (isMatch) {
      sound.playSuccess();
      setExerciseState('correct');
      setFeedbackMsg({
        title: sessionPhase === 'review' ? 'Matching reinforced!' : 'All concepts matched!',
        msg: currentBlock.explanation || 'You accurately paired each concept with its definition.'
      });
      markFirstAttemptResult(true, JSON.stringify(matchedPairs), '', '');
    } else {
      sound.playError();
      setExerciseState('incorrect');
      setFeedbackMsg({
        title: 'Some matches are incorrect',
        msg: currentBlock.explanation || 'Review the correct mappings displayed below.'
      });
      markFirstAttemptResult(false, JSON.stringify(matchedPairs), 'concept_matching_error', 'Concept pairing mismatch');
    }
  };

  // Handler: Trace Code Inputs and Verification
  const handleTraceInputChange = (stepIdx: number, val: string) => {
    if (exerciseState === 'correct' || exerciseState === 'incorrect') return;
    setTraceInputs(prev => ({ ...prev, [stepIdx]: val }));
  };

  const checkTraceAnswer = () => {
    const steps = currentBlock.traceSteps || [];
    if (steps.length === 0) return;

    let firstFailIndex = -1;
    let allPassed = true;

    for (let i = 0; i < steps.length; i++) {
      const step = steps[i];
      const userVal = (traceInputs[i] || '').trim();
      const expected = String(step.expectedValue).trim();
      if (userVal !== expected) {
        allPassed = false;
        if (firstFailIndex === -1) firstFailIndex = i;
      }
    }

    if (allPassed) {
      sound.playSuccess();
      setExerciseState('correct');
      setTraceFeedback({ checked: true, allPassed: true });
      setFeedbackMsg({
        title: sessionPhase === 'review' ? 'Variable trace mastered!' : 'Flawless Execution Trace!',
        msg: currentBlock.explanation || 'You accurately tracked the internal state of all variables across each line.'
      });
      markFirstAttemptResult(true, JSON.stringify(traceInputs), '', '');
    } else {
      sound.playError();
      setExerciseState('incorrect');
      const failedStep = steps[firstFailIndex];
      const failMsg = failedStep?.explanation || `On line ${failedStep?.lineNumber || firstFailIndex + 1}, ${failedStep?.variable} was expected to be "${failedStep?.expectedValue}", but got "${traceInputs[firstFailIndex] || ''}".`;
      setTraceFeedback({ checked: true, allPassed: false, failedIndex: firstFailIndex, message: failMsg });
      setFeedbackMsg({
        title: 'Trace State Mismatch',
        msg: failMsg,
        detail: currentBlock.explanation
      });
      markFirstAttemptResult(false, JSON.stringify(traceInputs), currentBlock.misconceptionTag || 'VARIABLE_VALUE_CONFUSION', failMsg);
    }
  };

  // Handler: Run Code (write_the_code, fix_the_code, mini_challenge, refactoring_challenge)
  const handleRunCode = async () => {
    if (!lessonMeta) return;
    setExerciseState('validating');
    sound.playClick();

    const challengePayload: Challenge = {
      id: currentBlock.id,
      lessonId: lessonMeta.id,
      title: currentBlock.title || 'Code Exercise',
      starterCode: currentBlock.starterCode || '',
      solutionCode: currentBlock.solutionCode || '',
      hint: currentBlock.hint || '',
      type: 'code',
      tests: (currentBlock.tests || []).map(t => ({
        id: t.id,
        description: t.description,
        expectedOutput: t.expectedOutput,
        input: t.input,
        assertionPython: (t as any).assertionPython
      }))
    };

    const warmTimer = setTimeout(() => {
      setIsEngineWarming(true);
    }, 450);

    const res = await codeExecutionService.execute(code, challengePayload);
    clearTimeout(warmTimer);
    setIsEngineWarming(false);
    setExecutionOutput(res.stdout || (res.error ? `Error: ${res.error}` : ''));
    setTestResults(res.testResults || []);

    if (res.success) {
      sound.playSuccess();
      setExerciseState('correct');
      setFeedbackMsg({
        title: sessionPhase === 'review' ? 'Code challenge mastered!' : 'Execution Successful!',
        msg: currentBlock.explanation || 'All tests passed and code executed cleanly.'
      });
      markFirstAttemptResult(debugAttempts === 0, code, '', '');
    } else {
      sound.playError();
      const newAttempts = debugAttempts + 1;
      setDebugAttempts(newAttempts);

      const isCodingRetryable = ['fix_code', 'write_code', 'mini_challenge', 'refactoring_challenge'].includes(currentBlock.type);
      const rawDiagnosticType = res.diagnostic?.mistakeType;
      const friendlyDiag = rawDiagnosticType ? formatMisconceptionTag(rawDiagnosticType) : 'Tests Failed';

      let title = friendlyDiag;
      let message = res.diagnostic?.message || res.error || 'Your code did not match expected requirements.';
      let detail = currentBlock.explanation || res.diagnostic?.fixSuggestion || 'Check the requirements and test results below.';

      if (isCodingRetryable) {
        if (newAttempts === 1) {
          title = `Attempt 1 of 3: ${friendlyDiag}`;
          message = res.diagnostic?.message || res.error || 'Your output did not pass the verification tests.';
          detail = res.diagnostic?.fixSuggestion || 'Inspect the test details below and try again.';
        } else if (newAttempts === 2) {
          title = 'Attempt 2 of 3: Targeted Hint';
          message = currentBlock.hint || res.diagnostic?.message || 'Review syntax, variable names, and expected output.';
          detail = res.diagnostic?.fixSuggestion || 'Keep going! Use the test output below to adjust your solution.';
        } else {
          title = 'Attempt 3: Solution Unlocked';
          message = currentBlock.explanation || 'Review the expected solution below to reinforce this pattern.';
          detail = res.diagnostic?.fixSuggestion || 'Compare your solution with the expected pattern below.';
        }
      }

      setExerciseState('incorrect');
      setFeedbackMsg({ title, msg: message, detail });

      markFirstAttemptResult(
        false,
        code,
        currentBlock.misconceptionTag || rawDiagnosticType || 'runtime_code_error',
        res.diagnostic?.message || 'Code execution did not pass verification.'
      );
    }
  };

  // Handler: Step back to previous slide while preserving answers
  const handlePrevStep = () => {
    if (sessionPhase !== 'initial' || currentBlockIndex <= 0) return;
    sound.playClick();
    saveCurrentBlockState();
    setCurrentBlockIndex(prev => Math.max(0, prev - 1));
  };

  // Handler: Advance through the lesson pipeline
  const handleNextStep = () => {
    sound.playClick();

    if (sessionPhase === 'initial') {
      saveCurrentBlockState();
      if (currentBlockIndex < blocks.length - 1) {
        setCurrentBlockIndex(prev => prev + 1);
      } else {
        if (wrongQuestions.length > 0) {
          sound.playSuccess();
          setSessionPhase('review_intro');
        } else {
          sound.playSuccess();
          if (!isCompletionRecorded && lessonMeta) {
            setIsCompletionRecorded(true);
            completeLesson(lessonMeta.id, lessonMeta.xpReward, {
              firstAttemptCorrectCount: blocks.length,
              totalQuestions: blocks.length,
              hintsUsed: hintsUsedCount,
              unresolvedMistakesCount: 0
            });
          }
          const isStreakMilestone = [3, 7, 14, 30].includes(userProgress.streak + 1);
          const isUnitCapstone = ['1.6', '2.7', '3.5', '4.4', '5.6', '6.8'].includes(lessonMeta?.id || '');
          if (!reducedMotion && (isUnitCapstone || isStreakMilestone || true)) {
            try {
              fireCelebrationConfetti({ particleCount: 120, spread: 80, origin: { y: 0.6 } });
            } catch {}
          }
          setSessionPhase('completed');
        }
      }
    } else if (sessionPhase === 'review') {
      if (reviewIndex < wrongQuestions.length - 1) {
        setReviewIndex(prev => prev + 1);
      } else {
        const unmastered = wrongQuestions.filter(q => !q.isReviewCorrect);
        if (unmastered.length > 0) {
          setWrongQuestions(unmastered);
          setReviewIndex(0);
          setExerciseState('unanswered');
          setFeedbackMsg({ title: '', msg: '' });
          return;
        }

        sound.playSuccess();
        const finalAccuracy = blocks.length > 0 ? Math.round((firstAttemptCorrectCount / blocks.length) * 100) : 100;
        if (!isCompletionRecorded && lessonMeta) {
          setIsCompletionRecorded(true);
          completeLesson(lessonMeta.id, lessonMeta.xpReward, {
            firstAttemptCorrectCount,
            totalQuestions: blocks.length,
            hintsUsed: hintsUsedCount,
            unresolvedMistakesCount: wrongQuestions.length
          });
        }
        const isStreakMilestone = [3, 7, 14, 30].includes(userProgress.streak + 1);
        const isUnitCapstone = ['1.6', '2.7', '3.5', '4.4', '5.6', '6.8'].includes(lessonMeta?.id || '');
        if (!reducedMotion && (finalAccuracy >= 80 || isUnitCapstone || isStreakMilestone)) {
          try {
            fireCelebrationConfetti({ particleCount: 120, spread: 80, origin: { y: 0.6 } });
          } catch {}
        }
        setSessionPhase('completed');
      }
    }
  };

  // Unique list of concepts to revisit
  const conceptsToRevisit = Array.from(
    new Set(
      wrongQuestions
        .map(q => q.concept || q.block.concept)
        .filter((c): c is string => Boolean(c))
    )
  );

  // Helper: Render inline Markdown (**bold**, `code`, *italic*) safely as React nodes
  const renderInlineMarkdown = (line: string): React.ReactNode[] => {
    const tokens = line.split(/(\*\*[^*]+\*\*|`[^`]+`)/g);
    return tokens.map((tok, i) => {
      if (tok.startsWith('**') && tok.endsWith('**') && tok.length > 4) {
        return <strong key={i} style={{ color: 'var(--text-primary)', fontWeight: 700 }}>{tok.slice(2, -2)}</strong>;
      }
      if (tok.startsWith('`') && tok.endsWith('`') && tok.length > 2) {
        return (
          <code
            key={i}
            style={{
              fontFamily: 'var(--font-mono)',
              fontSize: '0.88em',
              backgroundColor: 'var(--bg-surface-subtle)',
              border: '1px solid var(--border-default)',
              borderRadius: '4px',
              padding: '1px 5px',
              color: 'var(--brand-primary)'
            }}
          >
            {tok.slice(1, -1)}
          </code>
        );
      }
      return <React.Fragment key={i}>{tok}</React.Fragment>;
    });
  };

  // Helper: Format Markdown Text with Fenced Code Blocks, Headings, Lists, and Inline Styles
  const renderFormattedMarkdown = (text?: string) => {
    if (!text) return null;
    const parts = text.split(/(```[\s\S]*?```)/g);

    return (
      <div style={{ lineHeight: 1.65, fontSize: '1rem', color: 'var(--text-primary)' }}>
        {parts.map((part, idx) => {
          if (part.startsWith('```')) {
            const langMatch = part.match(/^```([a-zA-Z0-9_-]*)\n?/);
            const fenceLang = (langMatch && langMatch[1]) || editorLanguage;
            const cleanCode = part.replace(/^```[a-zA-Z0-9_-]*\n?/, '').replace(/```$/, '').replace(/\n$/, '');
            return (
              <div
                key={idx}
                style={{
                  backgroundColor: 'var(--code-surface)',
                  borderRadius: 'var(--radius-lg, 12px)',
                  padding: '14px 18px',
                  margin: '14px 0',
                  boxShadow: 'var(--shadow-sm)',
                  border: '1px solid var(--code-border)',
                  overflowX: 'auto',
                  maxWidth: '100%'
                }}
              >
                <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '6px', fontSize: '0.72rem', color: 'var(--text-muted)', fontFamily: 'var(--font-mono)' }}>
                  <span>{fenceLang}</span>
                </div>
                <pre style={{ margin: 0, color: 'var(--code-text)', fontFamily: 'var(--font-mono, monospace)', fontSize: '0.9rem', lineHeight: 1.55, whiteSpace: 'pre' }}>
                  {cleanCode}
                </pre>
              </div>
            );
          }

          const lines = part.split('\n');
          return (
            <div key={idx} style={{ display: 'flex', flexDirection: 'column', gap: '6px', marginBottom: '6px' }}>
              {lines.map((line, lIdx) => {
                const trimmedLine = line.trim();
                if (!trimmedLine) return <div key={lIdx} style={{ height: '4px' }} />;

                const headingMatch = trimmedLine.match(/^(#{1,3})\s+(.*)$/);
                if (headingMatch) {
                  const level = headingMatch[1].length;
                  return (
                    <div
                      key={lIdx}
                      style={{
                        fontFamily: 'var(--font-display)',
                        fontWeight: 700,
                        fontSize: level === 1 ? '1.18rem' : level === 2 ? '1.08rem' : '1rem',
                        color: 'var(--text-primary)',
                        marginTop: '6px'
                      }}
                    >
                      {renderInlineMarkdown(headingMatch[2])}
                    </div>
                  );
                }

                const bulletMatch = trimmedLine.match(/^[-*]\s+(.*)$/);
                if (bulletMatch) {
                  return (
                    <div key={lIdx} style={{ display: 'flex', alignItems: 'flex-start', gap: '8px', paddingLeft: '6px' }}>
                      <span style={{ color: 'var(--brand-primary)', fontWeight: 700 }}>•</span>
                      <span>{renderInlineMarkdown(bulletMatch[1])}</span>
                    </div>
                  );
                }

                return <div key={lIdx}>{renderInlineMarkdown(line)}</div>;
              })}
            </div>
          );
        })}
      </div>
    );
  };

  // 1. Loading Screen (Themed with Lesson-Shaped Skeleton & Timeout Guidance)
  if (loadStatus === 'loading') {
    return (
      <div
        className="flex-center"
        style={{
          minHeight: '100vh',
          flexDirection: 'column',
          gap: '24px',
          backgroundColor: 'var(--bg-app)',
          padding: '40px 20px',
          textAlign: 'center'
        }}
      >
        <div
          style={{
            width: '60px',
            height: '60px',
            borderRadius: '50%',
            border: '4px solid var(--border-default)',
            borderTopColor: 'var(--brand-primary)',
            animation: 'spin 0.9s cubic-bezier(0.5, 0, 0.5, 1) infinite',
            boxShadow: 'var(--shadow-md)'
          }}
        />
        <div>
          <h2 style={{ fontFamily: 'var(--font-display)', fontSize: '1.45rem', fontWeight: 800, color: 'var(--text-primary)', marginBottom: '8px' }}>
            Getting your lesson ready...
          </h2>
          <p style={{ color: 'var(--text-secondary)', fontSize: '0.92rem', fontWeight: 600, maxWidth: '420px', lineHeight: 1.5 }}>
            Synthesizing interactive challenge sequence for {lessonMeta?.title ? `"${lessonMeta.title}"` : `Lesson ${lessonId}`}
          </p>
        </div>

        {/* 10s Slow Loading Hint & Retry */}
        {loadingSlow && (
          <div
            className="animate-pop-in"
            style={{
              marginTop: '12px',
              padding: '16px 20px',
              borderRadius: 'var(--radius-lg)',
              backgroundColor: 'var(--bg-surface)',
              border: '1.5px solid var(--border-default)',
              maxWidth: '440px',
              boxShadow: 'var(--shadow-sm)'
            }}
          >
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '8px', marginBottom: '8px', color: 'var(--warning-solid)', fontWeight: 700, fontSize: '0.85rem' }}>
              <Icon name="alert-triangle" size={16} />
              <span>This is taking longer than usual</span>
            </div>
            <p style={{ fontSize: '0.82rem', color: 'var(--text-secondary)', marginBottom: '14px', lineHeight: 1.4 }}>
              The runtime may be assembling curriculum resources. You can wait or retry loading now.
            </p>
            <div style={{ display: 'flex', gap: '10px', justifyContent: 'center' }}>
              <Button
                variant="primary"
                size="sm"
                onClick={() => setReloadCounter(c => c + 1)}
                icon={<Icon name="reload" size={14} />}
              >
                Retry
              </Button>
              <Button
                variant="secondary"
                size="sm"
                onClick={exitLesson}
              >
                Back to Path
              </Button>
            </div>
          </div>
        )}
      </div>
    );
  }

  // 2. Not Found Screen
  if (loadStatus === 'not_found' || !lessonMeta) {
    return (
      <div
        className="flex-center"
        style={{
          minHeight: '100vh',
          flexDirection: 'column',
          gap: '20px',
          backgroundColor: 'var(--bg-app)',
          padding: '40px 20px',
          textAlign: 'center'
        }}
      >
        <div
          style={{
            width: '76px',
            height: '76px',
            borderRadius: '50%',
            backgroundColor: 'var(--brand-light)',
            border: '2px solid var(--brand-border)',
            color: 'var(--brand-primary)',
            boxShadow: 'var(--shadow-md)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center'
          }}
        >
          <Icon name="compass" size={40} />
        </div>
        <h2 style={{ fontFamily: 'var(--font-display)', fontSize: '1.65rem', fontWeight: 800, color: 'var(--text-primary)', margin: 0 }}>
          We couldn't find this lesson
        </h2>
        <p style={{ color: 'var(--text-secondary)', maxWidth: '440px', fontSize: '0.95rem', lineHeight: 1.6, margin: 0 }}>
          We could not locate curriculum content for lesson &ldquo;{lessonId}&rdquo;. It may not exist yet or may have been relocated.
        </p>
        <Button variant="primary" size="lg" onClick={exitLesson} icon={<Icon name="arrow-left" size={18} />}>
          Back to Learning Path
        </Button>
      </div>
    );
  }

  // 3. Load Error Screen
  if (loadStatus === 'error' || blocks.length === 0) {
    return (
      <div
        className="flex-center"
        style={{
          minHeight: '100vh',
          flexDirection: 'column',
          gap: '20px',
          backgroundColor: 'var(--bg-app)',
          padding: '40px 20px',
          textAlign: 'center'
        }}
      >
        <div
          style={{
            width: '76px',
            height: '76px',
            borderRadius: '50%',
            backgroundColor: 'var(--error-bg)',
            border: '2px solid var(--error-border)',
            color: 'var(--error-solid)',
            boxShadow: 'var(--shadow-md)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center'
          }}
        >
          <Icon name="alert-circle" size={40} />
        </div>
        <h2 style={{ fontFamily: 'var(--font-display)', fontSize: '1.65rem', fontWeight: 800, color: 'var(--text-primary)', margin: 0 }}>
          Unable to Load Lesson
        </h2>
        <p style={{ color: 'var(--text-secondary)', maxWidth: '440px', fontSize: '0.95rem', lineHeight: 1.6, margin: 0 }}>
          {loadErrorReason || `An error occurred while forging exercises for lesson "${lessonId}".`}
        </p>
        <div style={{ display: 'flex', gap: '12px', justifyContent: 'center', flexWrap: 'wrap' }}>
          <Button
            variant="primary"
            size="lg"
            onClick={() => setReloadCounter(c => c + 1)}
            icon={<Icon name="reload" size={18} />}
          >
            Try Again
          </Button>
          <Button variant="secondary" size="lg" onClick={exitLesson}>
            Back to Path
          </Button>
        </div>
      </div>
    );
  }

  // 4. Review Intro Interstitial Screen (Themed)
  if (sessionPhase === 'review_intro') {
    return (
      <div className="flex-center animate-pop-in" style={{ minHeight: '100vh', flexDirection: 'column', backgroundColor: 'var(--bg-app)', padding: '32px 20px', textAlign: 'center' }}>
        <div style={{ width: '84px', height: '84px', borderRadius: '50%', backgroundColor: 'var(--warning-bg)', color: 'var(--warning-solid)', border: '2px solid var(--warning-border)', marginBottom: '20px', display: 'flex', alignItems: 'center', justifyContent: 'center' }} className="shadow-md">
          <Icon name="history" size={44} stroke={2.5} />
        </div>
        <div style={{ marginBottom: '12px' }}>
          <Badge variant="warning" size="md">Review Stage</Badge>
        </div>
        <h1 style={{ fontSize: '2.2rem', fontWeight: 800, marginBottom: '8px', color: 'var(--text-primary)', fontFamily: 'var(--font-display)' }}>
          Let's review what you missed!
        </h1>
        <p style={{ color: 'var(--text-secondary)', fontSize: '1.05rem', maxWidth: '480px', marginBottom: '28px', lineHeight: 1.5 }}>
          You completed all initial questions. Now let's reinforce the <strong>{wrongQuestions.length} concept{wrongQuestions.length > 1 ? 's' : ''}</strong> you missed to lock in understanding.
        </p>

        <div style={{ display: 'flex', gap: '12px', marginBottom: '36px', flexWrap: 'wrap', justifyContent: 'center' }}>
          <div style={{ padding: '12px 20px', backgroundColor: 'var(--bg-surface)', borderRadius: 'var(--radius-xl)', border: '1px solid var(--border-default)', fontWeight: 700, color: 'var(--text-primary)' }}>
            First Attempt Accuracy: {firstAttemptCorrectCount} / {blocks.length} ({Math.round(firstAttemptCorrectCount / blocks.length * 100)}%)
          </div>
        </div>

        <Button
          variant="primary"
          size="lg"
          onClick={() => {
            sound.playClick();
            setReviewIndex(0);
            setSessionPhase('review');
          }}
          icon={<Icon name="arrow-right" size={20} />}
          iconPosition="right"
          style={{ minWidth: '240px' }}
        >
          Start Review ({wrongQuestions.length})
        </Button>
      </div>
    );
  }

  // Completion Screen (Lesson Complete with Full Performance Breakdown)
  if (sessionPhase === 'completed' && lessonMeta) {
    const accuracy = blocks.length > 0 ? Math.round((firstAttemptCorrectCount / blocks.length) * 100) : 100;
    const isPerfect = wrongQuestions.length === 0;
    const minutes = Math.floor(elapsedSeconds / 60);
    const seconds = elapsedSeconds % 60;
    const timeDisplay = minutes > 0 ? `${minutes}m ${seconds}s` : `${seconds}s`;

    return (
      <div className="flex-center animate-pop-in" style={{ minHeight: '100vh', flexDirection: 'column', backgroundColor: 'var(--bg-app)', padding: '40px 20px', textAlign: 'center' }}>
        {/* 3D Celebration Trophy Showcase */}
        <div style={{ maxWidth: '280px', width: '100%', marginBottom: '16px' }}>
          <ModelViewerFrame
            modelUrl="/models/vyntax-trophy.glb"
            modelAlt="3D Vyntax Mastery Trophy"
            technicalBadge="3D REWARD MATRIX"
            height="210px"
            autoRotateSpeed={0.8}
            className="animate-pop-in"
          />
        </div>

        <div style={{ marginBottom: '12px', display: 'flex', gap: '8px', justifyContent: 'center' }}>
          <Badge variant="brand" size="md">Lesson {lessonMeta.id} Complete</Badge>
          {isPerfect && <Badge variant="success" size="md">Flawless 100%</Badge>}
        </div>

        <h1 style={{ fontSize: '2.5rem', fontWeight: 800, marginBottom: '8px', color: 'var(--text-primary)', fontFamily: 'var(--font-display)' }}>
          {isPerfect ? 'Flawless Mastery!' : 'Lesson Complete!'}
        </h1>
        <p style={{ color: 'var(--text-secondary)', fontSize: '1.05rem', maxWidth: '480px', marginBottom: '20px', lineHeight: 1.5 }}>
          {isPerfect
            ? `Spectacular! You answered all ${blocks.length} questions correctly on your first attempt.`
            : `Great perseverance! You mastered all ${blocks.length} interactions and reinforced your understanding.`}
        </p>

        {/* Streak & Unit Progress Line */}
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '10px', flexWrap: 'wrap', marginBottom: '24px' }}>
          <div style={{ display: 'inline-flex', alignItems: 'center', gap: '8px', padding: '6px 16px', borderRadius: 'var(--radius-full)', backgroundColor: 'var(--bg-surface)', border: '1px solid var(--border-default)' }}>
            <Icon name="flame" size={18} color="var(--warning-text)" />
            <span style={{ fontSize: '0.88rem', fontWeight: 700, color: 'var(--text-primary)' }}>
              {userProgress.streak > 1 ? `${userProgress.streak}-day streak active` : '1-day streak active'}
            </span>
          </div>
          {(() => {
            const parentUnit = targetCourse.units.find((u) => u.skills.some((s) => s.lessons.some((l) => l.id === lessonMeta.id)));
            if (!parentUnit) return null;
            const unitLessonIds = parentUnit.skills.flatMap((s) => s.lessons.map((l) => l.id));
            const doneSet = new Set([...userProgress.completedLessonIds, lessonMeta.id]);
            const unitDone = unitLessonIds.filter((id) => doneSet.has(id)).length;
            return (
              <div style={{ display: 'inline-flex', alignItems: 'center', gap: '8px', padding: '6px 16px', borderRadius: 'var(--radius-full)', backgroundColor: 'var(--bg-surface)', border: '1px solid var(--border-default)' }}>
                <Icon name="book" size={16} color="var(--brand-primary)" />
                <span style={{ fontSize: '0.88rem', fontWeight: 600, color: 'var(--text-secondary)' }}>
                  {parentUnit.title}: <strong style={{ color: 'var(--brand-primary)' }}>{unitDone}/{unitLessonIds.length}</strong> lessons
                </span>
              </div>
            );
          })()}
        </div>

        {/* Performance Statistics Grid */}
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(130px, 1fr))', gap: '14px', maxWidth: '580px', width: '100%', marginBottom: '28px' }}>
          {/* XP Card */}
          <div style={{
            padding: '18px 14px',
            backgroundColor: 'var(--bg-surface)',
            borderRadius: 'var(--radius-xl)',
            border: '1.5px solid var(--warning-border)',
            boxShadow: 'var(--shadow-sm)'
          }}>
            <div style={{ fontSize: '0.72rem', fontWeight: 800, color: 'var(--warning-text)', textTransform: 'uppercase', letterSpacing: '0.05em' }}>
              XP Earned
            </div>
            <div style={{ fontSize: '1.6rem', fontWeight: 900, color: 'var(--warning-text)', marginTop: '4px', fontFamily: 'var(--font-display)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
              +<Counter value={wasAlreadyCompletedOnStart ? 0 : lessonMeta.xpReward} fontSize={26} padding={0} gap={2} textColor="var(--warning-text)" />&nbsp;XP
            </div>
            <div style={{ fontSize: '0.75rem', color: 'var(--text-secondary)', marginTop: '2px', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '4px' }}>
              <Icon name="sparkles" size={14} /> {wasAlreadyCompletedOnStart ? 'Replay (0 XP)' : 'Banked'}
            </div>
          </div>

          {/* Accuracy Card */}
          <div style={{
            padding: '18px 14px',
            backgroundColor: 'var(--bg-surface)',
            borderRadius: 'var(--radius-xl)',
            border: '1.5px solid var(--border-default)',
            boxShadow: 'var(--shadow-sm)'
          }}>
            <div style={{ fontSize: '0.72rem', fontWeight: 800, color: 'var(--text-muted)', textTransform: 'uppercase', letterSpacing: '0.05em' }}>
              Accuracy
            </div>
            <div style={{ fontSize: '1.6rem', fontWeight: 900, color: accuracy >= 80 ? 'var(--success-text)' : 'var(--warning-text)', marginTop: '4px', fontFamily: 'var(--font-display)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
              <Counter value={accuracy} fontSize={26} padding={0} gap={2} textColor={accuracy >= 80 ? 'var(--success-text)' : 'var(--warning-text)'} />%
            </div>
            <div style={{ fontSize: '0.75rem', color: 'var(--text-secondary)', marginTop: '2px' }}>
              {firstAttemptCorrectCount}/{blocks.length} First Try
            </div>
          </div>

          {/* Time Card */}
          <div style={{
            padding: '18px 14px',
            backgroundColor: 'var(--bg-surface)',
            borderRadius: 'var(--radius-xl)',
            border: '1.5px solid var(--border-default)',
            boxShadow: 'var(--shadow-sm)'
          }}>
            <div style={{ fontSize: '0.72rem', fontWeight: 800, color: 'var(--text-muted)', textTransform: 'uppercase', letterSpacing: '0.05em' }}>
              Time Taken
            </div>
            <div style={{ fontSize: '1.6rem', fontWeight: 900, color: 'var(--brand-primary)', marginTop: '4px', fontFamily: 'var(--font-display)' }}>
              {timeDisplay}
            </div>
            <div style={{ fontSize: '0.75rem', color: 'var(--text-secondary)', marginTop: '2px' }}>
              Focus Time
            </div>
          </div>

          {/* Review Card - Clickable deep link to Fix-It Lab */}
          <div
            onClick={() => {
              if (wrongQuestions.length > 0) {
                navigateTo('/app/review');
              }
            }}
            role={wrongQuestions.length > 0 ? 'button' : undefined}
            tabIndex={wrongQuestions.length > 0 ? 0 : undefined}
            onKeyDown={(e) => {
              if (wrongQuestions.length > 0 && (e.key === 'Enter' || e.key === ' ')) {
                navigateTo('/app/review');
              }
            }}
            title={wrongQuestions.length > 0 ? 'Click to open Fix-It Lab' : undefined}
            style={{
              padding: '18px 14px',
              backgroundColor: 'var(--bg-surface)',
              borderRadius: 'var(--radius-xl)',
              border: wrongQuestions.length > 0 ? '1.5px solid var(--warning-border)' : '1.5px solid var(--border-default)',
              boxShadow: 'var(--shadow-sm)',
              cursor: wrongQuestions.length > 0 ? 'pointer' : 'default',
              transition: 'transform var(--transition-fast)'
            }}
          >
            <div style={{ fontSize: '0.72rem', fontWeight: 800, color: wrongQuestions.length > 0 ? 'var(--warning-text)' : 'var(--text-muted)', textTransform: 'uppercase', letterSpacing: '0.05em' }}>
              Reviews {wrongQuestions.length > 0 && '⚡'}
            </div>
            <div style={{ fontSize: '1.6rem', fontWeight: 900, color: isPerfect ? 'var(--success-text)' : 'var(--brand-primary)', marginTop: '4px', fontFamily: 'var(--font-display)' }}>
              {wrongQuestions.length > 0 ? `${reviewCorrectCount}/${wrongQuestions.length}` : '0'}
            </div>
            <div style={{ fontSize: '0.75rem', color: wrongQuestions.length > 0 ? 'var(--brand-primary)' : 'var(--text-secondary)', marginTop: '2px', fontWeight: wrongQuestions.length > 0 ? 600 : 400 }}>
              {isPerfect ? 'Zero Mistakes' : 'Fix-It Lab →'}
            </div>
          </div>
        </div>

        {/* Concepts to Revisit Section */}
        {conceptsToRevisit.length > 0 && (
          <div style={{ maxWidth: '580px', width: '100%', marginBottom: '32px', textAlign: 'left', backgroundColor: 'var(--bg-surface)', borderRadius: 'var(--radius-lg)', padding: '16px 20px', border: '1.5px solid var(--border-default)' }}>
            <div style={{ fontSize: '0.78rem', fontWeight: 800, color: 'var(--text-secondary)', textTransform: 'uppercase', marginBottom: '8px', display: 'flex', alignItems: 'center', gap: '6px' }}>
              <Icon name="history" size={16} /> Concepts Needing Attention:
            </div>
            <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap', marginBottom: '14px' }}>
              {conceptsToRevisit.map((concept, idx) => (
                <span
                  key={idx}
                  style={{
                    backgroundColor: 'var(--brand-light)',
                    color: 'var(--brand-text)',
                    border: '1px solid var(--border-subtle)',
                    borderRadius: 'var(--radius-full)',
                    padding: '4px 12px',
                    fontSize: '0.8rem',
                    fontWeight: 700
                  }}
                >
                  {concept.replace(/_/g, ' ')}
                </span>
              ))}
            </div>
            <Button
              variant="secondary"
              size="sm"
              onClick={() => {
                const first = conceptsToRevisit[0];
                navigateTo(first ? `/app/review?drill=${encodeURIComponent(first)}` : '/app/review');
              }}
              icon={<Icon name="tool" size={15} />}
            >
              Repair in Fix-It Lab
            </Button>
          </div>
        )}

        <Button
          variant="success"
          size="lg"
          onClick={exitLesson}
          icon={<Icon name="arrow-right" size={20} />}
          iconPosition="right"
          style={{ minWidth: '260px' }}
        >
          Continue to Pathway
        </Button>
      </div>
    );
  }

  const renderMentalModelCard = (model?: string) => {
    if (!model) return null;
    const cleanModel = model.replace(/^Mental\s*Model:\s*/i, '');
    return (
      <div style={{
        backgroundColor: 'var(--brand-light)',
        border: '1px solid var(--brand-border)',
        borderRadius: 'var(--radius-lg, 12px)',
        padding: '14px 16px',
        marginBottom: '18px',
        fontSize: '0.88rem',
        color: 'var(--text-primary)',
        lineHeight: 1.55,
        display: 'flex',
        alignItems: 'flex-start',
        gap: '10px'
      }}>
        <Icon name="bulb" size={18} style={{ flexShrink: 0, marginTop: '2px', color: 'var(--brand-primary)' }} />
        <div>
          <span style={{ fontSize: '0.7rem', fontFamily: 'var(--font-mono)', fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.06em', color: 'var(--brand-primary)', display: 'block', marginBottom: '3px' }}>
            Mental Model
          </span>
          {cleanModel}
        </div>
      </div>
    );
  };

  const renderHintLadder = (block: LessonBlock) => {
    const progHints = block.progressiveHints || (block as any).progressive_hints;
    const hasProgHints = Array.isArray(progHints) && progHints.length > 0;
    const hasSingleHint = Boolean(block.hint && block.hint.trim());

    if (!hasProgHints && !hasSingleHint) return null;

    if (hasProgHints) {
      const maxLevels = progHints.length;
      const isAllRevealed = currentHintLevel >= maxLevels;

      return (
        <div style={{ marginBottom: '18px' }}>
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: currentHintLevel > 0 ? '10px' : '0' }}>
            <button
              onClick={() => {
                if (!isAllRevealed) {
                  setCurrentHintLevel(l => Math.min(maxLevels, l + 1));
                  setHintsUsedCount(c => c + 1);
                } else {
                  setCurrentHintLevel(0);
                }
              }}
              style={{
                background: 'none',
                border: 'none',
                color: 'var(--brand-primary)',
                fontWeight: 700,
                fontSize: '0.85rem',
                cursor: 'pointer',
                display: 'flex',
                alignItems: 'center',
                gap: '6px',
                padding: 0
              }}
            >
              <Icon name="sparkles" size={16} />
              {currentHintLevel === 0
                ? `Need a hint? (Level 1/${maxLevels})`
                : isAllRevealed
                  ? 'Hide hints'
                  : `Next hint (Level ${currentHintLevel + 1}/${maxLevels})`}
            </button>
          </div>

          {currentHintLevel > 0 && (
            <div className="animate-fade-in" style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
              {progHints.slice(0, currentHintLevel).map((hText: string, hIdx: number) => {
                const labels = ['Concept Recall', 'Next Step', 'Structural Clue', 'Targeted Rule'];
                const label = labels[hIdx] || `Hint ${hIdx + 1}`;
                return (
                  <div
                    key={hIdx}
                    style={{
                      backgroundColor: 'var(--brand-light)',
                      border: '1px solid var(--brand-border)',
                      borderRadius: 'var(--radius-md, 8px)',
                      padding: '10px 14px',
                      color: 'var(--text-primary)',
                      fontSize: '0.88rem',
                      display: 'flex',
                      alignItems: 'flex-start',
                      gap: '8px'
                    }}
                  >
                    <Icon name="bulb" size={16} style={{ flexShrink: 0, marginTop: '2px', color: 'var(--brand-primary)' }} />
                    <div>
                      <strong style={{ fontSize: '0.72rem', fontFamily: 'var(--font-mono)', textTransform: 'uppercase', color: 'var(--brand-primary)', display: 'block', marginBottom: '2px' }}>
                        {label}:
                      </strong>
                      {hText}
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </div>
      );
    }

    return (
      <div style={{ marginBottom: '18px' }}>
        <button
          onClick={() => {
            if (!showHint) setHintsUsedCount(c => c + 1);
            setShowHint(prev => !prev);
          }}
          style={{
            background: 'none',
            border: 'none',
            color: 'var(--brand-primary)',
            fontWeight: 700,
            fontSize: '0.85rem',
            cursor: 'pointer',
            display: 'flex',
            alignItems: 'center',
            gap: '6px',
            padding: 0,
            marginBottom: showHint ? '10px' : 0
          }}
        >
          <Icon name="sparkles" size={16} />
          {showHint ? 'Hide Hint' : 'Need a hint?'}
        </button>
        {showHint && (
          <div className="animate-fade-in" style={{ backgroundColor: 'var(--brand-light)', border: '1px solid var(--brand-border)', borderRadius: 'var(--radius-lg, 12px)', padding: '12px 16px', color: 'var(--text-primary)', fontSize: '0.9rem', display: 'flex', alignItems: 'flex-start', gap: '8px' }}>
            <Icon name="bulb" size={16} style={{ flexShrink: 0, marginTop: '2px', color: 'var(--brand-primary)' }} />
            <div><strong>Hint:</strong> {block.hint}</div>
          </div>
        )}
      </div>
    );
  };

  // Render specific interaction component based on block type
  const renderBlockContent = () => {
    switch (currentBlock.type) {
      // 1. Micro Lesson / Explanation
      case 'explanation':
      case 'code_example':
        return (
          <div className="animate-fade-in" style={{ paddingBottom: '120px' }}>
            <div style={{ backgroundColor: 'var(--bg-app)', padding: '28px', borderRadius: 'var(--radius-xl, 16px)', border: '1px solid var(--border-default)' }}>
              {renderFormattedMarkdown(currentBlock.content || currentBlock.contentMarkdown)}
              {renderMentalModelCard(currentBlock.mentalModel || (currentBlock as any).mental_model)}
            </div>
          </div>
        );

      // 2. Multiple Choice, Output Prediction, Code Prediction, Error Diagnosis, Scenario, Trace
      case 'multiple_choice':
      case 'output_prediction':
      case 'predict_output':
      case 'code_prediction':
      case 'error_diagnosis':
      case 'real_world_scenario':
      case 'trace_execution':
      case 'short_quiz':
        return (
          <div className="animate-fade-in" style={{ paddingBottom: '160px' }}>
            {/* Header info badge */}
            <div style={{ display: 'flex', gap: '8px', marginBottom: '16px', alignItems: 'center' }}>
              <Badge variant={currentBlock.type === 'error_diagnosis' ? 'error' : (currentBlock.type === 'real_world_scenario' ? 'brand' : 'neutral')} size="sm">
                {currentBlock.type.replace(/_/g, ' ').toUpperCase()}
              </Badge>
              {sessionPhase === 'review' && (
                <Badge variant="warning" size="sm">REVIEW REINFORCEMENT</Badge>
              )}
              {currentBlock.difficulty && (
                <span style={{ fontSize: '0.75rem', fontWeight: 700, color: 'var(--text-muted)' }}>
                  Level: {currentBlock.difficulty.toUpperCase()}
                </span>
              )}
            </div>

            {/* Prompt with Code Fences */}
            <div style={{ marginBottom: '20px' }}>
              {renderFormattedMarkdown(currentBlock.content || currentBlock.prompt)}
            </div>

            {renderMentalModelCard(currentBlock.mentalModel || (currentBlock as any).mental_model)}
            {renderHintLadder(currentBlock)}

            {/* Code Snippet (if provided separately) */}
            {currentBlock.codeSnippet && !((currentBlock.content || currentBlock.prompt || '').includes(currentBlock.codeSnippet)) && (
              <div style={{
                backgroundColor: 'var(--code-surface)',
                borderRadius: 'var(--radius-lg, 12px)',
                padding: '16px 20px',
                marginBottom: '20px',
                border: '1px solid var(--code-border)',
                overflowX: 'auto',
                boxShadow: 'var(--shadow-xs)'
              }}>
                <div style={{ fontSize: '0.72rem', color: 'var(--text-secondary)', marginBottom: '8px', fontFamily: 'var(--font-mono)' }}>
                  {course.id === 'javascript-web' ? 'javascript' : course.id === 'cpp' ? 'cpp' : course.id}
                </div>
                <pre style={{ margin: 0, color: 'var(--code-text)', fontFamily: 'var(--font-mono)', fontSize: '0.94rem', lineHeight: 1.5 }}>
                  {currentBlock.codeSnippet}
                </pre>
              </div>
            )}

            {/* Selectable Options */}
            <div style={{ display: 'flex', flexDirection: 'column', gap: '14px' }}>
              {(currentBlock.options || []).map((opt, idx) => {
                const isSelected = selectedOptionId === opt.id;
                const letter = String.fromCharCode(65 + idx);

                let bgCol = 'var(--bg-surface)';
                let borderCol = 'var(--border-default)';
                let bevelCol = 'var(--border-default)';
                let textCol = 'var(--text-primary)';
                let badgeBg = 'var(--bg-surface-subtle)';
                let badgeBorder = 'var(--border-default)';
                let badgeBevel = 'var(--border-default)';
                let badgeColor = 'var(--text-secondary)';

                if (exerciseState === 'correct' || exerciseState === 'incorrect') {
                  if (isSelected) {
                    if (opt.isCorrect) {
                      bgCol = 'var(--success-bg)';
                      borderCol = 'var(--success-solid)';
                      bevelCol = 'var(--success-solid)';
                      textCol = 'var(--success-text)';
                      badgeBg = 'var(--success-solid)';
                      badgeBorder = 'var(--success-solid)';
                      badgeBevel = 'var(--success-bevel)';
                      badgeColor = '#FFFFFF';
                    } else {
                      bgCol = 'var(--error-bg)';
                      borderCol = 'var(--error-solid)';
                      bevelCol = 'var(--error-solid)';
                      textCol = 'var(--error-text)';
                      badgeBg = 'var(--error-solid)';
                      badgeBorder = 'var(--error-solid)';
                      badgeBevel = 'var(--error-bevel)';
                      badgeColor = '#FFFFFF';
                    }
                  } else if (opt.isCorrect && exerciseState === 'incorrect') {
                    borderCol = 'var(--success-solid)';
                    bgCol = 'var(--success-bg)';
                    bevelCol = 'var(--success-solid)';
                    textCol = 'var(--success-text)';
                    badgeBg = 'var(--success-solid)';
                    badgeBorder = 'var(--success-solid)';
                    badgeBevel = 'var(--success-bevel)';
                    badgeColor = '#FFFFFF';
                  }
                } else if (isSelected) {
                  borderCol = 'var(--brand-primary)';
                  bgCol = 'var(--brand-light)';
                  bevelCol = 'var(--brand-hover)';
                  textCol = 'var(--brand-text)';
                  badgeBg = 'var(--brand-primary)';
                  badgeBorder = 'var(--brand-hover)';
                  badgeBevel = 'var(--brand-bevel)';
                  badgeColor = 'var(--text-on-brand)';
                }

                const cleanOptionText = stripOptionPrefix(opt.text || '');

                return (
                  <button
                    key={opt.id}
                    onClick={() => handleOptionSelect(opt.id)}
                    disabled={exerciseState === 'correct' || exerciseState === 'incorrect'}
                    style={{
                      padding: '16px 20px',
                      borderRadius: 'var(--radius-xl, 18px)',
                      border: `2px solid ${borderCol}`,
                      boxShadow: `0 4px 0 ${bevelCol}`,
                      backgroundColor: bgCol,
                      color: textCol,
                      textAlign: 'left',
                      fontWeight: 700,
                      display: 'flex',
                      alignItems: 'center',
                      gap: '16px',
                      cursor: (exerciseState === 'correct' || exerciseState === 'incorrect') ? 'default' : 'pointer',
                      transition: 'transform 120ms ease, box-shadow 120ms ease, border-color 120ms ease',
                      userSelect: 'none'
                    }}
                    className={exerciseState === 'unanswered' || exerciseState === 'answering' ? 'hover-elevate' : ''}
                  >
                    <span
                      style={{
                        width: '36px',
                        height: '36px',
                        borderRadius: '12px',
                        backgroundColor: badgeBg,
                        border: `1.5px solid ${badgeBorder}`,
                        boxShadow: `0 2px 0 ${badgeBevel}`,
                        color: badgeColor,
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        fontFamily: 'var(--font-display)',
                        fontSize: '0.9rem',
                        fontWeight: 800,
                        flexShrink: 0
                      }}
                    >
                      {letter}
                    </span>
                    <span style={{ flex: 1, fontSize: '1rem', lineHeight: 1.45, fontFamily: 'var(--font-sans)' }}>{cleanOptionText}</span>
                    {exerciseState === 'unanswered' || exerciseState === 'answering' ? (
                      <kbd
                        style={{
                          fontSize: '0.72rem',
                          padding: '3px 7px',
                          borderRadius: 'var(--radius-sm)',
                          backgroundColor: 'var(--bg-surface-subtle)',
                          border: '1px solid var(--border-default)',
                          color: 'var(--text-muted)',
                          fontFamily: 'var(--font-mono)',
                          fontWeight: 700
                        }}
                        className="desktop-only"
                      >
                        {idx + 1}
                      </kbd>
                    ) : null}
                    {(exerciseState === 'correct' || exerciseState === 'incorrect') && (
                      opt.isCorrect ? (
                        <div style={{ display: 'flex', alignItems: 'center', gap: '6px', color: 'var(--success-text)', fontSize: '0.82rem', fontFamily: 'var(--font-display)', fontWeight: 800 }}>
                          <span>CORRECT</span>
                          <Icon name="check" size={22} stroke={3} />
                        </div>
                      ) : (
                        isSelected && (
                          <div style={{ display: 'flex', alignItems: 'center', gap: '6px', color: 'var(--error-text)', fontSize: '0.82rem', fontFamily: 'var(--font-display)', fontWeight: 800 }}>
                            <span>MISSED</span>
                            <Icon name="x" size={22} stroke={3} />
                          </div>
                        )
                      )
                    )}
                  </button>
                );
              })}
            </div>

            {/* Repair Session for Predict Output, Reasoning & Misconceptions */}
            {exerciseState === 'incorrect' && currentBlock.repairQuestion && (
              <div
                className="animate-pop-in"
                style={{
                  marginTop: '24px',
                  backgroundColor: 'var(--warning-bg)',
                  border: '2px solid var(--warning-border)',
                  borderRadius: 'var(--radius-xl, 16px)',
                  padding: '20px 24px',
                  boxShadow: 'var(--shadow-sm)'
                }}
              >
                <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '12px', flexWrap: 'wrap', gap: '8px' }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                    <Icon name="tool" size={18} style={{ color: 'var(--warning-text)' }} />
                    <span style={{ fontFamily: 'var(--font-display)', fontWeight: 800, fontSize: '1rem', color: 'var(--warning-text)' }}>
                      Concept review
                    </span>
                  </div>
                  {currentBlock.misconceptionTag && (
                    <span style={{
                      backgroundColor: 'var(--bg-surface)',
                      color: 'var(--warning-text)',
                      border: '1px solid var(--warning-border)',
                      padding: '3px 10px',
                      borderRadius: '999px',
                      fontSize: '0.75rem',
                      fontWeight: 600
                    }}>
                      {formatMisconceptionTag(currentBlock.misconceptionTag)}
                    </span>
                  )}
                </div>

                {/* Mental Model */}
                {currentBlock.mentalModel && (
                  <div style={{
                    backgroundColor: 'var(--bg-surface)',
                    border: '1px solid var(--warning-border)',
                    borderRadius: 'var(--radius-lg, 12px)',
                    padding: '12px 16px',
                    marginBottom: '16px',
                    fontSize: '0.9rem',
                    color: 'var(--text-primary)',
                    lineHeight: 1.5,
                    display: 'flex',
                    alignItems: 'flex-start',
                    gap: '8px'
                  }}>
                    <Icon name="bulb" size={16} style={{ flexShrink: 0, marginTop: '2px', color: 'var(--warning-text)' }} />
                    <div><strong>Mental Model:</strong> {currentBlock.mentalModel}</div>
                  </div>
                )}

                {/* Repair Question */}
                <div style={{
                  backgroundColor: 'var(--bg-surface)',
                  border: '1.5px solid var(--warning-border)',
                  borderRadius: 'var(--radius-lg, 12px)',
                  padding: '16px 20px'
                }}>
                  <div style={{ fontSize: '0.75rem', fontWeight: 800, color: 'var(--warning-text)', textTransform: 'uppercase', marginBottom: '6px' }}>
                    Repair Question (Verify Understanding):
                  </div>
                  <p style={{ margin: '0 0 10px', fontWeight: 700, color: 'var(--text-primary)', fontSize: '0.96rem' }}>
                    {currentBlock.repairQuestion.prompt}
                  </p>

                  {currentBlock.repairQuestion.codeSnippet && (
                    <div style={{
                      backgroundColor: 'var(--code-surface)',
                      borderRadius: '8px',
                      padding: '10px 14px',
                      marginBottom: '14px',
                      fontFamily: 'var(--font-mono, monospace)',
                      color: 'var(--code-text)',
                      fontSize: '0.88rem'
                    }}>
                      <pre style={{ margin: 0 }}>{currentBlock.repairQuestion.codeSnippet}</pre>
                    </div>
                  )}

                  {/* Repair Options */}
                  <div style={{ display: 'flex', flexDirection: 'column', gap: '8px', marginBottom: '14px' }}>
                    {currentBlock.repairQuestion.options.map((rOpt: any) => {
                      const isRepairSelected = repairSelectedOptId === rOpt.id;
                      let rBg = isRepairSelected ? 'var(--brand-light)' : 'var(--bg-surface)';
                      let rBorder = isRepairSelected ? 'var(--brand-primary)' : 'var(--border-default)';

                      if (repairAnswerChecked) {
                        if (rOpt.isCorrect) {
                          rBg = 'var(--success-bg)';
                          rBorder = 'var(--success-solid)';
                        } else if (isRepairSelected) {
                          rBg = 'var(--error-bg)';
                          rBorder = 'var(--error-solid)';
                        }
                      }

                      return (
                        <button
                          key={rOpt.id}
                          onClick={() => {
                            if (!repairAnswerChecked) {
                              sound.playClick();
                              setRepairSelectedOptId(rOpt.id);
                            }
                          }}
                          disabled={repairAnswerChecked}
                          style={{
                            padding: '10px 14px',
                            borderRadius: '8px',
                            border: `1.5px solid ${rBorder}`,
                            backgroundColor: rBg,
                            textAlign: 'left',
                            fontSize: '0.9rem',
                            fontWeight: 600,
                            color: 'var(--text-primary)',
                            cursor: repairAnswerChecked ? 'default' : 'pointer'
                          }}
                        >
                          {rOpt.text}
                        </button>
                      );
                    })}
                  </div>

                  {/* Repair Verification / Status */}
                  {!repairAnswerChecked ? (
                    <Button
                      variant="secondary"
                      size="sm"
                      disabled={!repairSelectedOptId}
                      onClick={handleVerifyRepair}
                    >
                      Verify Repair Answer
                    </Button>
                  ) : (
                    <div style={{
                      padding: '10px 14px',
                      borderRadius: '8px',
                      backgroundColor: repairIsCorrect ? 'var(--success-bg)' : 'var(--error-bg)',
                      border: `1px solid ${repairIsCorrect ? 'var(--success-border)' : 'var(--error-border)'}`,
                      color: repairIsCorrect ? 'var(--success-text)' : 'var(--error-text)',
                      fontSize: '0.86rem',
                      fontWeight: 600
                    }}>
                      {repairIsCorrect
                        ? 'Repair confirmed. Misconception corrected.'
                        : 'Review the correct answer highlighted in green above before continuing.'}
                    </div>
                  )}
                </div>
              </div>
            )}
          </div>
        );

      // 3. Fill In The Blank
      case 'fill_in_the_blank':
        return (
          <div className="animate-fade-in" style={{ paddingBottom: '160px' }}>
            <div style={{ display: 'flex', gap: '8px', marginBottom: '16px' }}>
              <Badge variant="brand" size="sm">FILL IN THE BLANK</Badge>
              {sessionPhase === 'review' && <Badge variant="warning" size="sm">REVIEW REINFORCEMENT</Badge>}
            </div>

            <div style={{ marginBottom: '24px' }}>
              {renderFormattedMarkdown(currentBlock.content || currentBlock.prompt)}
            </div>

            {renderMentalModelCard(currentBlock.mentalModel || (currentBlock as any).mental_model)}
            {renderHintLadder(currentBlock)}

            <div style={{ backgroundColor: 'var(--bg-app, #F9FAFB)', padding: '24px', borderRadius: 'var(--radius-xl, 16px)', border: '1px solid var(--border-default, #E5E7EB)' }}>
              <label style={{ display: 'block', fontSize: '0.875rem', fontWeight: 700, color: 'var(--text-secondary)', marginBottom: '8px' }}>
                Your Answer (exact syntax or keyword):
              </label>
              <div style={{ display: 'flex', gap: '12px' }}>
                <input
                  type="text"
                  value={blankAnswer}
                  onChange={(e) => setBlankAnswer(e.target.value)}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter' && blankAnswer.trim() && exerciseState !== 'correct' && exerciseState !== 'incorrect') {
                      checkBlankAnswer();
                    }
                  }}
                  placeholder="e.g. print, len, while, [x * 2]..."
                  disabled={exerciseState === 'correct' || exerciseState === 'incorrect'}
                  autoFocus
                  style={{
                    flex: 1,
                    padding: '14px 18px',
                    borderRadius: 'var(--radius-lg, 12px)',
                    border: `2px solid ${exerciseState === 'incorrect' ? 'var(--error-solid)' : (exerciseState === 'correct' ? 'var(--success-solid)' : 'var(--border-default)')}`,
                    backgroundColor: exerciseState === 'incorrect' ? 'var(--error-bg)' : (exerciseState === 'correct' ? 'var(--success-bg)' : 'var(--bg-surface)'),
                    color: 'var(--text-primary)',
                    fontSize: '1.05rem',
                    fontFamily: 'var(--font-mono, monospace)',
                    outline: 'none'
                  }}
                />
              </div>

              {/* Reveal Correct Answer Immediately if Incorrect */}
              {exerciseState === 'incorrect' && (
                <div style={{ marginTop: '16px', padding: '14px', backgroundColor: 'var(--success-bg)', border: '1px solid var(--success-border)', borderRadius: 'var(--radius-lg)', color: 'var(--success-text)' }}>
                  <div style={{ fontSize: '0.75rem', fontWeight: 800, textTransform: 'uppercase', marginBottom: '4px' }}>Correct Expected Answer:</div>
                  <div style={{ fontSize: '1rem', fontWeight: 700, fontFamily: 'var(--font-mono, monospace)' }}>
                    {getCorrectAnswerDisplay(currentBlock)}
                  </div>
                </div>
              )}
            </div>
          </div>
        );

      // 4. Code Ordering
      case 'code_ordering':
        return (
          <div className="animate-fade-in" style={{ paddingBottom: '160px' }}>
            <div style={{ display: 'flex', gap: '8px', marginBottom: '16px' }}>
              <Badge variant="brand" size="sm">CODE ORDERING</Badge>
              {sessionPhase === 'review' && <Badge variant="warning" size="sm">REVIEW REINFORCEMENT</Badge>}
              <span style={{ fontSize: '0.78rem', color: 'var(--text-muted)', alignSelf: 'center' }}>
                Drag & drop blocks to arrange in execution order (touch & keyboard supported)
              </span>
            </div>

            <div style={{ marginBottom: '24px' }}>
              {renderFormattedMarkdown(currentBlock.content || currentBlock.prompt)}
            </div>

            {renderMentalModelCard(currentBlock.mentalModel || (currentBlock as any).mental_model)}
            {renderHintLadder(currentBlock)}

            <SortableCodeList
              items={orderedItems}
              onChange={setOrderedItems}
              disabled={exerciseState === 'correct' || exerciseState === 'incorrect'}
            />

            {/* Reveal Correct Order Immediately if Incorrect */}
            {exerciseState === 'incorrect' && (
              <div style={{ marginTop: '20px', padding: '16px', backgroundColor: 'var(--success-bg)', border: '1.5px solid var(--success-border)', borderRadius: 'var(--radius-lg)' }}>
                <div style={{ fontSize: '0.78rem', fontWeight: 800, color: 'var(--success-text)', textTransform: 'uppercase', marginBottom: '8px', display: 'flex', alignItems: 'center', gap: '6px' }}>
                  <Icon name="check" size={16} /> Correct Execution Sequence:
                </div>
                <div style={{ whiteSpace: 'pre-wrap', fontFamily: 'var(--font-mono, monospace)', color: 'var(--success-text)', fontSize: '0.92rem', lineHeight: 1.6 }}>
                  {getCorrectAnswerDisplay(currentBlock)}
                </div>
              </div>
            )}
          </div>
        );

      // 5. Match Code to Concept
      case 'match_code_to_concept': {
        const rawOpts = (currentBlock.rawOptions || currentBlock.correctAnswer || {}) as Record<string, string>;
        const keys = Object.keys(rawOpts);
        const rawValues = Object.values(rawOpts);
        const values = rawValues.length > 1 ? [...rawValues.slice(1), rawValues[0]] : rawValues;

        return (
          <div className="animate-fade-in" style={{ paddingBottom: '160px' }}>
            <div style={{ display: 'flex', gap: '8px', marginBottom: '16px' }}>
              <Badge variant="brand" size="sm">CONCEPT MATCHING</Badge>
              {sessionPhase === 'review' && <Badge variant="warning" size="sm">REVIEW REINFORCEMENT</Badge>}
            </div>

            <div style={{ marginBottom: '24px' }}>
              {renderFormattedMarkdown(currentBlock.content || currentBlock.prompt)}
            </div>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '14px' }}>
              {keys.map((k) => (
                <div key={k} style={{ padding: '16px', backgroundColor: 'var(--bg-app)', borderRadius: '12px', border: '1px solid var(--border-default)' }}>
                  <div style={{ fontWeight: 800, marginBottom: '8px', color: 'var(--text-primary)' }}>{k}:</div>
                  <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
                    {values.map((v, vIdx) => {
                      const isSelected = matchedPairs[k] === v;
                      return (
                        <button
                          key={vIdx}
                          onClick={() => handleMatchSelect(k, v)}
                          disabled={exerciseState === 'correct' || exerciseState === 'incorrect'}
                          style={{
                            padding: '10px 14px',
                            borderRadius: '8px',
                            border: isSelected ? '2px solid var(--brand-primary)' : '1px solid var(--border-default)',
                            backgroundColor: isSelected ? 'var(--brand-light)' : 'var(--bg-surface)',
                            color: 'var(--text-primary)',
                            textAlign: 'left',
                            fontSize: '0.9rem',
                            cursor: (exerciseState === 'correct' || exerciseState === 'incorrect') ? 'default' : 'pointer'
                          }}
                        >
                          {v}
                        </button>
                      );
                    })}
                  </div>
                </div>
              ))}
            </div>

            {/* Reveal Correct Matches Immediately if Incorrect */}
            {exerciseState === 'incorrect' && (
              <div style={{ marginTop: '20px', padding: '16px', backgroundColor: 'var(--success-bg)', border: '1px solid var(--success-border)', borderRadius: 'var(--radius-lg)' }}>
                <div style={{ fontSize: '0.78rem', fontWeight: 800, color: 'var(--success-text)', textTransform: 'uppercase', marginBottom: '8px' }}>
                  Correct Concept Pairings:
                </div>
                <div style={{ whiteSpace: 'pre-wrap', color: 'var(--success-text)', fontSize: '0.92rem', lineHeight: 1.6 }}>
                  {getCorrectAnswerDisplay(currentBlock)}
                </div>
              </div>
            )}
          </div>
        );
      }

      // Trace Code (Line-by-line variable state tracking)
      case 'trace_code': {
        const traceSteps = currentBlock.traceSteps || [];
        return (
          <div className="animate-fade-in" style={{ paddingBottom: '160px' }}>
            <div style={{ display: 'flex', gap: '8px', marginBottom: '16px', alignItems: 'center' }}>
              <Badge variant="brand" size="sm">VARIABLE TRACE</Badge>
              {sessionPhase === 'review' && <Badge variant="warning" size="sm">REVIEW REINFORCEMENT</Badge>}
              <span style={{ fontSize: '0.78rem', color: 'var(--text-muted)' }}>
                Track the value of each variable line by line as code executes
              </span>
            </div>

            <div style={{ marginBottom: '24px' }}>
              {renderFormattedMarkdown(currentBlock.content || currentBlock.prompt)}
            </div>

            <div style={{ backgroundColor: 'var(--bg-app)', padding: '20px 24px', borderRadius: 'var(--radius-xl, 16px)', border: '1px solid var(--border-default)' }}>
              <div style={{ fontSize: '0.85rem', fontWeight: 800, color: 'var(--text-secondary)', textTransform: 'uppercase', marginBottom: '16px' }}>
                Trace Execution Table
              </div>

              <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
                {traceSteps.map((step, idx) => {
                  const userVal = traceInputs[idx] || '';
                  const isChecked = traceFeedback?.checked;
                  const isStepCorrect = isChecked && userVal.trim() === String(step.expectedValue).trim();
                  const isStepIncorrect = isChecked && !isStepCorrect;

                  let borderColor = 'var(--border-default)';
                  let bgColor = 'var(--bg-surface)';
                  if (isChecked) {
                    if (isStepCorrect) {
                      borderColor = 'var(--success-solid)';
                      bgColor = 'var(--success-bg)';
                    } else if (isStepIncorrect) {
                      borderColor = 'var(--error-solid)';
                      bgColor = 'var(--error-bg)';
                    }
                  }

                  return (
                    <div
                      key={idx}
                      style={{
                        padding: '12px 16px',
                        borderRadius: 'var(--radius-lg, 12px)',
                        border: `1.5px solid ${borderColor}`,
                        backgroundColor: bgColor,
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'space-between',
                        gap: '16px',
                        flexWrap: 'wrap'
                      }}
                    >
                      <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                        <span style={{
                          padding: '4px 8px',
                          backgroundColor: 'var(--code-surface)',
                          color: 'var(--code-text)',
                          fontFamily: 'var(--font-mono, monospace)',
                          fontSize: '0.78rem',
                          borderRadius: '6px'
                        }}>
                          Line {step.lineNumber || idx + 1}
                        </span>
                        <code style={{ fontFamily: 'var(--font-mono, monospace)', fontSize: '0.94rem', fontWeight: 700, color: 'var(--text-primary)' }}>
                          {step.codeLine}
                        </code>
                      </div>

                      <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                        <span style={{ fontSize: '0.9rem', fontWeight: 700, color: 'var(--text-secondary)' }}>
                          Value of <strong>{step.variable}</strong>:
                        </span>
                        <input
                          type="text"
                          value={userVal}
                          onChange={(e) => handleTraceInputChange(idx, e.target.value)}
                          disabled={exerciseState === 'correct' || exerciseState === 'incorrect'}
                          placeholder="?"
                          style={{
                            width: '80px',
                            padding: '8px 12px',
                            borderRadius: '8px',
                            border: `1.5px solid ${isStepIncorrect ? 'var(--error-solid)' : (isStepCorrect ? 'var(--success-solid)' : 'var(--border-default)')}`,
                            backgroundColor: 'var(--bg-surface)',
                            color: 'var(--text-primary)',
                            fontFamily: 'var(--font-mono, monospace)',
                            fontSize: '0.95rem',
                            fontWeight: 700,
                            textAlign: 'center',
                            outline: 'none'
                          }}
                        />
                        {isChecked && (
                          isStepCorrect ? (
                            <span style={{ color: 'var(--success-text)', display: 'inline-flex', alignItems: 'center' }}>
                              <Icon name="check" size={14} stroke={2.5} />
                            </span>
                          ) : (
                            <span style={{ color: 'var(--error-text)', display: 'inline-flex', alignItems: 'center', gap: '3px' }}>
                              <Icon name="x" size={14} stroke={2.5} />
                              <span className="tabular-nums">({step.expectedValue})</span>
                            </span>
                          )
                        )}
                      </div>
                    </div>
                  );
                })}
              </div>

              {exerciseState === 'incorrect' && (
                <div style={{ marginTop: '16px', padding: '14px', backgroundColor: 'var(--success-bg)', border: '1px solid var(--success-border)', borderRadius: 'var(--radius-lg)', color: 'var(--success-text)' }}>
                  <div style={{ fontSize: '0.75rem', fontWeight: 800, textTransform: 'uppercase', marginBottom: '4px' }}>Trace Explanation:</div>
                  <div style={{ fontSize: '0.9rem', lineHeight: 1.5 }}>
                    {currentBlock.explanation || 'Review each step carefully. Variables hold their updated state from preceding lines.'}
                  </div>
                </div>
              )}
            </div>
          </div>
        );
      }

      // 6. Write the Code, Fix the Code, Mini Challenge, Refactoring
      case 'write_code':
      case 'fix_code':
      case 'mini_challenge':
      case 'refactoring_challenge': {
        const isCodeLocked = exerciseState === 'correct' || (exerciseState === 'incorrect' && debugAttempts >= 3);
        const fileExt =
          editorLanguage === 'javascript'
            ? 'solution.js'
            : editorLanguage === 'typescript'
            ? 'solution.ts'
            : editorLanguage === 'java'
            ? 'Main.java'
            : editorLanguage === 'cpp'
            ? 'main.cpp'
            : 'solution.py';

        return (
          <div className="animate-fade-in" style={{ paddingBottom: '180px' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '16px' }}>
              <div style={{ display: 'flex', gap: '8px' }}>
                <Badge variant={currentBlock.type === 'fix_code' ? 'error' : 'brand'} size="sm">
                  {currentBlock.type === 'fix_code' ? 'DEBUG & REPAIR' : `${targetCourse.title.toUpperCase()} CHALLENGE`}
                </Badge>
                {sessionPhase === 'review' && <Badge variant="warning" size="sm">REVIEW REINFORCEMENT</Badge>}
              </div>
            </div>

            {/* Prompt Instructions */}
            <div style={{ marginBottom: '20px' }}>
              {renderFormattedMarkdown(currentBlock.content || currentBlock.prompt)}
            </div>

            {renderMentalModelCard(currentBlock.mentalModel || (currentBlock as any).mental_model)}
            {renderHintLadder(currentBlock)}

            {/* Engine Warming Indicator */}
            {isEngineWarming && (
              <div
                className="animate-pulse"
                style={{
                  backgroundColor: 'var(--brand-light)',
                  border: '1.5px solid var(--brand-primary)',
                  borderRadius: 'var(--radius-lg)',
                  padding: '12px 18px',
                  marginBottom: '14px',
                  display: 'flex',
                  alignItems: 'center',
                  gap: '12px',
                  color: 'var(--brand-text)'
                }}
              >
                <div
                  style={{
                    width: '18px',
                    height: '18px',
                    borderRadius: '50%',
                    border: '2px solid var(--brand-primary)',
                    borderTopColor: 'transparent',
                    animation: 'spin 0.8s linear infinite'
                  }}
                />
                <span style={{ fontSize: '0.88rem', fontWeight: 600 }}>
                  Starting execution runtime...
                </span>
              </div>
            )}

            {/* Code Editor */}
            <div style={{ borderRadius: 'var(--radius-xl, 16px)', border: '1.5px solid var(--border-default)', overflow: 'hidden', marginBottom: '14px', boxShadow: 'var(--shadow-sm)' }}>
              <div style={{ height: '38px', backgroundColor: 'var(--bg-surface-subtle)', borderBottom: '1px solid var(--border-default)', padding: '0 16px', display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                  <Icon name="code" size={16} style={{ color: 'var(--success-text)' }} />
                  <span style={{ fontSize: '0.78rem', fontWeight: 700, fontFamily: 'var(--font-mono, monospace)', color: 'var(--text-secondary)' }}>
                    {fileExt}
                  </span>
                </div>
                <button
                  onClick={() => {
                    setCode(currentBlock.starterCode || '');
                    if (exerciseState === 'incorrect') setExerciseState('unanswered');
                  }}
                  disabled={isCodeLocked}
                  style={{ fontSize: '0.75rem', color: 'var(--text-muted)', display: 'flex', alignItems: 'center', gap: '4px', background: 'none', border: 'none', cursor: isCodeLocked ? 'not-allowed' : 'pointer', opacity: isCodeLocked ? 0.5 : 1 }}
                >
                  <Icon name="history" size={14} /> Reset
                </button>
              </div>

              <div style={{ height: '240px', position: 'relative' }}>
                {monacoTimedOut && !monacoLoaded ? (
                  <div style={{ height: '100%', display: 'flex', flexDirection: 'column' }}>
                    <div style={{
                      padding: '6px 12px',
                      backgroundColor: 'var(--warning-bg)',
                      borderBottom: '1px solid var(--warning-border)',
                      fontSize: '0.75rem',
                      color: 'var(--warning-text)',
                      display: 'flex',
                      alignItems: 'center',
                      gap: '6px'
                    }}>
                      <Icon name="alert-triangle" size={14} />
                      <span>Editor fallback active. You can write, run, and check code normally.</span>
                    </div>
                    <textarea
                      value={code}
                      onChange={(e) => {
                        if (!isCodeLocked) {
                          setCode(e.target.value);
                          if (exerciseState === 'incorrect') setExerciseState('unanswered');
                        }
                      }}
                      readOnly={isCodeLocked}
                      spellCheck={false}
                      style={{
                        flex: 1,
                        width: '100%',
                        backgroundColor: 'var(--code-surface)',
                        color: 'var(--code-text)',
                        fontFamily: "var(--font-mono, 'JetBrains Mono', monospace)",
                        fontSize: '14px',
                        lineHeight: 1.5,
                        padding: '12px 16px',
                        border: 'none',
                        outline: 'none',
                        resize: 'none'
                      }}
                    />
                  </div>
                ) : (
                  <Editor
                    height="100%"
                    language={editorLanguage}
                    value={code}
                    onMount={() => setMonacoLoaded(true)}
                    loading={<div style={{ padding: '24px', color: 'var(--text-muted)', fontFamily: 'var(--font-mono)', fontSize: '0.85rem' }}>Loading Code Editor...</div>}
                    onChange={(val) => {
                      if (!isCodeLocked) {
                        setCode(val || '');
                        if (exerciseState === 'incorrect') setExerciseState('unanswered');
                      }
                    }}
                    theme={theme === 'dark' ? 'vs-dark' : 'light'}
                    options={{
                      minimap: { enabled: false },
                      lineNumbers: 'on',
                      fontSize: 14,
                      fontFamily: "var(--font-mono, 'JetBrains Mono', monospace)",
                      wordWrap: 'on',
                      tabSize: 4,
                      scrollBeyondLastLine: false,
                      readOnly: isCodeLocked,
                      padding: { top: 12, bottom: 12 },
                      quickSuggestions: false,
                      parameterHints: { enabled: false },
                      suggestOnTriggerCharacters: false,
                      renderLineHighlight: 'all',
                      glyphMargin: false,
                      folding: false
                    }}
                  />
                )}
              </div>
            </div>

            {/* Output / Console Preview */}
            {executionOutput && (
              <div style={{
                backgroundColor: 'var(--code-surface)',
                color: 'var(--code-text)',
                borderRadius: 'var(--radius-lg, 12px)',
                border: '1px solid var(--code-border)',
                padding: '14px 18px',
                marginTop: '12px',
                boxShadow: 'var(--shadow-sm)'
              }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '8px', fontSize: '0.72rem', color: 'var(--text-muted)', marginBottom: '8px', textTransform: 'uppercase', letterSpacing: '0.05em', fontFamily: 'var(--font-mono)' }}>
                  <Icon name="terminal" size={14} /> stdout / stderr
                </div>
                <pre style={{ margin: 0, whiteSpace: 'pre-wrap', fontFamily: 'var(--font-mono)', fontSize: '0.88rem', lineHeight: 1.5 }}>
                  {executionOutput}
                </pre>
              </div>
            )}

            {/* Structured Test Results / Assertions */}
            {testResults.length > 0 && (
              <div style={{
                marginTop: '16px',
                backgroundColor: 'var(--bg-surface)',
                border: '1.5px solid var(--border-default)',
                borderRadius: 'var(--radius-lg, 12px)',
                padding: '16px 20px',
                boxShadow: 'var(--shadow-xs)'
              }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '12px' }}>
                  <div style={{ fontSize: '0.8rem', fontWeight: 800, textTransform: 'uppercase', color: 'var(--text-secondary)', display: 'flex', alignItems: 'center', gap: '6px' }}>
                    <Icon name="circle-check" size={16} /> Test Cases ({testResults.filter(t => t.passed).length} / {testResults.length} Passed)
                  </div>
                  <span style={{ fontSize: '0.72rem', color: 'var(--text-muted)' }}>Click failed tests for details</span>
                </div>
                <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
                  {testResults.map((t, idx) => {
                    const isExpanded = Boolean(expandedTests[idx]);
                    return (
                      <div
                        key={t.testId || idx}
                        onClick={() => {
                          if (!t.passed) {
                            setExpandedTests(prev => ({ ...prev, [idx]: !prev[idx] }));
                          }
                        }}
                        style={{
                          padding: '10px 14px',
                          borderRadius: '8px',
                          backgroundColor: t.passed ? 'var(--success-bg)' : 'var(--error-bg)',
                          border: `1px solid ${t.passed ? 'var(--success-border)' : 'var(--error-border)'}`,
                          cursor: t.passed ? 'default' : 'pointer'
                        }}
                      >
                        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: '12px' }}>
                          <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                            <Icon
                              name={t.passed ? 'circle-check' : 'circle-x'}
                              size={18}
                              style={{ color: t.passed ? 'var(--success-text)' : 'var(--error-text)' }}
                            />
                            <span style={{
                              fontSize: '0.9rem',
                              fontWeight: 600,
                              color: t.passed ? 'var(--success-text)' : 'var(--error-text)'
                            }}>
                              {t.description}
                            </span>
                          </div>
                          <span style={{
                            fontSize: '0.75rem',
                            fontWeight: 700,
                            textTransform: 'uppercase',
                            color: t.passed ? 'var(--success-text)' : 'var(--error-text)'
                          }}>
                            {t.passed ? 'Passed' : (isExpanded ? 'Hide Details ▲' : 'Details ▼')}
                          </span>
                        </div>

                        {/* Expandable Failure Details */}
                        {!t.passed && isExpanded && (
                          <div style={{
                            marginTop: '10px',
                            paddingTop: '8px',
                            borderTop: '1px dashed var(--error-border)',
                            fontSize: '0.82rem',
                            fontFamily: 'var(--font-mono)',
                            color: 'var(--error-text)'
                          }}>
                            {t.error && <div><strong>Error:</strong> {t.error}</div>}
                            {t.expectedOutput !== undefined && <div><strong>Expected:</strong> {String(t.expectedOutput)}</div>}
                            {t.actualOutput !== undefined && <div><strong>Actual:</strong> {String(t.actualOutput)}</div>}
                            {!t.error && t.expectedOutput === undefined && (
                              <div>Assertion failed. Check return values against the problem description.</div>
                            )}
                          </div>
                        )}
                      </div>
                    );
                  })}
                </div>
              </div>
            )}

            {/* Reveal Solution Code only on Attempt 3+ */}
            {exerciseState === 'incorrect' && currentBlock.solutionCode && debugAttempts >= 3 && (
              <div style={{ marginTop: '16px', backgroundColor: 'var(--code-surface)', border: '1px solid var(--success-border)', borderRadius: 'var(--radius-lg, 12px)', padding: '16px 20px' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '8px' }}>
                  <span style={{ fontSize: '0.75rem', fontWeight: 800, color: 'var(--success-text)', textTransform: 'uppercase', letterSpacing: '0.05em' }}>
                    Expected Solution Code:
                  </span>
                  <span style={{ fontSize: '0.7rem', color: 'var(--text-muted)', fontFamily: 'monospace' }}>{editorLanguage}</span>
                </div>
                <pre style={{ margin: 0, color: 'var(--code-text)', fontFamily: 'var(--font-mono, monospace)', fontSize: '0.9rem', lineHeight: 1.5, whiteSpace: 'pre-wrap' }}>
                  {currentBlock.solutionCode}
                </pre>
              </div>
            )}
          </div>
        );
      }

      default: {
        console.warn(`[MultiStepLessonView] Unsupported question block type: "${currentBlock.type}". Gracefully providing skip path.`);
        return (
          <div
            className="animate-fade-in"
            style={{
              padding: '32px 24px',
              backgroundColor: 'var(--bg-surface)',
              borderRadius: 'var(--radius-xl, 16px)',
              border: '1.5px dashed var(--border-strong)',
              textAlign: 'center',
              margin: '20px 0'
            }}
          >
            <div style={{
              width: '52px',
              height: '52px',
              borderRadius: '50%',
              backgroundColor: 'var(--warning-bg)',
              color: 'var(--warning-solid)',
              border: '1.5px solid var(--warning-border)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              margin: '0 auto 16px'
            }}>
              <Icon name="help-circle" size={26} />
            </div>
            <h3 style={{ fontSize: '1.25rem', fontWeight: 800, color: 'var(--text-primary)', marginBottom: '8px', fontFamily: 'var(--font-display)' }}>
              Interactive Question in Preview
            </h3>
            <p style={{ color: 'var(--text-secondary)', fontSize: '0.92rem', maxWidth: '440px', margin: '0 auto 20px', lineHeight: 1.5 }}>
              This exercise format (<code>{currentBlock.type}</code>) is currently being enhanced. We've marked it safe to skip so your progress continues uninterrupted!
            </p>
            <Button
              variant="primary"
              size="md"
              onClick={handleNextStep}
              icon={<Icon name="arrow-right" size={16} />}
              iconPosition="right"
            >
              Skip & Continue
            </Button>
          </div>
        );
      }
    }
  };

  // Bottom fixed drawer with primary actions
  const renderFooter = () => {
    let footerBg = 'var(--bg-surface)';
    let borderColor = 'var(--border-default)';
    let drawerShadow = '0 -6px 20px rgba(0, 0, 0, 0.12)';

    if (exerciseState === 'correct') {
      footerBg = 'var(--bg-surface)';
      borderColor = 'var(--success-solid)';
      drawerShadow = '0 -8px 24px rgba(16, 185, 129, 0.16)';
    } else if (exerciseState === 'incorrect') {
      footerBg = 'var(--bg-surface)';
      borderColor = 'var(--error-solid)';
      drawerShadow = '0 -8px 24px rgba(239, 68, 68, 0.16)';
    }

    const isCodingType = currentBlock.type === 'write_code' || currentBlock.type === 'fix_code' || currentBlock.type === 'mini_challenge' || currentBlock.type === 'refactoring_challenge';
    const isBlankType = currentBlock.type === 'fill_in_the_blank';
    const isOrderingType = currentBlock.type === 'code_ordering';
    const isMatchingType = currentBlock.type === 'match_code_to_concept';
    const isTraceType = currentBlock.type === 'trace_code';
    const isExplanation = currentBlock.type === 'explanation' || currentBlock.type === 'code_example';

    const traceStepsCount = (currentBlock.traceSteps || []).length;
    const isTraceFilled = traceStepsCount > 0 && traceStepsCount === Object.keys(traceInputs).filter(k => (traceInputs[Number(k)] || '').trim() !== '').length;
    const matchKeys = Object.keys((currentBlock.rawOptions || currentBlock.correctAnswer || {}) as Record<string, string>);
    const isMatchingFilled = matchKeys.length > 0 && matchKeys.every(k => Boolean(matchedPairs[k]));

    // When exercise is in correct OR incorrect state, CONTINUE is the default action!
    const isAnswerChecked = exerciseState === 'correct' || exerciseState === 'incorrect' || exerciseState === 'completed';
    const canGoPrevious = sessionPhase === 'initial' && currentBlockIndex > 0;

    return (
      <div
        style={{
          position: 'fixed',
          bottom: 0,
          left: 0,
          right: 0,
          backgroundColor: footerBg,
          borderTop: `2px solid ${borderColor}`,
          padding: '16px 20px',
          paddingBottom: 'max(16px, env(safe-area-inset-bottom, 16px))',
          zIndex: 100,
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          boxShadow: drawerShadow,
          transition: 'background-color 150ms ease, border-color 150ms ease'
        }}
        aria-live="polite"
      >
        <div style={{ width: '100%', maxWidth: '820px' }}>
          {/* Feedback Section */}
          {(exerciseState === 'correct' || exerciseState === 'incorrect') && (
            <div className="animate-pop-in" style={{ marginBottom: '16px', display: 'flex', gap: '16px', alignItems: 'flex-start' }}>
              <div
                style={{
                  width: '44px',
                  height: '44px',
                  borderRadius: '14px',
                  flexShrink: 0,
                  backgroundColor: exerciseState === 'correct' ? 'var(--success-solid)' : 'var(--error-solid)',
                  border: `2px solid ${exerciseState === 'correct' ? 'var(--success-solid)' : 'var(--error-solid)'}`,
                  boxShadow: `0 3px 0 ${exerciseState === 'correct' ? 'var(--success-bevel)' : 'var(--error-bevel)'}`,
                  color: '#FFF',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center'
                }}
              >
                <Icon name={exerciseState === 'correct' ? 'check' : 'x'} size={26} stroke={3.5} />
              </div>
              <div style={{ flex: 1 }}>
                <h4 style={{ margin: '0 0 4px', fontSize: '1.2rem', fontFamily: 'var(--font-display)', fontWeight: 800, color: exerciseState === 'correct' ? 'var(--success-text)' : 'var(--error-text)' }}>
                  {exerciseState === 'correct' ? (feedbackMsg.title || 'Excellent!') : (feedbackMsg.title || 'Needs Review')}
                </h4>
                <p style={{ margin: 0, fontSize: '0.95rem', color: exerciseState === 'correct' ? 'var(--success-text)' : 'var(--error-text)', lineHeight: 1.45, fontWeight: 500 }}>
                  {feedbackMsg.msg}
                </p>
                {feedbackMsg.detail && (
                  <div style={{
                    margin: '8px 0 0',
                    padding: '8px 12px',
                    borderRadius: 'var(--radius-md)',
                    backgroundColor: exerciseState === 'correct' ? 'var(--success-bg)' : 'var(--error-bg)',
                    fontSize: '0.85rem',
                    color: exerciseState === 'correct' ? 'var(--success-text)' : 'var(--error-text)',
                    fontWeight: 600,
                    display: 'flex',
                    alignItems: 'center',
                    gap: '8px'
                  }}>
                    <Icon name="bulb" size={16} />
                    <span><strong>Mental model:</strong> {feedbackMsg.detail.replace(/^Mental\s*Model:\s*/i, '')}</span>
                  </div>
                )}
              </div>
            </div>
          )}

          {/* Action Button Section */}
          <div style={{ display: 'flex', justifyContent: canGoPrevious ? 'space-between' : 'flex-end', alignItems: 'center', gap: '12px', flexWrap: 'wrap' }}>
            {canGoPrevious && (
              <Button
                variant="secondary"
                size="lg"
                onClick={handlePrevStep}
                icon={<Icon name="arrow-left" size={16} />}
                iconPosition="left"
              >
                Previous
              </Button>
            )}

            <div style={{ display: 'flex', justifyContent: 'flex-end', alignItems: 'center', gap: '12px', flex: 1 }}>
            {exerciseState === 'incorrect' && isCodingType && debugAttempts < 3 ? (
              <div style={{ display: 'flex', gap: '12px', width: '100%', maxWidth: '440px', justifyContent: 'flex-end' }}>
                <Button
                  variant="secondary"
                  size="lg"
                  onClick={() => setExerciseState('unanswered')}
                  style={{ flex: 1 }}
                >
                  TRY AGAIN ({debugAttempts + 1}/3)
                </Button>
                <Button
                  variant="danger"
                  size="lg"
                  onClick={handleNextStep}
                  style={{ flex: 1 }}
                  icon={<span className="desktop-only" style={{ fontSize: '0.75rem', fontFamily: 'var(--font-mono)', fontWeight: 600 }}>↵ Enter</span>}
                  iconPosition="right"
                >
                  CONTINUE
                </Button>
              </div>
            ) : isExplanation || isAnswerChecked ? (
              <Button
                variant={exerciseState === 'incorrect' ? 'danger' : 'success'}
                size="lg"
                onClick={handleNextStep}
                fullWidth
                style={{ maxWidth: '320px' }}
                icon={<span className="desktop-only" style={{ fontSize: '0.75rem', fontFamily: 'var(--font-mono)', fontWeight: 600 }}>↵ Enter</span>}
                iconPosition="right"
              >
                {exerciseState === 'incorrect' ? 'GOT IT, CONTINUE' : 'CONTINUE'}
              </Button>
            ) : isCodingType ? (
              <Button
                variant="primary"
                size="lg"
                onClick={handleRunCode}
                isLoading={exerciseState === 'validating'}
                disabled={code.trim() === ''}
                fullWidth
                style={{ maxWidth: '300px' }}
                icon={<span className="desktop-only" style={{ fontSize: '0.75rem', fontFamily: 'var(--font-mono)', fontWeight: 600 }}>↵ Enter</span>}
                iconPosition="right"
              >
                RUN CODE
              </Button>
            ) : isTraceType ? (
              <Button
                variant="primary"
                size="lg"
                onClick={checkTraceAnswer}
                disabled={!isTraceFilled}
                fullWidth
                style={{ maxWidth: '300px' }}
                icon={<span className="desktop-only" style={{ fontSize: '0.75rem', fontFamily: 'var(--font-mono)', fontWeight: 600 }}>↵ Enter</span>}
                iconPosition="right"
              >
                CHECK TRACE VALUES
              </Button>
            ) : isBlankType ? (
              <Button
                variant="primary"
                size="lg"
                onClick={checkBlankAnswer}
                disabled={blankAnswer.trim() === ''}
                fullWidth
                style={{ maxWidth: '300px' }}
                icon={<span className="desktop-only" style={{ fontSize: '0.75rem', fontFamily: 'var(--font-mono)', fontWeight: 600 }}>↵ Enter</span>}
                iconPosition="right"
              >
                CHECK ANSWER
              </Button>
            ) : isOrderingType ? (
              <Button
                variant="primary"
                size="lg"
                onClick={checkOrderingAnswer}
                fullWidth
                style={{ maxWidth: '300px' }}
                icon={<span className="desktop-only" style={{ fontSize: '0.75rem', fontFamily: 'var(--font-mono)', fontWeight: 600 }}>↵ Enter</span>}
                iconPosition="right"
              >
                CHECK ORDER
              </Button>
            ) : isMatchingType ? (
              <Button
                variant="primary"
                size="lg"
                onClick={checkMatchAnswer}
                disabled={!isMatchingFilled}
                fullWidth
                style={{ maxWidth: '300px' }}
                icon={<span className="desktop-only" style={{ fontSize: '0.75rem', fontFamily: 'var(--font-mono)', fontWeight: 600 }}>↵ Enter</span>}
                iconPosition="right"
              >
                CHECK MATCHES
              </Button>
            ) : (
              <Button
                variant="primary"
                size="lg"
                onClick={checkOptionAnswer}
                disabled={!selectedOptionId}
                fullWidth
                style={{ maxWidth: '300px' }}
                icon={<span className="desktop-only" style={{ fontSize: '0.75rem', fontFamily: 'var(--font-mono)', fontWeight: 600 }}>↵ Enter</span>}
                iconPosition="right"
              >
                CHECK ANSWER
              </Button>
            )}
            </div>
          </div>
        </div>
      </div>
    );
  };

  // Header Title & Progress Computation
  const currentTotal = sessionPhase === 'review' ? wrongQuestions.length : blocks.length;
  const currentStep = sessionPhase === 'review' ? reviewIndex + 1 : currentBlockIndex + 1;
  const progressPercentage = currentTotal > 0 ? Math.round((currentStep / currentTotal) * 100) : 100;

  return (
    <div style={{ minHeight: '100vh', display: 'flex', flexDirection: 'column', backgroundColor: 'var(--bg-app)' }}>
      {/* Top Header */}
      <header
        style={{
          height: '68px',
          borderBottom: '1.5px solid var(--border-default)',
          boxShadow: 'var(--shadow-xs)',
          padding: '0 24px',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          backgroundColor: 'var(--bg-surface)',
          position: 'sticky',
          top: 0,
          zIndex: 40
        }}
      >
        <button
          onClick={() => setShowExitModal(true)}
          style={{
            width: '38px',
            height: '38px',
            borderRadius: '12px',
            backgroundColor: 'var(--bg-surface-subtle)',
            border: '1.5px solid var(--border-default)',
            boxShadow: '0 2px 0 var(--border-default)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            color: 'var(--text-secondary)',
            cursor: 'pointer'
          }}
          title="Exit to learning path (Esc)"
          aria-label="Exit lesson"
        >
          <Icon name="x" size={20} stroke={2.5} />
        </button>

        <div style={{ flex: 1, maxWidth: '520px', margin: '0 24px', display: 'flex', flexDirection: 'column', gap: '6px' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', fontSize: '0.78rem', fontFamily: 'var(--font-display)', fontWeight: 700, color: 'var(--text-secondary)', gap: '8px' }}>
            <span style={{ overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>
              {sessionPhase === 'review' ? `Reviewing Mistakes (${lessonMeta.title})` : lessonMeta.title}
            </span>
            <span style={{ color: 'var(--brand-primary)', fontFamily: 'var(--font-mono)', flexShrink: 0 }}>{currentStep} of {currentTotal}</span>
          </div>
          <ProgressBar progress={progressPercentage} height={10} />
          {currentBlock && (() => {
            const phaseMap: Record<string, number> = {
              explanation: 0,
              code_example: 0,
              predict_output: 1,
              multiple_choice: 1,
              scenario: 1,
              fill_in_the_blank: 2,
              code_ordering: 2,
              match_code_to_concept: 2,
              fix_code: 3,
              error_diagnosis: 3,
              trace_code: 3,
              write_code: 4,
              mini_challenge: 4,
              refactoring_challenge: 4
            };
            const activeStage = phaseMap[currentBlock.type] ?? 0;
            const stages = ['Explain', 'Predict', 'Fill', 'Fix', 'Write'];
            return (
              <div className="desktop-only" style={{ display: 'flex', alignItems: 'center', gap: '6px', marginTop: '2px' }}>
                {stages.map((label, idx) => (
                  <React.Fragment key={label}>
                    <span
                      style={{
                        fontSize: '0.65rem',
                        fontFamily: 'var(--font-mono)',
                        fontWeight: idx === activeStage ? 700 : 500,
                        color: idx === activeStage ? 'var(--brand-primary)' : idx < activeStage ? 'var(--text-secondary)' : 'var(--text-muted)',
                        letterSpacing: '0.03em'
                      }}
                    >
                      {label}
                    </span>
                    {idx < stages.length - 1 && (
                      <span style={{ fontSize: '0.625rem', color: 'var(--text-muted)' }}>→</span>
                    )}
                  </React.Fragment>
                ))}
              </div>
            );
          })()}
        </div>

        <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
          <div
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: '6px',
              padding: '6px 12px',
              backgroundColor: 'var(--brand-light)',
              borderRadius: 'var(--radius-full)',
              border: '1.5px solid var(--brand-primary)',
              color: 'var(--brand-text)',
              fontFamily: 'var(--font-display)',
              fontWeight: 800,
              fontSize: '0.78rem'
            }}
          >
            <Icon name="shield" size={14} />
            <span>Shield Active</span>
          </div>
        </div>
      </header>

      {/* Main Block Content */}
      <main style={{ flex: 1, display: 'flex', justifyContent: 'center', padding: '36px 20px', paddingBottom: '240px' }}>
        <div style={{ maxWidth: '780px', width: '100%' }}>
          {showCoachMarks && (
            <div style={{
              backgroundColor: 'var(--brand-light)',
              border: '1.5px solid var(--brand-primary)',
              borderRadius: 'var(--radius-lg)',
              padding: '14px 18px',
              marginBottom: '24px',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              gap: '12px',
              boxShadow: 'var(--shadow-sm)'
            }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                <Icon name="bulb" size={22} color="var(--brand-primary)" />
                <span style={{ fontSize: '0.88rem', fontWeight: 600, color: 'var(--text-primary)', lineHeight: 1.4 }}>
                  <strong>Welcome to your first lesson!</strong><br />
                  1. Track progress on the top bar • 2. Use <strong>Run</strong> to inspect terminal output • 3. Use <strong>Check</strong> to submit
                </span>
              </div>
              <Button
                variant="secondary"
                size="sm"
                onClick={() => {
                  setShowCoachMarks(false);
                  try {
                    localStorage.removeItem('vyntax_coach_marks');
                  } catch {}
                }}
              >
                Got it
              </Button>
            </div>
          )}

          <h1 style={{ fontSize: '1.75rem', fontWeight: 800, marginBottom: '12px', color: 'var(--text-primary)', fontFamily: 'var(--font-display)' }}>
            {currentBlock.title}
          </h1>

          {/* Structured Exercise Brief: Topic, Goal & Constraints */}
          {(() => {
            const briefByType: Record<string, { phase: string; goal: string; constraint: string }> = {
              explanation: { phase: 'Explain', goal: 'Understand the core concept and runtime mental model.', constraint: 'Read carefully before advancing.' },
              code_example: { phase: 'Explain', goal: 'Inspect the worked example and trace each line.', constraint: 'Observe structure and output.' },
              predict_output: { phase: 'Predict Output', goal: 'Trace execution mentally and select the exact output.', constraint: 'Verify before submitting.' },
              output_prediction: { phase: 'Predict Output', goal: 'Trace execution mentally and select the exact output.', constraint: 'Verify before submitting.' },
              multiple_choice: { phase: 'Predict Output', goal: 'Select the choice that accurately models the behavior.', constraint: 'Single best answer.' },
              fill_in_the_blank: { phase: 'Fill in the Blank', goal: 'Complete the missing code token in context.', constraint: 'Exact syntax required.' },
              code_ordering: { phase: 'Fill in the Blank', goal: 'Arrange the statements into valid execution order.', constraint: 'Top-to-bottom control flow.' },
              match_code_to_concept: { phase: 'Fill in the Blank', goal: 'Pair each code pattern with its corresponding concept.', constraint: 'Match all pairs.' },
              fix_code: { phase: 'Fix the Bug', goal: 'Locate the defect and repair the implementation.', constraint: 'Pass all test assertions (up to 3 debug attempts).' },
              error_diagnosis: { phase: 'Fix the Bug', goal: 'Identify the root cause of the failing snippet.', constraint: 'Diagnose before editing.' },
              trace_code: { phase: 'Fix the Bug', goal: 'Step through variable state across execution.', constraint: 'Verify each trace row.' },
              write_code: { phase: 'Write from Scratch', goal: 'Author a complete solution in the editor.', constraint: 'Must pass all runtime assertions.' },
              mini_challenge: { phase: 'Write from Scratch', goal: 'Solve the practical coding challenge.', constraint: 'All test cases must pass.' },
              refactoring_challenge: { phase: 'Write from Scratch', goal: 'Refactor the code while preserving behavior.', constraint: 'All test cases must pass.' }
            };
            const brief = briefByType[currentBlock.type];
            if (!brief) return null;
            return (
              <div
                style={{
                  display: 'flex',
                  flexWrap: 'wrap',
                  alignItems: 'center',
                  gap: '10px 18px',
                  padding: '10px 14px',
                  marginBottom: '18px',
                  borderRadius: 'var(--radius-md)',
                  backgroundColor: 'var(--bg-surface)',
                  border: '1px solid var(--border-default)',
                  fontSize: '0.8rem',
                  color: 'var(--text-secondary)'
                }}
              >
                <span style={{ fontFamily: 'var(--font-mono)', fontSize: '0.7rem', fontWeight: 700, color: 'var(--brand-primary)', textTransform: 'uppercase', letterSpacing: '0.06em' }}>
                  {brief.phase} • {unitTitle || course.title}
                </span>
                <span><strong style={{ color: 'var(--text-primary)' }}>Goal:</strong> {brief.goal}</span>
                <span style={{ color: 'var(--text-muted)' }}>({brief.constraint})</span>
              </div>
            );
          })()}

          {renderBlockContent()}

          {/* Dev-only Diagnostics */}
          {import.meta.env.DEV && (
            <div
              style={{
                marginTop: '32px',
                padding: '10px 14px',
                borderRadius: 'var(--radius-md)',
                backgroundColor: 'var(--bg-surface-subtle)',
                border: '1px dashed var(--border-strong)',
                fontSize: '0.75rem',
                fontFamily: 'var(--font-mono)',
                color: 'var(--text-muted)',
                display: 'flex',
                alignItems: 'center',
                gap: '10px',
                flexWrap: 'wrap'
              }}
            >
              <span><strong>Dev Diagnostics:</strong> Lesson <code>{lessonId}</code></span>
              <span>•</span>
              <span><strong>Total:</strong> {blocks.length} blocks</span>
              <span>•</span>
              <span><strong>Current:</strong> #{currentBlockIndex + 1} (<code>{currentBlock.type}</code>)</span>
              <span>•</span>
              <span><strong>Phase:</strong> <code>{sessionPhase}</code></span>
            </div>
          )}
        </div>
      </main>

      {/* Bottom Sticky Action Footer */}
      {renderFooter()}

      {/* Exit Confirmation Modal */}
      <Modal
        isOpen={showExitModal}
        onClose={() => setShowExitModal(false)}
        title="Leave Lesson?"
      >
        <div style={{ padding: '8px 0 12px' }}>
          <p style={{ color: 'var(--text-secondary)', lineHeight: 1.6, fontSize: '0.95rem', margin: '0 0 24px' }}>
            Your current step in this lesson is saved so you can resume from the Dashboard or Learning Path. Lesson XP is awarded once you complete all exercises.
          </p>
          <div style={{ display: 'flex', gap: '12px', justifyContent: 'flex-end' }}>
            <Button variant="secondary" onClick={() => setShowExitModal(false)}>
              Keep Learning
            </Button>
            <Button variant="danger" onClick={exitLesson}>
              Leave Lesson
            </Button>
          </div>
        </div>
      </Modal>
    </div>
  );
};
