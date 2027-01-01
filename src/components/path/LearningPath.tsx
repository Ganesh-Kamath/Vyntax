import React, { useState, useRef, useEffect, useMemo } from 'react';
import { useApp } from '../../context/AppContext';
import { SkillNode, Unit } from '../../types';
import { Icon } from '../ui/Icon';
import { Button, Badge, ProgressBar, Modal } from '../common';
import { masteryService } from '../../services/masteryService';
import { progressionService } from '../../services/progressionService';
import { UNKNOWN_MASTERY_PIPS, UNKNOWN_MASTERY_LABEL } from '../../constants/mastery';
import curriculumStatus from '../../curriculum/python/curriculumStatus.json';
import { getStageForUnit } from '../../curriculum/python/stages';
import { getJsStageForUnit } from '../../curriculum/javascript-web/stages';
import { getTsStageForUnit } from '../../curriculum/typescript/stages';
import { getJavaStageForUnit } from '../../curriculum/java/stages';
import { getCppStageForUnit } from '../../curriculum/cpp/stages';

interface SkillPreviewState {
  skill: SkillNode;
  isLocked: boolean;
  isCompleted: boolean;
  isCurrent: boolean;
  lockReason?: string;
  masteryPips: number;
  isComingSoon?: boolean;
  needsReview?: boolean;
  initialPips?: number;
  daysSincePractice?: number;
  decayExplanation?: string;
}

const UnitProgressRing: React.FC<{ progress: number; size?: number; color?: string }> = ({
  progress,
  size = 44,
  color = 'var(--brand-primary)'
}) => {
  const safeProgress = Math.min(100, Math.max(0, Number.isFinite(progress) ? progress : 0));
  const strokeWidth = 4;
  const radius = (size - strokeWidth) / 2;
  const circumference = 2 * Math.PI * radius;
  const offset = circumference - (safeProgress / 100) * circumference;

  return (
    <div
      style={{ position: 'relative', width: size, height: size, display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}
      aria-hidden="true"
    >
      <svg width={size} height={size} style={{ transform: 'rotate(-90deg)' }}>
        <circle
          cx={size / 2}
          cy={size / 2}
          r={radius}
          stroke="var(--border-default)"
          strokeWidth={strokeWidth}
          fill="transparent"
        />
        {safeProgress > 0 && (
          <circle
            cx={size / 2}
            cy={size / 2}
            r={radius}
            stroke={color}
            strokeWidth={strokeWidth}
            strokeDasharray={circumference}
            strokeDashoffset={offset}
            strokeLinecap="round"
            fill="transparent"
            style={{ transition: 'stroke-dashoffset 0.5s ease' }}
          />
        )}
      </svg>
      <span style={{ position: 'absolute', fontSize: '0.6875rem', fontWeight: 800, fontFamily: 'var(--font-mono)', color: 'var(--text-primary)' }} className="tabular-nums">
        {safeProgress}%
      </span>
    </div>
  );
};

// 5 Discrete Mastery Dots Indicator
const MasteryDots: React.FC<{
  pips: number;
  maxPips?: number;
  skillTitle: string;
  onClick?: (e: React.MouseEvent) => void;
}> = ({ pips, maxPips = 5, skillTitle, onClick }) => {
  const effectivePips = Math.max(0, Math.min(maxPips, pips));
  const content = Array.from({ length: maxPips }).map((_, i) => {
    const isFilled = i < effectivePips;
    return (
      <span
        key={i}
        style={{
          width: '6px',
          height: '6px',
          borderRadius: '50%',
          backgroundColor: isFilled ? 'var(--brand-primary)' : 'var(--border-strong)',
          boxShadow: isFilled ? '0 0 5px var(--brand-border)' : 'none',
          transition: 'background-color var(--transition-fast)'
        }}
      />
    );
  });

  if (!onClick) {
    return (
      <span
        style={{ display: 'inline-flex', alignItems: 'center', gap: '4px', padding: '2px 0' }}
        aria-label={`${skillTitle} mastery: ${effectivePips} of ${maxPips}`}
      >
        {content}
      </span>
    );
  }

  return (
    <button
      type="button"
      onClick={onClick}
      style={{
        display: 'inline-flex',
        alignItems: 'center',
        gap: '4px',
        cursor: 'pointer',
        padding: '4px 6px',
        margin: '-4px -6px',
        borderRadius: 'var(--radius-sm)',
        background: 'none',
        border: 'none'
      }}
      title={`Mastery: ${effectivePips}/${maxPips} (Click for breakdown)`}
      aria-label={`View mastery breakdown for ${skillTitle}: ${effectivePips} of ${maxPips}`}
    >
      {content}
    </button>
  );
};

function parseUnitParamFromRoute(route: string): string | null {
  const [pathPart, queryPart] = route.split('?');
  if (pathPart.startsWith('/app/unit/')) {
    const seg = pathPart.replace('/app/unit/', '').split('/')[0]?.trim();
    return seg || null;
  }
  if (queryPart) {
    const params = new URLSearchParams(queryPart);
    const unitQuery = params.get('unit')?.trim();
    if (unitQuery) return unitQuery;
  }
  return null;
}

function getStageMetadata(courseId: string, unitNumber: number) {
  if (courseId === 'cpp') return getCppStageForUnit(unitNumber);
  if (courseId === 'java') return getJavaStageForUnit(unitNumber);
  if (courseId === 'typescript') return getTsStageForUnit(unitNumber);
  if (courseId === 'javascript-web') return getJsStageForUnit(unitNumber);
  return getStageForUnit(unitNumber);
}

export const LearningPath: React.FC = () => {
  const {
    course,
    userProgress,
    currentRoute,
    startLesson,
    navigateTo,
    refreshSkillMastery,
    switchCourse
  } = useApp();

  const [activeCapstoneUnit, setActiveCapstoneUnit] = useState<Unit | null>(null);
  const [previewState, setPreviewState] = useState<SkillPreviewState | null>(null);
  const [pipDetailModal, setPipDetailModal] = useState<{ skillTitle: string; explanation: string } | null>(null);
  const currentNodeRef = useRef<HTMLButtonElement | null>(null);

  const completedLessonsSet = useMemo(
    () => new Set(userProgress.completedLessonIds || []),
    [userProgress.completedLessonIds]
  );

  const completedSkillsSet = useMemo(
    () => new Set(userProgress.completedSkillIds || []),
    [userProgress.completedSkillIds]
  );

  const isSkillDone = (skill: SkillNode): boolean => {
    if (completedSkillsSet.has(skill.id)) return true;
    return skill.lessons.length > 0 && skill.lessons.every(l => completedLessonsSet.has(l.id));
  };

  // Single source of truth for Continue Learning & course progress
  const continueTarget = useMemo(
    () => progressionService.getContinueLearningTarget(userProgress, course),
    [userProgress, course]
  );

  const courseSummary = useMemo(
    () => progressionService.getCourseProgressSummary(userProgress, course),
    [userProgress, course]
  );

  const dailyGoalState = useMemo(
    () => progressionService.getDailyGoalState(userProgress),
    [userProgress]
  );

  const streakState = useMemo(
    () => progressionService.getStreakState(userProgress),
    [userProgress]
  );

  const isCourseCompleted = continueTarget.isCourseCompleted;
  const nextLessonId = continueTarget.lessonId || course.units[0]?.skills[0]?.lessons[0]?.id || '1.1';
  const currentSkill = continueTarget.skill || course.units[0]?.skills[0];
  const nextLesson = continueTarget.lesson || currentSkill?.lessons[0] || {
    id: nextLessonId,
    title: 'Foundations',
    estimatedMinutes: 5,
    xpReward: 25,
    order: 1
  };
  const currentUnit = continueTarget.unit || course.units[0];

  const activeUnitIndex = useMemo(() => {
    if (currentUnit) {
      const byTarget = course.units.findIndex(u => u.id === currentUnit.id);
      if (byTarget >= 0) return byTarget;
    }
    const idx = course.units.findIndex(unit => unit.skills.some(s => !isSkillDone(s)));
    return idx === -1 ? Math.max(0, course.units.length - 1) : idx;
  }, [course.units, currentUnit, completedLessonsSet, completedSkillsSet]);

  // Direct unit route / query lookup (e.g. /app/unit/unit_03 or /app/learn?unit=3)
  const requestedUnitParam = useMemo(
    () => parseUnitParamFromRoute(currentRoute),
    [currentRoute]
  );

  const requestedUnitMatch = useMemo(() => {
    if (!requestedUnitParam) return { unit: null as Unit | null, index: -1, notFound: false };
    const normalized = requestedUnitParam.toLowerCase();
    const idx = course.units.findIndex(
      u => u.id.toLowerCase() === normalized || String(u.unitNumber) === normalized
    );
    if (idx === -1) return { unit: null, index: -1, notFound: true };
    return { unit: course.units[idx], index: idx, notFound: false };
  }, [requestedUnitParam, course.units]);

  const minUnitsToRender = Math.max(
    10,
    activeUnitIndex + 2,
    requestedUnitMatch.index >= 0 ? requestedUnitMatch.index + 1 : 0
  );
  const [renderedUnitsCount, setRenderedUnitsCount] = useState<number>(minUnitsToRender);

  useEffect(() => {
    if (renderedUnitsCount < minUnitsToRender) {
      setRenderedUnitsCount(minUnitsToRender);
    }
  }, [minUnitsToRender, renderedUnitsCount]);

  // Track manually expanded units
  const [expandedUnitIds, setExpandedUnitIds] = useState<Record<string, boolean>>({});

  useEffect(() => {
    if (requestedUnitMatch.unit) {
      const targetId = requestedUnitMatch.unit.id;
      setExpandedUnitIds(prev => (prev[targetId] ? prev : { ...prev, [targetId]: true }));
      const timer = setTimeout(() => {
        const el = document.getElementById(`unit-anchor-${targetId}`);
        if (el) {
          el.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }
      }, 120);
      return () => clearTimeout(timer);
    }
  }, [requestedUnitMatch.unit?.id]);

  const toggleUnitExpanded = (unitId: string) => {
    setExpandedUnitIds(prev => {
      const currentDefault = prev[unitId];
      if (typeof currentDefault === 'boolean') {
        return { ...prev, [unitId]: !currentDefault };
      }
      const unitObj = course.units.find(u => u.id === unitId);
      const isUnitDone = unitObj ? unitObj.skills.every(isSkillDone) : false;
      const isCurrent = unitObj?.id === course.units[activeUnitIndex]?.id;
      const wasExpanded = isCurrent || !isUnitDone;
      return { ...prev, [unitId]: !wasExpanded };
    });
  };

  // Active unit stats for compact header indicator
  const activeUnit = course.units[activeUnitIndex] || course.units[0];
  const activeUnitCompletedSkills = activeUnit ? activeUnit.skills.filter(isSkillDone).length : 0;
  const activeUnitTotalSkills = activeUnit?.skills.length || 1;
  const activeUnitProgressPct = Math.round((activeUnitCompletedSkills / activeUnitTotalSkills) * 100);

  const comingSoonSet = useMemo(
    () => new Set(course.id === 'python' ? (curriculumStatus.comingSoonUnits as string[]) : []),
    [course.id]
  );

  // Mistakes count
  const unresolvedMistakesCount = (userProgress.mistakes || []).filter(m => !m.resolved).length;

  const trackBadgeLabel =
    course.id === 'cpp'
      ? 'C++ MATRIX'
      : course.id === 'java'
      ? 'JAVA MATRIX'
      : course.id === 'typescript'
      ? 'TYPESCRIPT MATRIX'
      : course.id === 'javascript-web'
      ? 'JS + WEB MATRIX'
      : 'PYTHON MATRIX';

  const scrollToCurrentNode = () => {
    if (activeUnit) {
      setExpandedUnitIds(prev => ({ ...prev, [activeUnit.id]: true }));
    }
    setTimeout(() => {
      if (currentNodeRef.current) {
        currentNodeRef.current.scrollIntoView({ behavior: 'smooth', block: 'center' });
      }
    }, 60);
  };

  return (
    <div className="learning-path-container animate-fade-in">
      <div className="learning-path-grid">
        {/* ========================================================
            LEFT COLUMN: HERO, PROGRESS, & INTERACTIVE PATH
            ======================================================== */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '24px', minWidth: 0 }}>
          {/* Direct unit not-found notice */}
          {requestedUnitMatch.notFound && requestedUnitParam && (
            <div
              role="status"
              style={{
                padding: '14px 18px',
                backgroundColor: 'var(--warning-bg)',
                border: '1px solid var(--warning-border)',
                borderRadius: 'var(--radius-lg)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
                flexWrap: 'wrap',
                gap: '12px'
              }}
            >
              <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                <Icon name="alert-triangle" size={18} style={{ color: 'var(--warning-text)', flexShrink: 0 }} />
                <span style={{ fontSize: '0.875rem', color: 'var(--text-primary)', fontWeight: 600 }}>
                  Unit &ldquo;{requestedUnitParam}&rdquo; was not found in {course.title}. Showing your active path instead.
                </span>
              </div>
              <Button variant="secondary" size="sm" onClick={() => navigateTo('/app/learn')}>
                Clear Filter
              </Button>
            </div>
          )}

          {/* A. PAGE HEADING & SUBTITLE */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: '6px' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '10px', flexWrap: 'wrap' }}>
              <h1
                style={{
                  fontFamily: 'var(--font-display)',
                  fontSize: 'clamp(1.5rem, 3vw, 1.875rem)',
                  fontWeight: 800,
                  color: 'var(--text-primary)',
                  letterSpacing: '-0.02em',
                  margin: 0
                }}
              >
                Your Learning Path
              </h1>
              <Badge variant="brand" size="sm">
                {trackBadgeLabel}
              </Badge>
            </div>
            <p
              style={{
                fontSize: '0.9375rem',
                color: 'var(--text-secondary)',
                lineHeight: 1.5,
                margin: 0,
                maxWidth: '720px'
              }}
            >
              {course.id === 'cpp'
                ? 'Master C++20 memory/RAII, templates, STL, systems concurrency, data structures, and Competitive Programming.'
                : course.id === 'java'
                ? 'Master Java & JVM foundations, OOP, Collections, Streams, Concurrency, DSA interview prep, and Spring Boot.'
                : course.id === 'typescript'
                ? 'Master strict TypeScript, generics, mapped/conditional types, discriminated unions, React/Next.js, and Node/Prisma.'
                : course.id === 'javascript-web'
                ? 'Master JavaScript ES6+, HTML5, CSS Grid/Flexbox, DOM, React, Next.js, Node.js, and PostgreSQL.'
                : 'Master Python systems architecture, algorithmic problem solving, and interactive debugging through structured micro-lessons.'}
            </p>
            <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginTop: '8px', flexWrap: 'wrap' }} role="group" aria-label="Course Tracks">
              {[
                { id: 'python', label: 'Python Career Track', icon: 'terminal' },
                { id: 'javascript-web', label: 'JavaScript & Web Dev', icon: 'world' },
                { id: 'typescript', label: 'TypeScript Engineering', icon: 'code' },
                { id: 'java', label: 'Java Engineering', icon: 'cpu' },
                { id: 'cpp', label: 'C++ & Competitive Prog', icon: 'cpu' },
              ].map((track) => {
                const active = (course.id || 'python') === track.id;
                return (
                  <button
                    key={track.id}
                    type="button"
                    aria-pressed={active}
                    onClick={() => switchCourse(track.id)}
                    style={{
                      display: 'inline-flex',
                      alignItems: 'center',
                      gap: '6px',
                      padding: '7px 14px',
                      borderRadius: 'var(--radius-full)',
                      fontSize: '0.8125rem',
                      fontWeight: 700,
                      cursor: 'pointer',
                      border: active ? '1.5px solid var(--brand-primary)' : '1px solid var(--border-default)',
                      backgroundColor: active ? 'var(--brand-light)' : 'var(--bg-surface)',
                      color: active ? 'var(--brand-primary)' : 'var(--text-secondary)',
                      transition: 'all var(--transition-fast)'
                    }}
                  >
                    <Icon name={track.icon} size={14} />
                    {track.label}
                  </button>
                );
              })}
            </div>
          </div>

          {/* B. PROMINENT CURRENT-LESSON CARD (HERO) */}
          {isCourseCompleted ? (
            <div
              className="card-plate animate-slide-up learning-path-hero-card"
              style={{
                backgroundColor: 'var(--bg-surface)',
                border: '1.5px solid var(--success-border)',
                borderLeft: '5px solid var(--success-solid)',
                borderRadius: 'var(--radius-xl)',
                boxShadow: 'var(--shadow-sm)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
                flexWrap: 'wrap',
                gap: '20px'
              }}
            >
              <div style={{ display: 'flex', alignItems: 'center', gap: '18px', minWidth: 0, flex: '1 1 260px' }}>
                <div
                  style={{
                    width: '54px',
                    height: '54px',
                    borderRadius: 'var(--radius-lg)',
                    backgroundColor: 'var(--success-bg)',
                    border: '1.5px solid var(--success-border)',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    color: 'var(--success-text)',
                    flexShrink: 0
                  }}
                >
                  <Icon name="trophy" size={30} stroke={2.4} />
                </div>

                <div style={{ minWidth: 0 }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '4px', flexWrap: 'wrap' }}>
                    <span
                      style={{
                        fontFamily: 'var(--font-mono)',
                        fontSize: '0.75rem',
                        fontWeight: 700,
                        textTransform: 'uppercase',
                        letterSpacing: '0.06em',
                        color: 'var(--success-text)'
                      }}
                    >
                      COURSE COMPLETED • ALL {course.units.length} UNITS MASTERED
                    </span>
                    <Badge variant="success" size="sm">100% Complete</Badge>
                  </div>

                  <h2
                    style={{
                      fontFamily: 'var(--font-display)',
                      fontSize: 'clamp(1.2rem, 2.4vw, 1.45rem)',
                      fontWeight: 800,
                      color: 'var(--text-primary)',
                      margin: '0 0 6px 0',
                      lineHeight: 1.3
                    }}
                  >
                    {course.title} Completed!
                  </h2>

                  <p style={{ margin: 0, fontSize: '0.875rem', color: 'var(--text-secondary)', lineHeight: 1.5, maxWidth: '640px' }}>
                    You have completed all {courseSummary.totalLessons} lessons across {course.units.length} units in {course.title}. Keep building in the Playground or review concepts in Fix-It Lab.
                  </p>
                </div>
              </div>

              <div style={{ display: 'flex', gap: '12px', flexWrap: 'wrap' }}>
                <Button
                  variant="primary"
                  size="lg"
                  onClick={() => navigateTo('/app/practice')}
                  icon={<Icon name="terminal" size={18} fill="var(--text-on-brand)" />}
                  iconPosition="left"
                  style={{ fontWeight: 700, padding: '12px 24px' }}
                >
                  Practice Sandbox
                </Button>
                <Button
                  variant="secondary"
                  size="lg"
                  onClick={() => navigateTo('/app/review')}
                  icon={<Icon name="tool" size={18} />}
                  iconPosition="left"
                  style={{ fontWeight: 700, padding: '12px 20px' }}
                >
                  Fix-It Lab
                </Button>
              </div>
            </div>
          ) : (
            <div
              className="card-plate animate-slide-up learning-path-hero-card"
              style={{
                backgroundColor: 'var(--bg-surface)',
                border: '1.5px solid var(--border-default)',
                borderLeft: '5px solid var(--brand-primary)',
                borderRadius: 'var(--radius-xl)',
                boxShadow: 'var(--shadow-sm)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
                flexWrap: 'wrap',
                gap: '20px'
              }}
            >
              <div style={{ display: 'flex', alignItems: 'center', gap: '16px', minWidth: 0, flex: '1 1 260px' }}>
                <div
                  style={{
                    width: '52px',
                    height: '52px',
                    borderRadius: 'var(--radius-lg)',
                    backgroundColor: 'var(--brand-light)',
                    border: '1.5px solid var(--brand-border)',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    color: 'var(--brand-primary)',
                    flexShrink: 0
                  }}
                >
                  <Icon name={currentSkill?.iconName || 'code'} size={26} />
                </div>

                <div style={{ minWidth: 0 }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '4px', flexWrap: 'wrap' }}>
                    <span
                      style={{
                        fontFamily: 'var(--font-mono)',
                        fontSize: '0.75rem',
                        fontWeight: 700,
                        textTransform: 'uppercase',
                        letterSpacing: '0.06em',
                        color: 'var(--brand-primary)'
                      }}
                    >
                      CURRENT LESSON • UNIT {currentUnit?.unitNumber || 1} {currentUnit?.title.replace(/^Unit \d+:\s*/i, '').toUpperCase()}
                    </span>
                    <Badge variant="brand" size="sm">
                      Mastery {currentSkill ? (userProgress.skillMastery[currentSkill.id] || 0) : 0}/5
                    </Badge>
                  </div>

                  <h2
                    style={{
                      fontFamily: 'var(--font-display)',
                      fontSize: 'clamp(1.15rem, 2.3vw, 1.35rem)',
                      fontWeight: 800,
                      color: 'var(--text-primary)',
                      margin: '0 0 6px 0',
                      lineHeight: 1.3
                    }}
                  >
                    {currentSkill?.title && nextLesson.title && currentSkill.title.toLowerCase() !== nextLesson.title.toLowerCase()
                      ? `${currentSkill.title}: ${nextLesson.title}`
                      : nextLesson.title}
                  </h2>

                  <div
                    style={{
                      display: 'flex',
                      alignItems: 'center',
                      gap: '10px',
                      flexWrap: 'wrap',
                      fontSize: '0.8125rem',
                      color: 'var(--text-secondary)'
                    }}
                  >
                    <span style={{ display: 'inline-flex', alignItems: 'center', gap: '4px' }}>
                      <Icon name="clock" size={14} />
                      ~{nextLesson.estimatedMinutes || 6} min session
                    </span>
                    {continueTarget.isResumed && (
                      <>
                        <span>•</span>
                        <span style={{ color: 'var(--brand-primary)', fontWeight: 600 }}>
                          Step {continueTarget.currentStepIndex + 1} of {continueTarget.totalSteps} ({continueTarget.lessonProgressPct}%)
                        </span>
                      </>
                    )}
                    <span>•</span>
                    <span style={{ color: 'var(--brand-primary)', fontWeight: 600 }}>+{nextLesson.xpReward || 25} XP</span>
                  </div>
                </div>
              </div>

              <div style={{ display: 'flex', alignItems: 'center', gap: '10px', flexWrap: 'wrap' }}>
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={scrollToCurrentNode}
                  title="Scroll to current node on the path"
                >
                  Locate on Path
                </Button>
                <Button
                  variant="primary"
                  size="lg"
                  onClick={() => startLesson(nextLesson.id)}
                  icon={<Icon name="player-play" size={18} fill="var(--text-on-brand)" />}
                  iconPosition="left"
                  style={{ fontWeight: 700, padding: '12px 24px', flexShrink: 0 }}
                >
                  {continueTarget.completedLessonsInCourse === 0 && !continueTarget.isResumed
                    ? 'Start Learning'
                    : 'Continue Learning'}
                </Button>
              </div>
            </div>
          )}

          {/* C. COMPACT CURRENT-UNIT PROGRESS SECTION */}
          {activeUnit && (
            <div
              style={{
                padding: '14px 20px',
                backgroundColor: 'var(--bg-surface-subtle)',
                border: '1px solid var(--border-default)',
                borderRadius: 'var(--radius-lg)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
                gap: '16px',
                flexWrap: 'wrap'
              }}
            >
              <div style={{ display: 'flex', alignItems: 'center', gap: '10px', flexWrap: 'wrap' }}>
                <span
                  style={{
                    fontFamily: 'var(--font-mono)',
                    fontSize: '0.75rem',
                    fontWeight: 700,
                    color: 'var(--text-muted)',
                    textTransform: 'uppercase',
                    letterSpacing: '0.04em'
                  }}
                >
                  Current Unit Focus:
                </span>
                <span style={{ fontSize: '0.875rem', fontWeight: 700, color: 'var(--text-primary)' }}>
                  Unit {activeUnit.unitNumber}: {activeUnit.title.replace(/^Unit \d+:\s*/i, '')}
                </span>
              </div>

              <div style={{ display: 'flex', alignItems: 'center', gap: '14px', flex: 1, maxWidth: '340px', minWidth: 'min(100%, 180px)' }}>
                <div style={{ flex: 1 }}>
                  <ProgressBar progress={activeUnitProgressPct} height={6} />
                </div>
                <span
                  style={{
                    fontFamily: 'var(--font-mono)',
                    fontSize: '0.75rem',
                    fontWeight: 700,
                    color: 'var(--brand-primary)',
                    whiteSpace: 'nowrap'
                  }}
                  className="tabular-nums"
                >
                  {activeUnitCompletedSkills}/{activeUnitTotalSkills} Skills ({activeUnitProgressPct}%)
                </span>
              </div>
            </div>
          )}

          {/* D. INTERACTIVE LEARNING PATH VISUALIZATION */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: '28px' }}>
            {course.units.slice(0, renderedUnitsCount).map((unit) => {
              const completedCount = unit.skills.filter(isSkillDone).length;
              const progressPct = unit.skills.length > 0 ? Math.round((completedCount / unit.skills.length) * 100) : 0;
              const isUnitCompleted = unit.skills.length > 0 && completedCount === unit.skills.length;
              const isCurrentUnit = unit.id === course.units[activeUnitIndex]?.id && !isCourseCompleted;
              const isUnitComingSoon = comingSoonSet.has(unit.id);

              const firstUnitLessonId = unit.skills[0]?.lessons[0]?.id;
              const isUnitAvailable = !isUnitComingSoon && Boolean(
                isUnitCompleted ||
                isCurrentUnit ||
                (firstUnitLessonId && progressionService.isLessonAvailable(firstUnitLessonId, userProgress, course))
              );

              const isExpanded = expandedUnitIds[unit.id] ?? (isCurrentUnit || !isUnitCompleted);
              const stageMeta = getStageMetadata(course.id || 'python', unit.unitNumber);
              const unitLessonsTotal = unit.skills.reduce((acc, s) => acc + s.lessons.length, 0);

              const unitCheckpoint = unit.checkpoint || {
                id: `chk_${unit.id}`,
                unitId: unit.id,
                title: `Unit ${unit.unitNumber} Capstone`,
                description: unit.description,
                status: isUnitAvailable ? ('unlocked' as const) : ('locked' as const),
                xpReward: 100
              };

              return (
                <section
                  key={unit.id}
                  id={`unit-anchor-${unit.id}`}
                  className="path-unit-section"
                  style={{
                    backgroundColor: 'var(--bg-surface)',
                    border: '1.5px solid var(--border-default)',
                    borderRadius: 'var(--radius-xl)',
                    overflow: 'hidden',
                    boxShadow: 'var(--shadow-sm)',
                    transition: 'border-color var(--transition-base)'
                  }}
                  aria-label={`Unit ${unit.unitNumber}: ${unit.title}`}
                >
                  {/* Unit Header Bar */}
                  <div
                    style={{
                      padding: '18px 22px',
                      backgroundColor: isCurrentUnit ? 'var(--bg-surface-elevated)' : 'var(--bg-surface-subtle)',
                      borderBottom: isExpanded ? '1px solid var(--border-default)' : 'none',
                      borderLeft: isCurrentUnit
                        ? '5px solid var(--brand-primary)'
                        : isUnitCompleted
                        ? '5px solid var(--success-solid)'
                        : '5px solid var(--border-strong)',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'space-between',
                      flexWrap: 'wrap',
                      gap: '14px'
                    }}
                  >
                    <div style={{ flex: '1 1 220px', minWidth: 0 }}>
                      <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '4px', flexWrap: 'wrap' }}>
                        <span
                          style={{
                            fontFamily: 'var(--font-mono)',
                            fontSize: '0.75rem',
                            fontWeight: 700,
                            textTransform: 'uppercase',
                            letterSpacing: '0.06em',
                            color: isCurrentUnit
                              ? 'var(--brand-primary)'
                              : isUnitCompleted
                              ? 'var(--success-text)'
                              : 'var(--text-muted)'
                          }}
                        >
                          {isCurrentUnit ? `CURRENT UNIT • UNIT ${unit.unitNumber}` : `UNIT ${unit.unitNumber}`}
                        </span>
                        {stageMeta && (
                          <Badge variant="neutral" size="sm">
                            {stageMeta.code}: {stageMeta.title}
                          </Badge>
                        )}
                        {isUnitComingSoon ? (
                          <Badge variant="neutral" size="sm">Coming Soon</Badge>
                        ) : isUnitCompleted ? (
                          <Badge variant="success" size="sm">
                            <Icon name="check" size={11} style={{ marginRight: 3 }} />
                            Mastered
                          </Badge>
                        ) : !isUnitAvailable ? (
                          <Badge variant="outline" size="sm">
                            <Icon name="lock" size={11} style={{ marginRight: 3 }} />
                            Locked
                          </Badge>
                        ) : null}
                      </div>

                      <h3
                        style={{
                          fontFamily: 'var(--font-display)',
                          fontSize: '1.18rem',
                          fontWeight: 800,
                          color: 'var(--text-primary)',
                          margin: 0
                        }}
                      >
                        {unit.title.replace(/^Unit \d+:\s*/i, '')}
                      </h3>

                      <p style={{ fontSize: '0.8125rem', color: 'var(--text-secondary)', margin: '4px 0 0', lineHeight: 1.45 }}>
                        {unit.description || unit.subtitle}
                      </p>
                    </div>

                    <div style={{ display: 'flex', alignItems: 'center', gap: '12px', flexShrink: 0 }}>
                      <div style={{ textAlign: 'right' }}>
                        <div style={{ fontSize: '0.8125rem', fontFamily: 'var(--font-mono)', fontWeight: 700, color: 'var(--text-primary)' }} className="tabular-nums">
                          {completedCount} / {unit.skills.length} Lessons
                        </div>
                        <div style={{ fontSize: '0.72rem', color: 'var(--text-muted)' }}>
                          {isUnitCompleted
                            ? 'Unit Complete'
                            : !isUnitAvailable
                            ? `Locked (${unitLessonsTotal} lessons)`
                            : progressPct > 0
                            ? 'In Progress'
                            : 'Available'}
                        </div>
                      </div>

                      <UnitProgressRing
                        progress={progressPct}
                        color={isCurrentUnit ? 'var(--brand-primary)' : isUnitCompleted ? 'var(--success-solid)' : 'var(--border-strong)'}
                      />

                      <Button
                        variant="ghost"
                        size="sm"
                        onClick={() => toggleUnitExpanded(unit.id)}
                        icon={<Icon name={isExpanded ? 'chevron-up' : 'chevron-down'} size={16} />}
                        title={isExpanded ? 'Collapse unit roadmap' : 'Expand unit roadmap'}
                        aria-expanded={isExpanded}
                        aria-label={isExpanded ? `Collapse Unit ${unit.unitNumber}` : `Expand Unit ${unit.unitNumber}`}
                      />
                    </div>
                  </div>

                  {/* Expanded Unit Progression Path */}
                  {isExpanded && (
                    <div className="path-progression-wrap">
                      <div className="path-vertical-spine" aria-hidden="true" />

                      {unit.skills.map((skill, index) => {
                        const firstLessonId = skill.lessons[0]?.id;
                        const isCompleted = !isUnitComingSoon && isSkillDone(skill);
                        const isCurrent =
                          !isUnitComingSoon &&
                          !isCourseCompleted &&
                          skill.lessons.some(l => l.id === nextLessonId);
                        const isAvailable =
                          !isUnitComingSoon &&
                          Boolean(firstLessonId && progressionService.isLessonAvailable(firstLessonId, userProgress, course));
                        const isLocked = isUnitComingSoon || (!isCompleted && !isCurrent && !isAvailable);

                        const rawMastery = userProgress.skillMastery[skill.id];
                        const isUnassessed = isCompleted && (rawMastery === undefined || rawMastery === UNKNOWN_MASTERY_PIPS);
                        const safeRawMastery = typeof rawMastery === 'number' && rawMastery >= 0 ? rawMastery : 0;

                        const masteryRecord =
                          userProgress.skillMasteryRecords?.[skill.id] ||
                          (isCompleted && safeRawMastery > 0
                            ? {
                                pips: safeRawMastery,
                                lastPracticedAt: new Date().toISOString(),
                                halfLifeDays: masteryService.getEffectivePips({
                                  pips: safeRawMastery,
                                  lastPracticedAt: '',
                                  halfLifeDays: 14
                                }).halfLifeDays
                              }
                            : null);

                        const decayResult = masteryRecord ? masteryService.getEffectivePips(masteryRecord) : null;
                        const effectivePips = decayResult ? decayResult.effectivePips : safeRawMastery;
                        const needsReview = isCompleted && !isUnassessed && Boolean(decayResult?.needsReview);

                        // Prerequisite title from single source of truth
                        const prereqMeta = firstLessonId
                          ? progressionService.getLessonPrerequisite(firstLessonId, course)
                          : null;
                        const lockReason = isUnitComingSoon
                          ? 'Planned curriculum content'
                          : isLocked
                          ? prereqMeta
                            ? `Complete "${prereqMeta.title}" (Unit ${prereqMeta.unitNumber}) first`
                            : 'Complete preceding lesson first'
                          : undefined;

                        const isEven = index % 2 === 0;

                        let nodeBg = 'var(--bg-surface-elevated)';
                        let nodeBorder = 'var(--border-strong)';
                        let nodeIconColor = 'var(--text-secondary)';
                        let nodeShadow = 'var(--shadow-xs)';

                        if (isCompleted) {
                          nodeBg = 'var(--success-bg)';
                          nodeBorder = 'var(--success-solid)';
                          nodeIconColor = 'var(--success-text)';
                          nodeShadow = 'var(--shadow-xs)';
                        } else if (isCurrent) {
                          nodeBg = 'var(--brand-primary)';
                          nodeBorder = 'var(--brand-hover)';
                          nodeIconColor = 'var(--text-on-brand)';
                          nodeShadow = 'var(--shadow-cyan-glow)';
                        } else if (isLocked) {
                          nodeBg = 'var(--locked-bg)';
                          nodeBorder = 'var(--locked-border)';
                          nodeIconColor = 'var(--locked-text)';
                          nodeShadow = 'none';
                        }

                        if (needsReview) {
                          nodeBorder = 'var(--warning-solid)';
                          nodeShadow = '0 0 12px var(--warning-bg)';
                        }

                        const handleNodeOrCardClick = () => {
                          setPreviewState({
                            skill,
                            isLocked,
                            isCompleted,
                            isCurrent,
                            lockReason,
                            masteryPips: isUnassessed ? UNKNOWN_MASTERY_PIPS : effectivePips,
                            isComingSoon: isUnitComingSoon,
                            needsReview,
                            initialPips: decayResult?.initialPips || safeRawMastery,
                            daysSincePractice: decayResult?.daysSincePractice || 0,
                            decayExplanation: decayResult
                              ? masteryService.formatDecayExplanation(
                                  effectivePips,
                                  decayResult.initialPips,
                                  decayResult.daysSincePractice
                                )
                              : undefined
                          });
                        };

                        const estMinutes = skill.lessons.reduce((acc, l) => acc + (l.estimatedMinutes || 4), 0);
                        const statusLabel = isUnitComingSoon
                          ? 'Coming Soon'
                          : isCompleted
                          ? 'Completed'
                          : isCurrent
                          ? 'Current'
                          : isLocked
                          ? 'Locked'
                          : 'Available';

                        const CardElement = (
                          <div
                            className={`path-lesson-card ${isCurrent ? 'is-current' : ''} ${isCompleted ? 'is-completed' : ''} ${isLocked ? 'is-locked' : ''}`}
                          >
                            <div
                              onClick={handleNodeOrCardClick}
                              role="button"
                              tabIndex={0}
                              onKeyDown={(e) => {
                                if (e.key === 'Enter' || e.key === ' ') {
                                  e.preventDefault();
                                  handleNodeOrCardClick();
                                }
                              }}
                              aria-label={`Lesson ${unit.unitNumber}.${index + 1}: ${skill.title} — ${statusLabel}${lockReason ? ` (${lockReason})` : ''}`}
                              style={{ display: 'flex', flexDirection: 'column', gap: '6px', cursor: 'pointer', outline: 'none' }}
                            >
                              <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: '8px' }}>
                                <span
                                  style={{
                                    fontFamily: 'var(--font-mono)',
                                    fontSize: '0.6875rem',
                                    fontWeight: 700,
                                    color: isCurrent ? 'var(--brand-primary)' : 'var(--text-muted)',
                                    letterSpacing: '0.04em'
                                  }}
                                >
                                  Lesson {unit.unitNumber}.{index + 1}
                                </span>

                                <div>
                                  {isUnitComingSoon ? (
                                    <Badge variant="neutral" size="sm">Coming Soon</Badge>
                                  ) : needsReview ? (
                                    <span style={{ fontSize: '0.6875rem', fontWeight: 700, color: 'var(--warning-text)', display: 'inline-flex', alignItems: 'center', gap: '3px' }}>
                                      <Icon name="refresh" size={11} />
                                      Needs Review
                                    </span>
                                  ) : isCompleted ? (
                                    <span style={{ fontSize: '0.6875rem', fontWeight: 700, color: 'var(--success-text)', display: 'inline-flex', alignItems: 'center', gap: '3px' }}>
                                      <Icon name="check" size={12} stroke={2.5} />
                                      Completed
                                    </span>
                                  ) : isCurrent ? (
                                    <span style={{ fontSize: '0.6875rem', fontWeight: 800, color: 'var(--brand-primary)', display: 'inline-flex', alignItems: 'center', gap: '4px' }}>
                                      <span style={{ width: 6, height: 6, borderRadius: '50%', backgroundColor: 'var(--brand-primary)' }} />
                                      Current
                                    </span>
                                  ) : isLocked ? (
                                    <span style={{ fontSize: '0.6875rem', fontWeight: 600, color: 'var(--text-muted)', display: 'inline-flex', alignItems: 'center', gap: '3px' }}>
                                      <Icon name="lock" size={11} />
                                      Locked
                                    </span>
                                  ) : (
                                    <span style={{ fontSize: '0.6875rem', fontWeight: 700, color: 'var(--brand-primary)' }}>
                                      Available
                                    </span>
                                  )}
                                </div>
                              </div>

                              <div
                                style={{
                                  fontFamily: 'var(--font-display)',
                                  fontSize: '0.9375rem',
                                  fontWeight: 700,
                                  color: isLocked ? 'var(--text-secondary)' : 'var(--text-primary)',
                                  lineHeight: 1.35
                                }}
                              >
                                {skill.title}
                              </div>

                              {isLocked && lockReason ? (
                                <div style={{ fontSize: '0.75rem', color: 'var(--text-muted)', lineHeight: 1.35 }}>
                                  {lockReason}
                                </div>
                              ) : skill.lessons[0]?.description ? (
                                <div style={{ fontSize: '0.75rem', color: 'var(--text-secondary)', lineHeight: 1.35 }}>
                                  {skill.lessons[0].description}
                                </div>
                              ) : null}
                            </div>

                            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: '8px', marginTop: '2px' }}>
                              <span style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>
                                ~{estMinutes} min · +{skill.lessons[0]?.xpReward || 25} XP
                              </span>

                              {!isLocked && !isUnassessed && (
                                <MasteryDots
                                  pips={effectivePips}
                                  skillTitle={skill.title}
                                  onClick={(e) => {
                                    e.stopPropagation();
                                    const expl = masteryService.formatPipsExplanation(
                                      effectivePips,
                                      effectivePips === 5 ? 10 : effectivePips >= 3 ? 7 : 4,
                                      10,
                                      effectivePips >= 4 ? 0 : 2,
                                      effectivePips >= 4 ? 0 : 1
                                    );
                                    setPipDetailModal({ skillTitle: skill.title, explanation: expl });
                                  }}
                                />
                              )}
                              {!isLocked && isUnassessed && (
                                <span style={{ fontSize: '0.6875rem', fontFamily: 'var(--font-mono)', color: 'var(--text-muted)' }}>
                                  Unassessed
                                </span>
                              )}
                            </div>

                            {isCurrent && (
                              <button
                                type="button"
                                onClick={handleNodeOrCardClick}
                                style={{
                                  display: 'flex',
                                  alignItems: 'center',
                                  justifyContent: 'flex-end',
                                  marginTop: '4px',
                                  background: 'none',
                                  border: 'none',
                                  padding: 0,
                                  cursor: 'pointer',
                                  fontSize: '0.75rem',
                                  fontWeight: 700,
                                  color: 'var(--brand-primary)',
                                  gap: '4px'
                                }}
                              >
                                {continueTarget.isResumed ? 'Resume Lesson' : 'Start Lesson'} <Icon name="arrow-right" size={13} />
                              </button>
                            )}
                          </div>
                        );

                        return (
                          <div key={skill.id} className="path-step-row">
                            {isEven ? (
                              <div className="path-card-left">{CardElement}</div>
                            ) : (
                              <div className="path-spacer" />
                            )}

                            <div className="path-node-center">
                              <button
                                ref={isCurrent ? currentNodeRef : undefined}
                                type="button"
                                className={`path-node-btn ${isCurrent ? 'is-current' : ''}`}
                                onClick={handleNodeOrCardClick}
                                style={{
                                  backgroundColor: nodeBg,
                                  borderColor: nodeBorder,
                                  color: nodeIconColor,
                                  boxShadow: nodeShadow
                                }}
                                aria-label={`Lesson ${unit.unitNumber}.${index + 1}: ${skill.title} (${statusLabel})`}
                                title={isLocked ? `Locked: ${lockReason}` : `${skill.title} (${statusLabel})`}
                              >
                                {isCompleted ? (
                                  <Icon name="check" size={26} stroke={2.8} />
                                ) : isLocked ? (
                                  <Icon name="lock" size={20} />
                                ) : (
                                  <Icon name={skill.iconName || 'code'} size={24} stroke={2.2} />
                                )}

                                {isCurrent && (
                                  <span
                                    style={{
                                      position: 'absolute',
                                      top: '-20px',
                                      backgroundColor: 'var(--brand-primary)',
                                      color: 'var(--text-on-brand)',
                                      fontFamily: 'var(--font-mono)',
                                      fontSize: '0.625rem',
                                      fontWeight: 800,
                                      padding: '2px 8px',
                                      borderRadius: 'var(--radius-full)',
                                      letterSpacing: '0.06em',
                                      whiteSpace: 'nowrap',
                                      boxShadow: 'var(--tactile-primary)'
                                    }}
                                  >
                                    CURRENT
                                  </span>
                                )}
                              </button>
                            </div>

                            {isEven ? (
                              <div className="path-spacer" />
                            ) : (
                              <div className="path-card-right">{CardElement}</div>
                            )}
                          </div>
                        );
                      })}

                      {/* Unit Capstone Milestone Node */}
                      <div className="path-step-row" style={{ marginTop: '16px', marginBottom: 0 }}>
                        <div className="path-spacer" />

                        <div className="path-node-center">
                          <button
                            type="button"
                            onClick={() => setActiveCapstoneUnit(unit)}
                            className="path-node-btn"
                            style={{
                              width: '64px',
                              height: '64px',
                              backgroundColor: isUnitCompleted ? 'var(--success-bg)' : 'var(--bg-surface-elevated)',
                              borderColor: isUnitCompleted ? 'var(--success-solid)' : 'var(--border-strong)',
                              color: isUnitCompleted ? 'var(--success-text)' : 'var(--text-secondary)',
                              boxShadow: isUnitCompleted ? 'var(--shadow-sm)' : 'var(--shadow-xs)'
                            }}
                            title={`Unit ${unit.unitNumber} Capstone: ${unitCheckpoint.title}`}
                            aria-label={`Unit ${unit.unitNumber} Capstone Milestone: ${unitCheckpoint.title}`}
                          >
                            <Icon name={isUnitCompleted ? 'trophy' : 'award'} size={28} stroke={2.4} />
                          </button>
                        </div>

                        <div className="path-card-right">
                          <div
                            className="path-lesson-card"
                            onClick={() => setActiveCapstoneUnit(unit)}
                            role="button"
                            tabIndex={0}
                            onKeyDown={(e) => {
                              if (e.key === 'Enter' || e.key === ' ') {
                                e.preventDefault();
                                setActiveCapstoneUnit(unit);
                              }
                            }}
                            aria-label={`Unit ${unit.unitNumber} Capstone Milestone: ${unitCheckpoint.title}`}
                            style={{
                              borderColor: isUnitCompleted ? 'var(--success-border)' : 'var(--border-default)',
                              backgroundColor: 'var(--bg-surface)'
                            }}
                          >
                            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: '8px' }}>
                              <Badge variant={isUnitCompleted ? 'success' : 'neutral'} size="sm">
                                CAPSTONE MILESTONE
                              </Badge>
                              <span style={{ fontSize: '0.75rem', fontWeight: 700, color: 'var(--brand-primary)' }}>
                                +{unitCheckpoint.xpReward} XP
                              </span>
                            </div>

                            <div style={{ fontFamily: 'var(--font-display)', fontSize: '0.9375rem', fontWeight: 800, color: 'var(--text-primary)' }}>
                              {unitCheckpoint.title}
                            </div>

                            <div style={{ fontSize: '0.75rem', color: 'var(--text-secondary)', lineHeight: 1.35 }}>
                              Synthesizes all {unit.skills.length} concepts in Unit {unit.unitNumber}.
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                  )}
                </section>
              );
            })}

            {renderedUnitsCount < course.units.length && (
              <div style={{ display: 'flex', justifyContent: 'center', padding: '8px 0 24px' }}>
                <Button
                  variant="secondary"
                  size="md"
                  onClick={() => setRenderedUnitsCount(prev => Math.min(course.units.length, prev + 10))}
                  icon={<Icon name="chevron-down" size={16} />}
                  iconPosition="right"
                >
                  Show More Units ({renderedUnitsCount} of {course.units.length} Displayed)
                </Button>
              </div>
            )}

            {/* End of Course Completion Milestone Banner */}
            {isCourseCompleted && (
              <div
                className="animate-pop-in"
                style={{
                  padding: '32px 24px',
                  backgroundColor: 'var(--bg-surface)',
                  border: '2px solid var(--success-solid)',
                  borderRadius: 'var(--radius-2xl)',
                  textAlign: 'center',
                  marginTop: '16px',
                  boxShadow: 'var(--shadow-md)'
                }}
              >
                <div
                  style={{
                    width: '64px',
                    height: '64px',
                    borderRadius: '50%',
                    backgroundColor: 'var(--success-bg)',
                    border: '2px solid var(--success-border)',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    margin: '0 auto 16px',
                    color: 'var(--success-text)'
                  }}
                >
                  <Icon name="trophy" size={34} stroke={2.4} />
                </div>
                <div style={{ display: 'flex', justifyContent: 'center', gap: '8px', marginBottom: '8px', flexWrap: 'wrap' }}>
                  <Badge variant="success" size="md">TRACK GRADUATION</Badge>
                  <Badge variant="brand" size="md">{trackBadgeLabel}</Badge>
                </div>
                <h3
                  style={{
                    fontSize: '1.65rem',
                    fontWeight: 800,
                    margin: '0 0 8px',
                    color: 'var(--text-primary)',
                    fontFamily: 'var(--font-display)'
                  }}
                >
                  Full Curriculum Completed!
                </h3>
                <p
                  style={{
                    fontSize: '0.95rem',
                    color: 'var(--text-secondary)',
                    maxWidth: '540px',
                    margin: '0 auto 24px',
                    lineHeight: 1.6
                  }}
                >
                  You have finished all {course.units.length} units of {course.title}. Your progress stands at {userProgress.totalXp.toLocaleString()} XP and a {streakState.currentStreak}-day streak.
                </p>
                <div style={{ display: 'flex', justifyContent: 'center', gap: '14px', flexWrap: 'wrap' }}>
                  <Button
                    variant="primary"
                    size="md"
                    onClick={() => navigateTo('/app/practice')}
                    icon={<Icon name="terminal" size={16} fill="var(--text-on-brand)" />}
                  >
                    Open Practice Sandbox
                  </Button>
                  <Button
                    variant="secondary"
                    size="md"
                    onClick={() => navigateTo('/app/profile')}
                    icon={<Icon name="user" size={16} />}
                  >
                    View Profile & Badges
                  </Button>
                </div>
              </div>
            )}
          </div>
        </div>

        {/* ========================================================
            RIGHT COLUMN: SECONDARY COMPANION DOCK
            ======================================================== */}
        <div
          style={{
            display: 'flex',
            flexDirection: 'column',
            gap: '20px',
            position: 'sticky',
            top: 'calc(var(--topbar-height) + 24px)'
          }}
          className="desktop-only"
        >
          {/* 1. SKILL MASTERY & CONCEPT REVIEW */}
          <div
            className="card-plate"
            style={{
              padding: '20px',
              backgroundColor: 'var(--bg-surface)',
              border: '1.5px solid var(--border-default)',
              borderRadius: 'var(--radius-xl)',
              boxShadow: 'var(--shadow-xs)'
            }}
          >
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '12px' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                <div
                  style={{
                    width: '36px',
                    height: '36px',
                    borderRadius: 'var(--radius-md)',
                    backgroundColor: 'var(--brand-light)',
                    color: 'var(--brand-primary)',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    border: '1px solid var(--brand-border)'
                  }}
                >
                  <Icon name="brain" size={20} stroke={2.2} />
                </div>
                <div>
                  <div style={{ fontFamily: 'var(--font-display)', fontWeight: 800, fontSize: '0.9375rem', color: 'var(--text-primary)' }}>
                    Skill Mastery
                  </div>
                  <div style={{ fontSize: '0.72rem', color: 'var(--text-muted)' }}>
                    Active Knowledge Retention
                  </div>
                </div>
              </div>

              {unresolvedMistakesCount > 0 ? (
                <Badge variant="error" size="sm">
                  {unresolvedMistakesCount} to review
                </Badge>
              ) : (
                <Badge variant="success" size="sm">
                  All clear
                </Badge>
              )}
            </div>

            <p style={{ fontSize: '0.8125rem', color: 'var(--text-secondary)', lineHeight: 1.5, margin: '0 0 16px' }}>
              {unresolvedMistakesCount > 0
                ? `You have ${unresolvedMistakesCount} unresolved misconception${unresolvedMistakesCount > 1 ? 's' : ''} in your Mistake Bank. Practice them to retain understanding.`
                : 'Zero unresolved misconceptions. Strengthen your skills through targeted coding drills.'}
            </p>

            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '8px' }}>
              <Button
                variant="secondary"
                size="sm"
                fullWidth
                onClick={() => navigateTo('/app/practice?tab=challenges')}
                icon={<Icon name="barbell" size={14} />}
              >
                Challenges
              </Button>
              <Button
                variant="secondary"
                size="sm"
                fullWidth
                onClick={() => navigateTo('/app/review')}
                icon={<Icon name="history" size={14} />}
              >
                Mistake Bank
              </Button>
            </div>
          </div>

          {/* 2. DAILY LEARNING GOALS (Single Source of Truth) */}
          <div
            className="card-plate"
            style={{
              padding: '20px',
              backgroundColor: 'var(--bg-surface)',
              border: '1.5px solid var(--border-default)',
              borderRadius: 'var(--radius-xl)',
              boxShadow: 'var(--shadow-xs)'
            }}
          >
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '16px' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                <Icon name="target" size={18} style={{ color: 'var(--brand-primary)' }} />
                <span style={{ fontFamily: 'var(--font-display)', fontWeight: 800, fontSize: '0.9375rem', color: 'var(--text-primary)' }}>
                  Daily Learning Goals
                </span>
              </div>
              <Badge variant={dailyGoalState.isCompleted ? 'success' : 'brand'} size="xs">
                {dailyGoalState.isCompleted ? 'Done' : 'Active'}
              </Badge>
            </div>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '14px' }}>
              <div>
                <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.8125rem', fontWeight: 600, marginBottom: '6px' }}>
                  <span style={{ color: 'var(--text-secondary)' }}>Daily XP Target</span>
                  <span style={{ fontFamily: 'var(--font-mono)', fontWeight: 700, color: 'var(--brand-primary)' }} className="tabular-nums">
                    {dailyGoalState.xpEarned} / {dailyGoalState.xpTarget} XP
                  </span>
                </div>
                <ProgressBar progress={dailyGoalState.percentage} height={6} />
              </div>

              <div>
                <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.8125rem', fontWeight: 600, marginBottom: '6px' }}>
                  <span style={{ color: 'var(--text-secondary)' }}>Learning Streak</span>
                  <span style={{ fontFamily: 'var(--font-mono)', fontWeight: 700, color: streakState.currentStreak > 0 ? 'var(--brand-primary)' : 'var(--text-muted)' }} className="tabular-nums">
                    {streakState.currentStreak} {streakState.currentStreak === 1 ? 'Day' : 'Days'} · {streakState.practicedToday ? 'Active today' : 'Pending today'}
                  </span>
                </div>
                <ProgressBar progress={streakState.practicedToday ? 100 : 0} height={6} color="var(--brand-primary)" />
              </div>

              <div>
                <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.8125rem', fontWeight: 600, marginBottom: '6px' }}>
                  <span style={{ color: 'var(--text-secondary)' }}>Track Progress</span>
                  <span style={{ fontFamily: 'var(--font-mono)', fontWeight: 700, color: 'var(--success-text)' }} className="tabular-nums">
                    {courseSummary.completedLessons} / {courseSummary.totalLessons} Lessons
                  </span>
                </div>
                <ProgressBar progress={courseSummary.lessonsPct} height={6} color="var(--success-solid)" />
              </div>
            </div>
          </div>

          {/* 3. PROJECTS SHORTCUT */}
          <div
            className="card-plate card-plate-interactive"
            onClick={() => navigateTo('/app/projects')}
            role="button"
            tabIndex={0}
            onKeyDown={(e) => {
              if (e.key === 'Enter' || e.key === ' ') {
                e.preventDefault();
                navigateTo('/app/projects');
              }
            }}
            aria-label="Open Portfolio Projects"
            style={{
              padding: '18px 20px',
              backgroundColor: 'var(--bg-surface)',
              border: '1.5px solid var(--border-default)',
              borderRadius: 'var(--radius-xl)',
              boxShadow: 'var(--shadow-xs)',
              cursor: 'pointer'
            }}
          >
            <div style={{ display: 'flex', alignItems: 'center', gap: '14px' }}>
              <div
                style={{
                  width: '40px',
                  height: '40px',
                  borderRadius: 'var(--radius-md)',
                  backgroundColor: 'var(--bg-surface-elevated)',
                  border: '1px solid var(--border-strong)',
                  color: 'var(--brand-primary)',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  flexShrink: 0
                }}
              >
                <Icon name="code" size={20} stroke={2.4} />
              </div>
              <div style={{ flex: 1, minWidth: 0 }}>
                <div style={{ fontFamily: 'var(--font-display)', fontWeight: 800, fontSize: '0.9rem', color: 'var(--text-primary)' }}>
                  Portfolio Projects
                </div>
                <div style={{ fontSize: '0.78rem', color: 'var(--text-secondary)', marginTop: '2px', lineHeight: 1.35 }}>
                  Guided hands-on software projects from CLI tools to full-stack apps.
                </div>
              </div>
              <Icon name="arrow-right" size={16} style={{ color: 'var(--brand-primary)', flexShrink: 0 }} />
            </div>
          </div>
        </div>
      </div>

      {/* ========================================================
          2. SKILL PREVIEW MODAL (Accessible Dialog)
          ======================================================== */}
      {previewState && (
        <Modal
          isOpen={Boolean(previewState)}
          onClose={() => setPreviewState(null)}
          title={previewState.skill.title}
          size="md"
          footer={
            <div style={{ display: 'flex', justifyContent: 'flex-end', gap: '10px', flexWrap: 'wrap' }}>
              <Button variant="secondary" size="md" onClick={() => setPreviewState(null)}>
                Close
              </Button>

              {previewState.needsReview && !previewState.isLocked && !previewState.isComingSoon && (
                <Button
                  variant="primary"
                  size="md"
                  onClick={() => {
                    refreshSkillMastery(previewState.skill.id);
                    setPreviewState(null);
                  }}
                  icon={<Icon name="sparkles" size={16} />}
                >
                  Quick Refresh (+15 XP)
                </Button>
              )}

              {!previewState.isLocked && !previewState.isComingSoon && (
                <Button
                  variant={previewState.isCompleted && !previewState.needsReview ? 'secondary' : 'primary'}
                  size="md"
                  onClick={() => {
                    const lessonToRun = previewState.skill.lessons[0] || nextLesson;
                    setPreviewState(null);
                    startLesson(lessonToRun.id);
                  }}
                  icon={<Icon name={previewState.isCompleted ? 'refresh' : 'player-play'} size={16} />}
                >
                  {previewState.isCompleted ? 'Replay Lesson' : previewState.isCurrent ? 'Continue Lesson' : 'Start Lesson'}
                </Button>
              )}
            </div>
          }
        >
          <div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '12px', marginBottom: '14px', flexWrap: 'wrap' }}>
              <div
                style={{
                  width: '44px',
                  height: '44px',
                  borderRadius: 'var(--radius-lg)',
                  backgroundColor: previewState.isCompleted
                    ? 'var(--success-bg)'
                    : previewState.isLocked
                    ? 'var(--locked-bg)'
                    : 'var(--brand-light)',
                  border: `1.5px solid ${
                    previewState.isCompleted
                      ? 'var(--success-border)'
                      : previewState.isLocked
                      ? 'var(--locked-border)'
                      : 'var(--brand-border)'
                  }`,
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  color: previewState.isCompleted
                    ? 'var(--success-text)'
                    : previewState.isLocked
                    ? 'var(--locked-text)'
                    : 'var(--brand-primary)',
                  flexShrink: 0
                }}
              >
                <Icon name={previewState.skill.iconName || 'code'} size={22} />
              </div>

              <div style={{ display: 'flex', alignItems: 'center', gap: '8px', flexWrap: 'wrap' }}>
                {previewState.isComingSoon ? (
                  <Badge variant="neutral" size="sm">Coming Soon</Badge>
                ) : previewState.isLocked ? (
                  <Badge variant="neutral" size="sm">
                    <Icon name="lock" size={12} style={{ marginRight: 4 }} />
                    Locked
                  </Badge>
                ) : previewState.needsReview ? (
                  <Badge variant="warning" size="sm">
                    <Icon name="refresh" size={12} style={{ marginRight: 4 }} />
                    Needs Review
                  </Badge>
                ) : previewState.isCompleted ? (
                  <Badge variant="success" size="sm">
                    <Icon name="check" size={12} style={{ marginRight: 4 }} />
                    Completed
                  </Badge>
                ) : previewState.isCurrent ? (
                  <Badge variant="brand" size="sm">Current Lesson</Badge>
                ) : (
                  <Badge variant="brand" size="sm">Available</Badge>
                )}

                {!previewState.isLocked && (
                  <button
                    type="button"
                    onClick={() => {
                      if (previewState.masteryPips === UNKNOWN_MASTERY_PIPS) return;
                      const expl = masteryService.formatPipsExplanation(
                        previewState.masteryPips,
                        previewState.masteryPips === 5 ? 10 : previewState.masteryPips >= 3 ? 7 : 4,
                        10,
                        previewState.masteryPips >= 4 ? 0 : 2,
                        previewState.masteryPips >= 4 ? 0 : 1
                      );
                      setPipDetailModal({ skillTitle: previewState.skill.title, explanation: expl });
                    }}
                    style={{
                      background: 'none',
                      border: 'none',
                      padding: 0,
                      cursor: previewState.masteryPips === UNKNOWN_MASTERY_PIPS ? 'default' : 'pointer',
                      fontSize: '0.8125rem',
                      fontWeight: 700,
                      color: 'var(--brand-primary)',
                      display: 'inline-flex',
                      alignItems: 'center',
                      gap: '4px'
                    }}
                  >
                    {previewState.masteryPips === UNKNOWN_MASTERY_PIPS
                      ? UNKNOWN_MASTERY_LABEL
                      : `Mastery ${previewState.masteryPips}/5`}
                    {previewState.masteryPips !== UNKNOWN_MASTERY_PIPS && <Icon name="help-circle" size={13} />}
                  </button>
                )}
              </div>
            </div>

            <p style={{ fontSize: '0.875rem', color: 'var(--text-secondary)', lineHeight: 1.55, marginBottom: '16px' }}>
              {previewState.skill.description || 'Master fundamental concepts through interactive exercises.'}
            </p>

            {previewState.needsReview && (
              <div
                style={{
                  padding: '12px 14px',
                  backgroundColor: 'var(--warning-bg)',
                  border: '1px solid var(--warning-border)',
                  borderRadius: 'var(--radius-md)',
                  marginBottom: '16px',
                  display: 'flex',
                  alignItems: 'center',
                  gap: '12px'
                }}
              >
                <Icon name="refresh" size={20} style={{ color: 'var(--warning-text)', flexShrink: 0 }} />
                <div style={{ flex: 1 }}>
                  <div style={{ fontWeight: 800, fontSize: '0.84rem', color: 'var(--warning-text)' }}>
                    Needs Review ({previewState.masteryPips}/{previewState.initialPips || 5} pips)
                  </div>
                  <div style={{ fontSize: '0.78rem', color: 'var(--text-secondary)', marginTop: '2px' }}>
                    {previewState.decayExplanation || 'Quickly refresh this skill to reinforce long-term retention.'}
                  </div>
                </div>
              </div>
            )}

            <div style={{ display: 'flex', gap: '12px', marginBottom: '18px', flexWrap: 'wrap' }}>
              <div style={{ flex: 1, minWidth: '120px', padding: '10px 14px', backgroundColor: 'var(--bg-surface-subtle)', borderRadius: 'var(--radius-md)', border: '1px solid var(--border-default)' }}>
                <div style={{ fontSize: '0.6875rem', fontWeight: 700, color: 'var(--text-muted)', textTransform: 'uppercase', fontFamily: 'var(--font-mono)' }}>Lessons</div>
                <div style={{ fontSize: '1.05rem', fontWeight: 800, color: 'var(--text-primary)', marginTop: '2px', fontFamily: 'var(--font-mono)' }}>
                  {previewState.skill.lessons.length} {previewState.skill.lessons.length === 1 ? 'lesson' : 'lessons'}
                </div>
              </div>
              <div style={{ flex: 1, minWidth: '120px', padding: '10px 14px', backgroundColor: 'var(--bg-surface-subtle)', borderRadius: 'var(--radius-md)', border: '1px solid var(--border-default)' }}>
                <div style={{ fontSize: '0.6875rem', fontWeight: 700, color: 'var(--text-muted)', textTransform: 'uppercase', fontFamily: 'var(--font-mono)' }}>Est. Time</div>
                <div style={{ fontSize: '1.05rem', fontWeight: 800, color: 'var(--text-primary)', marginTop: '2px', fontFamily: 'var(--font-mono)' }}>
                  ~{previewState.skill.lessons.reduce((acc, l) => acc + (l.estimatedMinutes || 4), 0)} min
                </div>
              </div>
            </div>

            {previewState.isLocked ? (
              <div
                style={{
                  padding: '16px 18px',
                  backgroundColor: 'var(--bg-surface-subtle)',
                  border: '1.5px solid var(--border-default)',
                  borderRadius: 'var(--radius-lg)',
                  display: 'flex',
                  alignItems: 'center',
                  gap: '12px'
                }}
              >
                <Icon name="lock" size={20} style={{ color: 'var(--text-muted)', flexShrink: 0 }} />
                <div>
                  <div style={{ fontWeight: 800, fontSize: '0.875rem', color: 'var(--text-primary)' }}>
                    {previewState.isComingSoon ? 'Unit Coming Soon' : 'Lesson Locked'}
                  </div>
                  <div style={{ fontSize: '0.8125rem', color: 'var(--text-secondary)', marginTop: '2px' }}>
                    {previewState.lockReason || 'Complete previous lessons on the path to unlock this content.'}
                  </div>
                </div>
              </div>
            ) : (
              <div>
                <div style={{ fontSize: '0.72rem', fontFamily: 'var(--font-mono)', fontWeight: 800, color: 'var(--text-muted)', textTransform: 'uppercase', marginBottom: '10px' }}>
                  Included Lessons
                </div>
                <div style={{ display: 'flex', flexDirection: 'column', gap: '8px', maxHeight: '200px', overflowY: 'auto' }}>
                  {previewState.skill.lessons.map((les, idx) => {
                    const isDone = completedLessonsSet.has(les.id);
                    const isLesAvail = progressionService.isLessonAvailable(les.id, userProgress, course);
                    return (
                      <button
                        key={les.id}
                        type="button"
                        disabled={!isLesAvail}
                        onClick={() => {
                          if (isLesAvail) {
                            setPreviewState(null);
                            startLesson(les.id);
                          }
                        }}
                        style={{
                          padding: '10px 14px',
                          minHeight: '44px',
                          backgroundColor: 'var(--bg-surface-subtle)',
                          borderRadius: 'var(--radius-md)',
                          border: '1px solid var(--border-default)',
                          display: 'flex',
                          alignItems: 'center',
                          justifyContent: 'space-between',
                          width: '100%',
                          cursor: isLesAvail ? 'pointer' : 'not-allowed',
                          opacity: isLesAvail ? 1 : 0.6,
                          textAlign: 'left',
                          gap: '10px'
                        }}
                        className={isLesAvail ? 'hover-elevate' : ''}
                      >
                        <div style={{ display: 'flex', alignItems: 'center', gap: '10px', minWidth: 0 }}>
                          <span
                            style={{
                              width: '22px',
                              height: '22px',
                              borderRadius: '50%',
                              backgroundColor: isDone ? 'var(--success-bg)' : 'var(--bg-surface-elevated)',
                              color: isDone ? 'var(--success-text)' : 'var(--text-secondary)',
                              fontSize: '0.6875rem',
                              fontFamily: 'var(--font-mono)',
                              fontWeight: 800,
                              display: 'flex',
                              alignItems: 'center',
                              justifyContent: 'center',
                              flexShrink: 0
                            }}
                          >
                            {isDone ? <Icon name="check" size={12} stroke={2.5} /> : <span className="tabular-nums">{idx + 1}</span>}
                          </span>
                          <span style={{ fontSize: '0.84rem', fontWeight: 600, color: 'var(--text-primary)' }}>
                            {les.title}
                          </span>
                        </div>
                        <span style={{ fontSize: '0.75rem', color: 'var(--brand-primary)', fontWeight: 700, flexShrink: 0 }}>
                          {isDone ? 'Completed' : `+${les.xpReward} XP →`}
                        </span>
                      </button>
                    );
                  })}
                </div>
              </div>
            )}
          </div>
        </Modal>
      )}

      {/* ========================================================
          3. PIP EXPLANATION MODAL
          ======================================================== */}
      {pipDetailModal && (
        <Modal
          isOpen={Boolean(pipDetailModal)}
          onClose={() => setPipDetailModal(null)}
          title={`Mastery Breakdown: ${pipDetailModal.skillTitle}`}
        >
          <div style={{ padding: '8px 0 16px' }}>
            <p style={{ fontSize: '0.9375rem', color: 'var(--text-secondary)', lineHeight: 1.6, margin: '0 0 20px' }}>
              {pipDetailModal.explanation}
            </p>
            <div style={{ display: 'flex', justifyContent: 'flex-end' }}>
              <Button variant="primary" size="md" onClick={() => setPipDetailModal(null)}>
                Got it
              </Button>
            </div>
          </div>
        </Modal>
      )}

      {/* ========================================================
          4. DYNAMIC UNIT CAPSTONE MODAL
          ======================================================== */}
      {activeCapstoneUnit && (
        <Modal
          isOpen={Boolean(activeCapstoneUnit)}
          onClose={() => setActiveCapstoneUnit(null)}
          title={`Unit ${activeCapstoneUnit.unitNumber} Capstone Milestone`}
        >
          <div style={{ padding: '4px 0 12px' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '14px', marginBottom: '16px' }}>
              <div
                style={{
                  width: '52px',
                  height: '52px',
                  borderRadius: 'var(--radius-lg)',
                  backgroundColor: 'var(--brand-light)',
                  border: '1.5px solid var(--brand-border)',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  color: 'var(--brand-primary)',
                  flexShrink: 0
                }}
              >
                <Icon name="award" size={26} stroke={2.5} />
              </div>
              <div>
                <Badge variant="brand" size="sm">
                  UNIT {activeCapstoneUnit.unitNumber} CAPSTONE
                </Badge>
                <h3 style={{ fontFamily: 'var(--font-display)', fontSize: '1.25rem', fontWeight: 800, color: 'var(--text-primary)', margin: '2px 0 0' }}>
                  {activeCapstoneUnit.title}
                </h3>
                <div style={{ fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                  {activeCapstoneUnit.subtitle}
                </div>
              </div>
            </div>

            <p style={{ fontSize: '0.875rem', color: 'var(--text-secondary)', lineHeight: 1.55, marginBottom: '20px' }}>
              {activeCapstoneUnit.checkpoint?.description || activeCapstoneUnit.description}
            </p>

            <div style={{ marginBottom: '20px' }}>
              <div style={{ display: 'flex', gap: '12px', marginBottom: '14px', flexWrap: 'wrap' }}>
                <div style={{ flex: 1, minWidth: '140px', padding: '10px 14px', backgroundColor: 'var(--brand-light)', border: '1px solid var(--brand-border)', borderRadius: 'var(--radius-md)' }}>
                  <div style={{ fontSize: '0.6875rem', fontWeight: 700, color: 'var(--brand-primary)', textTransform: 'uppercase', fontFamily: 'var(--font-mono)' }}>Mastered Concepts</div>
                  <div style={{ fontSize: '1.2rem', fontWeight: 800, color: 'var(--brand-primary)', marginTop: '2px', fontFamily: 'var(--font-mono)' }}>
                    {activeCapstoneUnit.skills.filter(s => (userProgress.skillMastery[s.id] || 0) >= 4).length} / {activeCapstoneUnit.skills.length}
                  </div>
                </div>
                <div style={{ flex: 1, minWidth: '140px', padding: '10px 14px', backgroundColor: 'var(--warning-bg)', border: '1px solid var(--warning-border)', borderRadius: 'var(--radius-md)' }}>
                  <div style={{ fontSize: '0.6875rem', fontWeight: 700, color: 'var(--warning-text)', textTransform: 'uppercase', fontFamily: 'var(--font-mono)' }}>Needs Practice</div>
                  <div style={{ fontSize: '1.2rem', fontWeight: 800, color: 'var(--warning-text)', marginTop: '2px', fontFamily: 'var(--font-mono)' }}>
                    {activeCapstoneUnit.skills.filter(s => (userProgress.skillMastery[s.id] || 0) < 4).length} skills
                  </div>
                </div>
              </div>

              <div style={{ fontSize: '0.72rem', fontFamily: 'var(--font-mono)', fontWeight: 800, color: 'var(--text-muted)', textTransform: 'uppercase', marginBottom: '8px' }}>
                Skills Synthesized in Unit {activeCapstoneUnit.unitNumber}:
              </div>

              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '8px', maxHeight: '160px', overflowY: 'auto' }}>
                {activeCapstoneUnit.skills.map((skill) => {
                  const isDone = isSkillDone(skill);
                  const mastery = userProgress.skillMastery[skill.id] || 0;

                  return (
                    <div
                      key={skill.id}
                      style={{
                        padding: '8px 12px',
                        backgroundColor: isDone ? 'var(--success-bg)' : 'var(--bg-surface-subtle)',
                        borderRadius: 'var(--radius-md)',
                        border: `1px solid ${isDone ? 'var(--success-border)' : 'var(--border-default)'}`,
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'space-between',
                        gap: '8px'
                      }}
                    >
                      <div style={{ display: 'flex', alignItems: 'center', gap: '8px', minWidth: 0 }}>
                        <Icon
                          name={isDone ? 'check' : 'code'}
                          size={15}
                          style={{ color: isDone ? 'var(--success-text)' : 'var(--text-secondary)', flexShrink: 0 }}
                        />
                        <span style={{ fontSize: '0.8125rem', fontWeight: 600, color: 'var(--text-primary)', whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>
                          {skill.title}
                        </span>
                      </div>
                      <span style={{ fontSize: '0.75rem', fontWeight: 700, color: isDone ? 'var(--success-text)' : 'var(--text-muted)', flexShrink: 0 }}>
                        {mastery}/5
                      </span>
                    </div>
                  );
                })}
              </div>
            </div>

            {(() => {
              const lastSkill = activeCapstoneUnit.skills[activeCapstoneUnit.skills.length - 1];
              const capstoneLessonId = lastSkill?.lessons[lastSkill.lessons.length - 1]?.id || `${activeCapstoneUnit.unitNumber}.1`;
              const isCapstoneAvailable = progressionService.isLessonAvailable(capstoneLessonId, userProgress, course);

              return (
                <div style={{ display: 'flex', justifyContent: 'flex-end', gap: '10px', flexWrap: 'wrap' }}>
                  <Button variant="secondary" size="md" onClick={() => setActiveCapstoneUnit(null)}>
                    Close
                  </Button>
                  <Button
                    variant="primary"
                    size="md"
                    disabled={!isCapstoneAvailable}
                    onClick={() => {
                      setActiveCapstoneUnit(null);
                      startLesson(capstoneLessonId);
                    }}
                    icon={<Icon name={isCapstoneAvailable ? 'player-play' : 'lock'} size={16} fill={isCapstoneAvailable ? 'var(--text-on-brand)' : undefined} />}
                  >
                    {isCapstoneAvailable
                      ? `Start Capstone Challenge (+${activeCapstoneUnit.checkpoint?.xpReward || 100} XP)`
                      : 'Complete Preceding Lessons to Unlock'}
                  </Button>
                </div>
              );
            })()}
          </div>
        </Modal>
      )}
    </div>
  );
};
