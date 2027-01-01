import React, { useMemo } from 'react';
import { useApp } from '../context/AppContext';
import { Icon } from '../components/ui/Icon';
import { Button } from '../components/common/Button';
import { ProgressBar } from '../components/common/ProgressBar';
import { StreakRescueModal } from '../components/common/StreakRescueModal';
import { progressionService } from '../services/progressionService';
import { practiceStorageService } from '../services/practiceStorageService';
import { practiceChallengeService } from '../services/practiceChallengeService';
import { CourseExplorer } from '../components/courses/CourseExplorer';
import { BlurText, CountUp, FadeContent } from '../components/reactbits';
import { formatMisconceptionTag } from '../utils/formatters';
import { addLocalDays, formatActivityDateLabel, getLocalDateString } from '../utils/date';
import { sound } from '../utils/audio';

// Circular SVG Daily Goal Ring
const DailyGoalRing: React.FC<{
  earned: number;
  target: number;
  size?: number;
}> = ({ earned, target, size = 110 }) => {
  const safeTarget = target > 0 && Number.isFinite(target) ? target : 50;
  const safeEarned = earned >= 0 && Number.isFinite(earned) ? earned : 0;
  const strokeWidth = 8;
  const radius = (size - strokeWidth) / 2;
  const circumference = 2 * Math.PI * radius;
  const percentage = Math.min(100, Math.max(0, Math.round((safeEarned / safeTarget) * 100)));
  const offset = circumference - (percentage / 100) * circumference;

  return (
    <div
      style={{ position: 'relative', width: size, height: size, display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}
      role="img"
      aria-label={`Daily XP goal ${percentage}% complete (${safeEarned} of ${safeTarget} XP)`}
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
        {percentage > 0 && (
          <circle
            cx={size / 2}
            cy={size / 2}
            r={radius}
            stroke={percentage >= 100 ? 'var(--success-solid)' : 'var(--brand-primary)'}
            strokeWidth={strokeWidth}
            strokeDasharray={circumference}
            strokeDashoffset={offset}
            strokeLinecap="round"
            fill="transparent"
            style={{
              transition: 'stroke-dashoffset 0.8s cubic-bezier(0.16, 1, 0.3, 1)',
              filter: percentage >= 100
                ? 'drop-shadow(0 0 6px rgba(16, 185, 129, 0.3))'
                : 'drop-shadow(0 0 6px rgba(142, 168, 255, 0.28))'
            }}
          />
        )}
      </svg>
      <div style={{ position: 'absolute', textAlign: 'center', display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
        <span style={{ fontSize: '1.25rem', fontWeight: 700, fontFamily: 'var(--font-mono)', color: 'var(--text-primary)', lineHeight: 1 }} className="tabular-nums">
          {percentage}%
        </span>
        <span style={{ fontSize: '9px', fontWeight: 700, color: percentage >= 100 ? 'var(--success-text)' : 'var(--brand-primary)', textTransform: 'uppercase', letterSpacing: '0.08em', marginTop: '2px', fontFamily: 'var(--font-mono)' }}>
          GOAL
        </span>
      </div>
    </div>
  );
};

export const DashboardView: React.FC = () => {
  const {
    userProgress,
    course,
    mistakes,
    navigateTo,
    startLesson,
    updateProfile,
    freezeInventory,
    streakRescuePending,
    dismissStreakRescue,
    isStreakAtRisk
  } = useApp();

  const firstName = useMemo(() => {
    const raw = typeof userProgress?.name === 'string' ? userProgress.name.trim() : '';
    const token = raw.split(/\s+/)[0];
    return token || 'Learner';
  }, [userProgress?.name]);

  const getGreeting = () => {
    const hour = new Date().getHours();
    if (hour < 12) return 'Good morning';
    if (hour < 18) return 'Good afternoon';
    return 'Good evening';
  };

  const safeXp = Number.isFinite(userProgress.totalXp) && userProgress.totalXp >= 0 ? userProgress.totalXp : 0;
  const computedLevel = useMemo(
    () => progressionService.calculateLevel(safeXp).level,
    [safeXp]
  );

  const continueTarget = useMemo(
    () => progressionService.getContinueLearningTarget(userProgress, course),
    [userProgress, course]
  );

  const completedSet = useMemo(
    () => new Set(userProgress.completedLessonIds || []),
    [userProgress.completedLessonIds]
  );

  const completedUnitsCount = useMemo(() => {
    let count = 0;
    for (const unit of course.units) {
      const unitLessonIds = unit.skills.flatMap(s => s.lessons.map(l => l.id));
      if (unitLessonIds.length > 0 && unitLessonIds.every(id => completedSet.has(id))) {
        count++;
      }
    }
    return count;
  }, [course.units, completedSet]);

  const completedChallengesCount = useMemo(() => {
    const ids = new Set<string>([
      ...(userProgress.completedChallengeIds || []),
      ...practiceStorageService.getCompletedChallengeIds()
    ]);
    return ids.size;
  }, [userProgress.completedChallengeIds]);

  const totalChallengesCount = useMemo(
    () => practiceChallengeService.getAllChallenges().length,
    []
  );

  const achievementsList = userProgress.achievements || [];
  const unlockedAchievementsCount = achievementsList.filter(a => a.unlocked).length;

  const unresolvedMistakes = (mistakes || []).filter(m => !m.resolved);
  const primaryWeakness = unresolvedMistakes[0];

  const {
    lessonId: nextLessonId,
    unit: activeUnit,
    skill: activeSkill,
    lesson: activeLesson,
    isCourseCompleted,
    isResumed,
    currentStepIndex,
    totalSteps,
    lessonProgressPct,
    completedLessonsInCourse,
    totalLessonsInCourse
  } = continueTarget;

  const courseProgressPct = totalLessonsInCourse > 0
    ? Math.round((completedLessonsInCourse / totalLessonsInCourse) * 100)
    : 0;

  const unitLessons = activeUnit ? activeUnit.skills.flatMap(s => s.lessons) : [];
  const completedUnitLessons = unitLessons.filter(l => completedSet.has(l.id)).length;
  const unitProgressPct = unitLessons.length > 0
    ? Math.round((completedUnitLessons / unitLessons.length) * 100)
    : 0;

  const dailyGoal = useMemo(
    () => progressionService.getDailyGoalState(userProgress),
    [userProgress]
  );

  const streakState = useMemo(
    () => progressionService.getStreakState(userProgress),
    [userProgress]
  );

  const today = new Date();

  const heatmapDays = useMemo(() => {
    const days: Array<{ date: string; dayNumber: number; xp: number; hasActivity: boolean; isToday: boolean }> = [];
    const historyMap = new Map((userProgress.activityHistory || []).map(a => [a.date, a]));

    for (let i = 29; i >= 0; i--) {
      const d = addLocalDays(today, -i);
      const dateStr = getLocalDateString(d);
      const match = historyMap.get(dateStr);
      const isToday = i === 0;
      const xp = match?.xp || 0;

      days.push({
        date: dateStr,
        dayNumber: d.getDate(),
        xp,
        hasActivity: Boolean(match && (xp > 0 || (match.lessonsCount || 0) > 0)),
        isToday
      });
    }
    return days;
  }, [userProgress.activityHistory, getLocalDateString(today)]);

  const weeklyData = useMemo(() => {
    const past7Days: Array<{ label: string; date: string; xp: number; isToday: boolean }> = [];
    const historyMap = new Map((userProgress.activityHistory || []).map(a => [a.date, a]));

    for (let i = 6; i >= 0; i--) {
      const d = addLocalDays(today, -i);
      const dateStr = getLocalDateString(d);
      const match = historyMap.get(dateStr);
      const dayName = d.toLocaleDateString('en-US', { weekday: 'short' });

      past7Days.push({
        label: dayName,
        date: dateStr,
        xp: match?.xp || 0,
        isToday: i === 0
      });
    }
    return past7Days;
  }, [userProgress.activityHistory, getLocalDateString(today)]);

  const maxWeeklyXp = Math.max(100, ...weeklyData.map(d => d.xp));
  const totalWeeklyXp = weeklyData.reduce((acc, curr) => acc + curr.xp, 0);

  const recentSessions = useMemo(() => {
    return [...(userProgress.activityHistory || [])]
      .filter(a => (a.xp || 0) > 0 || (a.lessonsCount || 0) > 0)
      .sort((a, b) => b.date.localeCompare(a.date))
      .slice(0, 4);
  }, [userProgress.activityHistory]);

  const studentStatusText = isCourseCompleted
    ? 'Track completed'
    : isResumed
    ? `Resuming Lesson ${nextLessonId}`
    : completedLessonsInCourse === 0 && safeXp === 0
    ? 'Ready to begin'
    : `Unit ${activeUnit?.unitNumber || 1} in progress`;

  const streakBadge = (() => {
    switch (streakState.status) {
      case 'active_today':
        return {
          label: 'ACTIVE TODAY',
          bg: 'var(--success-bg)',
          color: 'var(--success-text)',
          border: 'var(--success-border)'
        };
      case 'at_risk':
        return {
          label: 'PRACTICE TODAY',
          bg: 'var(--error-bg)',
          color: 'var(--error-text)',
          border: 'var(--error-border)'
        };
      case 'pending_today':
        return {
          label: 'PENDING TODAY',
          bg: 'var(--brand-light)',
          color: 'var(--brand-primary)',
          border: 'var(--brand-border)'
        };
      case 'lost':
        return {
          label: 'STREAK RESET',
          bg: 'var(--warning-bg)',
          color: 'var(--warning-text)',
          border: 'var(--warning-border)'
        };
      default:
        return {
          label: 'NOT STARTED',
          bg: 'var(--bg-surface-subtle)',
          color: 'var(--text-muted)',
          border: 'var(--border-default)'
        };
    }
  })();

  const handleContinueClick = () => {
    if (isCourseCompleted) {
      navigateTo('/app/practice');
      return;
    }
    if (nextLessonId) {
      startLesson(nextLessonId);
    } else {
      navigateTo('/app/learn');
    }
  };

  const handleDailyGoalTargetChange = (targetXp: number) => {
    sound.playClick();
    updateProfile({ dailyGoalXp: targetXp });
  };

  return (
    <div className="dashboard-container animate-fade-in">
      <StreakRescueModal
        isOpen={streakRescuePending}
        streak={streakState.currentStreak}
        remainingFreezes={freezeInventory}
        onDismiss={dismissStreakRescue}
        onGoToFixItLab={() => navigateTo('/app/review')}
      />

      {/* At-Risk Streak Warning Banner */}
      {isStreakAtRisk && nextLessonId && (
        <div
          role="status"
          style={{
            backgroundColor: 'var(--error-bg)',
            border: '1px solid var(--error-border)',
            borderRadius: 'var(--radius-lg)',
            padding: '14px 20px',
            marginBottom: '24px',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            flexWrap: 'wrap',
            gap: '12px'
          }}
        >
          <div style={{ display: 'flex', alignItems: 'center', gap: '12px', minWidth: 0 }}>
            <Icon name="flame" size={20} style={{ color: 'var(--error-solid)', flexShrink: 0 }} />
            <div style={{ minWidth: 0 }}>
              <div style={{ fontWeight: 700, fontSize: '0.9375rem', color: 'var(--text-primary)', fontFamily: 'var(--font-display)' }}>
                {streakState.currentStreak}-day streak at risk
              </div>
              <div style={{ fontSize: '0.8125rem', color: 'var(--text-secondary)' }}>
                Complete one lesson or coding challenge today to keep your streak active.
              </div>
            </div>
          </div>
          <Button variant="primary" size="sm" onClick={() => startLesson(nextLessonId)}>
            Practice Now
          </Button>
        </div>
      )}

      {/* Dashboard Top Welcome Header */}
      <div
        style={{
          marginBottom: '24px',
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'flex-end',
          flexWrap: 'wrap',
          gap: '16px',
          paddingBottom: '20px',
          borderBottom: '1px solid var(--border-default)'
        }}
      >
        <div style={{ minWidth: 0 }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '6px', flexWrap: 'wrap' }}>
            <span
              style={{
                fontFamily: 'var(--font-mono)',
                fontSize: '10px',
                fontWeight: 700,
                letterSpacing: '0.08em',
                textTransform: 'uppercase',
                color: isCourseCompleted ? 'var(--success-text)' : 'var(--brand-primary)',
                backgroundColor: isCourseCompleted ? 'var(--success-bg)' : 'var(--brand-light)',
                border: `1px solid ${isCourseCompleted ? 'var(--success-border)' : 'var(--brand-border)'}`,
                padding: '2px 8px',
                borderRadius: 'var(--radius-xs)'
              }}
            >
              {studentStatusText}
            </span>
            <span style={{ fontFamily: 'var(--font-mono)', fontSize: '11px', color: 'var(--text-muted)' }}>
              {course.title}
            </span>
          </div>
          <h1
            style={{
              fontSize: 'clamp(1.5rem, 3vw, 2rem)',
              fontWeight: 700,
              letterSpacing: '-0.03em',
              color: 'var(--text-primary)',
              fontFamily: 'var(--font-display)',
              margin: 0
            }}
          >
            <BlurText as="span" text={`${getGreeting()}, ${firstName}`} delayMs={35} />
          </h1>
          <p style={{ color: 'var(--text-secondary)', fontSize: '0.9375rem', margin: '4px 0 0' }}>
            {completedLessonsInCourse === 0 && !isResumed
              ? `Begin ${course.title} — ${totalLessonsInCourse} interactive lessons ready.`
              : isCourseCompleted
              ? `All ${totalLessonsInCourse} lessons in ${course.title} completed.`
              : `Position: Unit ${activeUnit?.unitNumber || 1} · ${completedLessonsInCourse} of ${totalLessonsInCourse} lessons completed`}
          </p>
        </div>

        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: '14px',
            flexWrap: 'wrap',
            fontFamily: 'var(--font-mono)',
            fontSize: '12px'
          }}
        >
          <div style={{ display: 'flex', alignItems: 'center', gap: '6px', color: 'var(--text-secondary)' }}>
            <span>STREAK</span>
            <strong style={{ color: 'var(--text-primary)' }} className="tabular-nums">{streakState.currentStreak}d</strong>
          </div>
          <span style={{ color: 'var(--border-strong)' }}>|</span>
          <div style={{ display: 'flex', alignItems: 'center', gap: '6px', color: 'var(--text-secondary)' }}>
            <span>LEVEL</span>
            <strong style={{ color: 'var(--text-primary)' }} className="tabular-nums">{computedLevel}</strong>
          </div>
          <span style={{ color: 'var(--border-strong)' }}>|</span>
          <div style={{ display: 'flex', alignItems: 'center', gap: '6px', color: 'var(--text-secondary)' }}>
            <span>XP</span>
            <strong style={{ color: 'var(--brand-primary)', display: 'inline-flex', alignItems: 'center' }} className="tabular-nums">
              <CountUp to={safeXp} />
            </strong>
          </div>
        </div>
      </div>

      {/* 1. DOMINANT CONTINUE LEARNING BANNER */}
      <div
        className="dashboard-hero-banner"
        style={{
          marginBottom: '24px',
          backgroundColor: 'var(--bg-surface)',
          borderRadius: 'var(--radius-lg)',
          border: '1px solid var(--border-default)',
          borderTop: `2px solid ${isCourseCompleted ? 'var(--success-solid)' : 'var(--brand-primary)'}`,
          position: 'relative'
        }}
      >
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '20px' }}>
          <div style={{ flex: '1 1 260px', minWidth: 0 }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '10px', flexWrap: 'wrap', marginBottom: '10px' }}>
              <span
                style={{
                  fontFamily: 'var(--font-mono)',
                  fontSize: '11px',
                  fontWeight: 600,
                  color: isCourseCompleted ? 'var(--success-text)' : 'var(--brand-primary)',
                  backgroundColor: isCourseCompleted ? 'var(--success-bg)' : 'var(--brand-light)',
                  padding: '3px 8px',
                  borderRadius: 'var(--radius-sm)',
                  border: isCourseCompleted ? '1px solid var(--success-border)' : '1px solid var(--brand-border)'
                }}
              >
                {isCourseCompleted ? 'Course Complete' : `Unit ${activeUnit?.unitNumber || 1} · ${activeUnit?.title || 'Foundations'}`}
              </span>
              <span style={{ fontSize: '12px', fontFamily: 'var(--font-mono)', color: 'var(--text-muted)' }}>
                {isCourseCompleted
                  ? `${course.units.length}/${course.units.length} units`
                  : `${completedUnitLessons}/${unitLessons.length} lessons in unit`}
              </span>
            </div>

            <h2
              style={{
                fontFamily: 'var(--font-display)',
                fontSize: 'clamp(1.25rem, 2.5vw, 1.65rem)',
                fontWeight: 700,
                color: 'var(--text-primary)',
                marginBottom: '8px',
                lineHeight: 1.2
              }}
            >
              {isCourseCompleted
                ? `${course.title}: Completed`
                : activeSkill?.title && activeLesson?.title && activeSkill.title.toLowerCase() !== activeLesson.title.toLowerCase()
                ? `${activeSkill.title}: ${activeLesson.title}`
                : (activeLesson?.title || 'Start Foundations')}
            </h2>

            <p style={{ fontSize: '0.95rem', color: 'var(--text-secondary)', lineHeight: 1.6, maxWidth: '640px', marginBottom: '16px' }}>
              {isCourseCompleted
                ? 'All structured lessons in this track are complete. Continue sharpening your skills in the Playground, Challenges, or Projects.'
                : (activeLesson?.description || 'Interactive lesson with concept explanation, output prediction, code completion, debugging, and live execution.')}
            </p>

            <div style={{ display: 'flex', alignItems: 'center', gap: '12px', flexWrap: 'wrap', marginBottom: '14px', fontSize: '12px', fontFamily: 'var(--font-mono)', color: 'var(--text-secondary)' }}>
              {isCourseCompleted ? (
                <span>Track Completed</span>
              ) : (
                <>
                  <span>~{activeLesson?.estimatedMinutes || 8} min</span>
                  <span>•</span>
                  {isResumed ? (
                    <span style={{ color: 'var(--brand-primary)', fontWeight: 700 }}>
                      Step {currentStepIndex + 1} of {totalSteps} ({lessonProgressPct}% lesson)
                    </span>
                  ) : (
                    <span>{completedLessonsInCourse === 0 ? 'Not started yet' : 'Ready to start'}</span>
                  )}
                  <span>•</span>
                  <span>{unitProgressPct}% unit progress</span>
                </>
              )}
            </div>

            <div style={{ maxWidth: '420px' }}>
              <ProgressBar
                progress={isCourseCompleted ? 100 : isResumed ? lessonProgressPct : unitProgressPct}
                height={6}
                color={isCourseCompleted ? 'var(--success-solid)' : 'var(--brand-primary)'}
              />
            </div>
          </div>

          <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'flex-end', justifyContent: 'center', gap: '8px', flex: '0 1 auto', minWidth: 0 }}>
            <Button
              variant={isCourseCompleted ? 'success' : 'primary'}
              size="lg"
              onClick={handleContinueClick}
              icon={<Icon name={isCourseCompleted ? 'terminal' : 'player-play'} size={18} fill="var(--text-on-brand)" />}
              iconPosition="left"
              style={{ padding: '12px 24px', fontSize: '0.95rem', minWidth: 'min(100%, 200px)' }}
            >
              {isCourseCompleted
                ? 'Open Playground'
                : completedLessonsInCourse === 0 && !isResumed
                ? 'Start Learning'
                : 'Continue Learning'}
            </Button>
            <span style={{ fontFamily: 'var(--font-mono)', fontSize: '11px', color: 'var(--text-muted)' }}>
              {isCourseCompleted
                ? 'Practice in sandbox'
                : isResumed
                ? `Resume Lesson ${nextLessonId}`
                : `Lesson ${nextLessonId || '1.1'}`}
            </span>
          </div>
        </div>
      </div>

      {/* 1B. REAL LEARNING STATISTICS STRIP */}
      <div
        aria-label="Learning statistics"
        style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 190px), 1fr))',
          gap: '14px',
          marginBottom: '24px'
        }}
      >
        <button
          type="button"
          onClick={() => navigateTo('/app/learn')}
          className="card-plate card-plate-interactive"
          style={{
            padding: '16px 18px',
            textAlign: 'left',
            display: 'flex',
            alignItems: 'center',
            gap: '14px'
          }}
        >
          <div style={{ width: '38px', height: '38px', borderRadius: 'var(--radius-md)', backgroundColor: 'var(--brand-light)', border: '1px solid var(--brand-border)', display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'var(--brand-primary)', flexShrink: 0 }}>
            <Icon name="circle-check" size={19} />
          </div>
          <div style={{ minWidth: 0 }}>
            <div style={{ fontSize: '10px', fontFamily: 'var(--font-mono)', fontWeight: 700, color: 'var(--text-muted)', textTransform: 'uppercase', letterSpacing: '0.06em' }}>
              Lessons Done
            </div>
            <div style={{ fontSize: '1.15rem', fontWeight: 700, fontFamily: 'var(--font-mono)', color: 'var(--text-primary)' }} className="tabular-nums">
              {completedLessonsInCourse} <span style={{ fontSize: '0.8rem', color: 'var(--text-secondary)', fontWeight: 500 }}>/ {totalLessonsInCourse}</span>
            </div>
          </div>
        </button>

        <button
          type="button"
          onClick={() => navigateTo('/app/learn')}
          className="card-plate card-plate-interactive"
          style={{
            padding: '16px 18px',
            textAlign: 'left',
            display: 'flex',
            alignItems: 'center',
            gap: '14px'
          }}
        >
          <div style={{ width: '38px', height: '38px', borderRadius: 'var(--radius-md)', backgroundColor: 'var(--success-bg)', border: '1px solid var(--success-border)', display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'var(--success-text)', flexShrink: 0 }}>
            <Icon name="map" size={19} />
          </div>
          <div style={{ minWidth: 0 }}>
            <div style={{ fontSize: '10px', fontFamily: 'var(--font-mono)', fontWeight: 700, color: 'var(--text-muted)', textTransform: 'uppercase', letterSpacing: '0.06em' }}>
              Units Completed
            </div>
            <div style={{ fontSize: '1.15rem', fontWeight: 700, fontFamily: 'var(--font-mono)', color: 'var(--text-primary)' }} className="tabular-nums">
              {completedUnitsCount} <span style={{ fontSize: '0.8rem', color: 'var(--text-secondary)', fontWeight: 500 }}>/ {course.units.length}</span>
            </div>
          </div>
        </button>

        <button
          type="button"
          onClick={() => navigateTo('/app/practice?tab=challenges')}
          className="card-plate card-plate-interactive"
          style={{
            padding: '16px 18px',
            textAlign: 'left',
            display: 'flex',
            alignItems: 'center',
            gap: '14px'
          }}
        >
          <div style={{ width: '38px', height: '38px', borderRadius: 'var(--radius-md)', backgroundColor: 'var(--secondary-light)', border: '1px solid var(--secondary-border)', display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'var(--secondary-text)', flexShrink: 0 }}>
            <Icon name="code" size={19} />
          </div>
          <div style={{ minWidth: 0 }}>
            <div style={{ fontSize: '10px', fontFamily: 'var(--font-mono)', fontWeight: 700, color: 'var(--text-muted)', textTransform: 'uppercase', letterSpacing: '0.06em' }}>
              Challenges Solved
            </div>
            <div style={{ fontSize: '1.15rem', fontWeight: 700, fontFamily: 'var(--font-mono)', color: 'var(--text-primary)' }} className="tabular-nums">
              {completedChallengesCount} <span style={{ fontSize: '0.8rem', color: 'var(--text-secondary)', fontWeight: 500 }}>/ {totalChallengesCount}</span>
            </div>
          </div>
        </button>

        <button
          type="button"
          onClick={() => navigateTo('/app/profile?section=achievements')}
          className="card-plate card-plate-interactive"
          style={{
            padding: '16px 18px',
            textAlign: 'left',
            display: 'flex',
            alignItems: 'center',
            gap: '14px'
          }}
        >
          <div style={{ width: '38px', height: '38px', borderRadius: 'var(--radius-md)', backgroundColor: 'var(--warning-bg)', border: '1px solid var(--warning-border)', display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'var(--warning-text)', flexShrink: 0 }}>
            <Icon name="trophy" size={19} />
          </div>
          <div style={{ minWidth: 0 }}>
            <div style={{ fontSize: '10px', fontFamily: 'var(--font-mono)', fontWeight: 700, color: 'var(--text-muted)', textTransform: 'uppercase', letterSpacing: '0.06em' }}>
              Achievements
            </div>
            <div style={{ fontSize: '1.15rem', fontWeight: 700, fontFamily: 'var(--font-mono)', color: 'var(--text-primary)' }} className="tabular-nums">
              {unlockedAchievementsCount} <span style={{ fontSize: '0.8rem', color: 'var(--text-secondary)', fontWeight: 500 }}>/ {achievementsList.length}</span>
            </div>
          </div>
        </button>
      </div>

      {/* 2. STATS ROW: DAILY GOAL + 30-DAY STREAK + WEEKLY XP */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 290px), 1fr))', gap: '20px', marginBottom: '28px' }}>
        {/* A. Daily XP Goal */}
        <div
          style={{
            backgroundColor: 'var(--bg-surface)',
            border: '1px solid var(--border-default)',
            borderRadius: 'var(--radius-lg)',
            padding: '22px',
            display: 'flex',
            flexDirection: 'column',
            justifyContent: 'space-between',
            gap: '16px'
          }}
        >
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: '8px' }}>
            <div>
              <h3 style={{ fontSize: '1.05rem', fontWeight: 700, color: 'var(--text-primary)', margin: 0, fontFamily: 'var(--font-display)' }}>
                Daily XP Goal
              </h3>
              <span style={{ fontSize: '11px', fontFamily: 'var(--font-mono)', color: 'var(--text-secondary)' }}>
                TODAY&apos;S TARGET
              </span>
            </div>
            <span
              style={{
                fontFamily: 'var(--font-mono)',
                fontSize: '10px',
                fontWeight: 700,
                color: dailyGoal.isCompleted ? 'var(--success-text)' : 'var(--brand-primary)',
                backgroundColor: dailyGoal.isCompleted ? 'var(--success-bg)' : 'var(--brand-light)',
                padding: '3px 8px',
                borderRadius: 'var(--radius-xs)',
                border: dailyGoal.isCompleted ? '1px solid var(--success-border)' : '1px solid var(--brand-border)'
              }}
            >
              {dailyGoal.isCompleted ? 'COMPLETED' : 'IN PROGRESS'}
            </span>
          </div>

          <div style={{ display: 'flex', alignItems: 'center', gap: '20px' }}>
            <DailyGoalRing earned={dailyGoal.xpEarned} target={dailyGoal.xpTarget} size={104} />

            <div style={{ display: 'flex', flexDirection: 'column', gap: '10px', flex: 1, minWidth: 0 }}>
              <div>
                <div style={{ fontSize: '10px', fontWeight: 700, color: 'var(--text-muted)', textTransform: 'uppercase', fontFamily: 'var(--font-mono)' }}>
                  XP EARNED TODAY
                </div>
                <div style={{ fontSize: '1.2rem', fontWeight: 700, color: 'var(--text-primary)', fontFamily: 'var(--font-mono)' }} className="tabular-nums">
                  {dailyGoal.xpEarned} <span style={{ fontSize: '0.85rem', color: 'var(--text-secondary)' }}>/ {dailyGoal.xpTarget} XP</span>
                </div>
              </div>

              <div>
                <div style={{ fontSize: '10px', fontWeight: 700, color: 'var(--text-muted)', textTransform: 'uppercase', fontFamily: 'var(--font-mono)' }}>
                  LESSONS TODAY
                </div>
                <div style={{ fontSize: '0.95rem', fontWeight: 700, color: 'var(--text-secondary)', fontFamily: 'var(--font-mono)' }} className="tabular-nums">
                  {dailyGoal.lessonsCompleted} / {dailyGoal.lessonsTarget} lessons
                </div>
              </div>
            </div>
          </div>

          {/* Interactive Daily Target Switcher */}
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: '8px', paddingTop: '10px', borderTop: '1px solid var(--border-subtle)', flexWrap: 'wrap' }}>
            <span style={{ fontSize: '11px', fontFamily: 'var(--font-mono)', color: 'var(--text-muted)' }}>
              GOAL TARGET
            </span>
            <div style={{ display: 'flex', gap: '6px' }} role="group" aria-label="Daily XP target presets">
              {[20, 30, 50].map((targetOption) => {
                const isSelected = dailyGoal.xpTarget === targetOption;
                return (
                  <button
                    key={targetOption}
                    type="button"
                    onClick={() => handleDailyGoalTargetChange(targetOption)}
                    aria-pressed={isSelected}
                    style={{
                      padding: '4px 10px',
                      borderRadius: 'var(--radius-sm)',
                      fontSize: '11px',
                      fontFamily: 'var(--font-mono)',
                      fontWeight: 700,
                      border: `1px solid ${isSelected ? 'var(--brand-primary)' : 'var(--border-default)'}`,
                      backgroundColor: isSelected ? 'var(--brand-primary)' : 'var(--bg-surface-subtle)',
                      color: isSelected ? 'var(--text-on-brand)' : 'var(--text-secondary)',
                      cursor: 'pointer'
                    }}
                  >
                    {targetOption} XP
                  </button>
                );
              })}
            </div>
          </div>
        </div>

        {/* B. Streak Calendar: 30-Day Activity Heatmap */}
        <div
          style={{
            backgroundColor: 'var(--bg-surface)',
            border: '1px solid var(--border-default)',
            borderRadius: 'var(--radius-lg)',
            padding: '22px'
          }}
        >
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '12px', flexWrap: 'wrap', gap: '8px' }}>
            <div>
              <div style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
                <Icon name="flame" size={18} style={{ color: streakState.currentStreak > 0 ? 'var(--brand-primary)' : 'var(--text-muted)' }} />
                <h3 style={{ fontSize: '1.05rem', fontWeight: 700, color: 'var(--text-primary)', margin: 0, fontFamily: 'var(--font-display)' }}>
                  {streakState.currentStreak}-Day Streak
                </h3>
              </div>
              <div style={{ display: 'flex', alignItems: 'center', gap: '6px', marginTop: '6px', flexWrap: 'wrap' }}>
                <span
                  style={{
                    fontSize: '10px',
                    fontFamily: 'var(--font-mono)',
                    fontWeight: 700,
                    color: streakBadge.color,
                    backgroundColor: streakBadge.bg,
                    padding: '2px 6px',
                    borderRadius: 'var(--radius-xs)',
                    border: `1px solid ${streakBadge.border}`
                  }}
                >
                  {streakBadge.label}
                </span>
                <span
                  style={{
                    fontSize: '10px',
                    fontFamily: 'var(--font-mono)',
                    fontWeight: 700,
                    color: 'var(--success-text)',
                    background: 'var(--success-bg)',
                    padding: '2px 6px',
                    borderRadius: 'var(--radius-xs)',
                    border: '1px solid var(--success-border)'
                  }}
                  title="Streak Freezes protect your streak. Earn more by resolving mistakes in Fix-It Lab."
                >
                  {freezeInventory}/2 FREEZES
                </span>
              </div>
            </div>
            <span style={{ fontSize: '10px', fontFamily: 'var(--font-mono)', fontWeight: 700, color: 'var(--text-secondary)', backgroundColor: 'var(--bg-surface-subtle)', border: '1px solid var(--border-default)', padding: '2px 8px', borderRadius: 'var(--radius-xs)' }}>
              BEST: {streakState.bestStreak}D
            </span>
          </div>

          <div style={{ fontSize: '11px', fontFamily: 'var(--font-mono)', color: 'var(--text-muted)', marginBottom: '6px' }}>
            {streakState.status === 'lost'
              ? `Streak ended · Last active ${formatActivityDateLabel(streakState.lastActiveDate)}`
              : streakState.lastActiveDate
              ? `Last active: ${formatActivityDateLabel(streakState.lastActiveDate)}`
              : 'Complete a lesson or challenge to start your streak'}
          </div>

          {/* 30-Day Heatmap Grid */}
          <div
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(10, 1fr)',
              gap: '5px',
              padding: '8px 0'
            }}
          >
            {heatmapDays.map((day) => (
              <div
                key={day.date}
                title={`${day.date}: ${day.hasActivity ? `${day.xp} XP earned` : 'No activity'}${day.isToday ? ' (Today)' : ''}`}
                style={{
                  aspectRatio: '1',
                  borderRadius: 'var(--radius-xs)',
                  backgroundColor: day.hasActivity
                    ? 'var(--brand-primary)'
                    : day.isToday
                    ? 'var(--brand-light)'
                    : 'var(--bg-surface-subtle)',
                  border: day.isToday
                    ? '1px solid var(--brand-primary)'
                    : '1px solid var(--border-default)',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  fontSize: '9px',
                  fontFamily: 'var(--font-mono)',
                  fontWeight: 700,
                  color: day.hasActivity ? 'var(--text-on-brand)' : 'var(--text-muted)',
                  cursor: 'default'
                }}
              >
                {day.dayNumber}
              </div>
            ))}
          </div>

          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginTop: '6px', fontSize: '10px', fontFamily: 'var(--font-mono)', color: 'var(--text-muted)' }}>
            <span>30 DAYS AGO</span>
            <div style={{ display: 'flex', alignItems: 'center', gap: '4px' }}>
              <span style={{ width: '8px', height: '8px', borderRadius: '2px', backgroundColor: 'var(--bg-surface-subtle)', border: '1px solid var(--border-default)' }} />
              <span>INACTIVE</span>
              <span style={{ width: '8px', height: '8px', borderRadius: '2px', backgroundColor: 'var(--brand-primary)', marginLeft: '6px' }} />
              <span>ACTIVE</span>
            </div>
            <span>TODAY</span>
          </div>
        </div>

        {/* C. Weekly XP Chart */}
        <div
          style={{
            backgroundColor: 'var(--bg-surface)',
            border: '1px solid var(--border-default)',
            borderRadius: 'var(--radius-lg)',
            padding: '22px',
            display: 'flex',
            flexDirection: 'column',
            justifyContent: 'space-between'
          }}
        >
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '14px' }}>
            <div>
              <h3 style={{ fontSize: '1.05rem', fontWeight: 700, color: 'var(--text-primary)', margin: 0, fontFamily: 'var(--font-display)' }}>
                Weekly XP
              </h3>
              <span style={{ fontSize: '11px', fontFamily: 'var(--font-mono)', color: 'var(--text-secondary)' }}>
                {totalWeeklyXp} XP THIS WEEK
              </span>
            </div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '4px', fontSize: '10px', fontFamily: 'var(--font-mono)', color: 'var(--brand-primary)', fontWeight: 700, backgroundColor: 'var(--brand-light)', border: '1px solid var(--brand-border)', padding: '2px 8px', borderRadius: 'var(--radius-xs)' }}>
              <Icon name="trending-up" size={14} stroke={2.5} />
              <span>7 DAYS</span>
            </div>
          </div>

          {/* 7-Day Bar Chart */}
          <div
            style={{
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'flex-end',
              height: '105px',
              padding: '0 4px',
              borderBottom: '1px solid var(--border-default)',
              marginBottom: '10px'
            }}
          >
            {weeklyData.map((d) => {
              const heightPct = d.xp > 0 ? Math.min(100, Math.max(16, (d.xp / maxWeeklyXp) * 100)) : 10;

              return (
                <div key={d.date} style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '4px', flex: 1 }}>
                  <span style={{ fontSize: '9px', fontFamily: 'var(--font-mono)', fontWeight: 700, color: d.xp > 0 ? 'var(--brand-primary)' : 'transparent' }}>
                    {d.xp}
                  </span>
                  <div
                    style={{
                      width: '18px',
                      height: `${heightPct}%`,
                      backgroundColor: d.xp === 0
                        ? 'var(--bg-surface-subtle)'
                        : d.isToday
                        ? 'var(--brand-primary)'
                        : 'var(--secondary-solid)',
                      borderRadius: '2px 2px 0 0',
                      border: d.xp === 0 ? '1px dashed var(--border-default)' : 'none',
                      boxShadow: d.xp > 0 && d.isToday ? 'var(--tactile-primary)' : 'none',
                      transition: 'height 400ms ease'
                    }}
                    title={`${d.label} (${d.date}): ${d.xp} XP`}
                  />
                  <span style={{ fontSize: '10px', fontFamily: 'var(--font-mono)', fontWeight: d.isToday ? 700 : 500, color: d.isToday ? 'var(--brand-primary)' : 'var(--text-secondary)' }}>
                    {d.label}
                  </span>
                </div>
              );
            })}
          </div>

          <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '11px', fontFamily: 'var(--font-mono)', color: 'var(--text-secondary)' }}>
            <span>WEEKLY OUTPUT:</span>
            <strong style={{ color: 'var(--text-primary)' }} className="tabular-nums">{totalWeeklyXp} XP</strong>
          </div>
        </div>
      </div>

      {/* 3. MISTAKE BANK / FIX-IT LAB ALERT */}
      {primaryWeakness && (
        <div
          style={{
            backgroundColor: 'var(--bg-surface-elevated)',
            border: '1px solid var(--secondary-border)',
            borderRadius: 'var(--radius-lg)',
            padding: '20px 24px',
            marginBottom: '28px',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            flexWrap: 'wrap',
            gap: '16px',
            boxShadow: 'var(--shadow-violet-glow)'
          }}
        >
          <div style={{ display: 'flex', alignItems: 'flex-start', gap: '16px', maxWidth: '720px', minWidth: 0 }}>
            <div
              style={{
                width: '40px',
                height: '40px',
                borderRadius: 'var(--radius-sm)',
                backgroundColor: 'var(--secondary-light)',
                border: '1px solid var(--secondary-border)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                color: 'var(--secondary-text)',
                flexShrink: 0
              }}
            >
              <Icon name="history" size={20} stroke={2.5} />
            </div>
            <div style={{ minWidth: 0 }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '8px', flexWrap: 'wrap', marginBottom: '4px' }}>
                <span style={{ fontSize: '10px', fontFamily: 'var(--font-mono)', fontWeight: 700, color: 'var(--secondary-text)', textTransform: 'uppercase', letterSpacing: '0.08em' }}>
                  FIX-IT LAB · {unresolvedMistakes.length} {unresolvedMistakes.length === 1 ? 'ITEM' : 'ITEMS'} TO REVIEW
                </span>
                <span style={{ fontSize: '10px', fontFamily: 'var(--font-mono)', backgroundColor: 'var(--error-bg)', color: 'var(--error-text)', fontWeight: 700, padding: '2px 8px', borderRadius: 'var(--radius-xs)', border: '1px solid var(--error-border)' }}>
                  {primaryWeakness.frequency || 1}× DETECTED
                </span>
              </div>
              <h4 style={{ fontSize: '1rem', fontWeight: 700, color: 'var(--text-primary)', margin: '0 0 4px', fontFamily: 'var(--font-display)' }}>
                {primaryWeakness.conceptName || formatMisconceptionTag(primaryWeakness.mistakeType)}
                {primaryWeakness.explanation ? `: ${primaryWeakness.explanation}` : ''}
              </h4>
              <p style={{ fontSize: '0.85rem', color: 'var(--text-secondary)', margin: 0, lineHeight: 1.5 }}>
                Resolve this misconception in a targeted repair drill to strengthen your understanding and earn +50 XP.
              </p>
            </div>
          </div>

          <Button
            variant="mastery"
            size="md"
            onClick={() => navigateTo('/app/review')}
            icon={<Icon name="player-play" size={15} />}
          >
            Execute Repair Drill
          </Button>
        </div>
      )}

      {/* 4. TRACK OVERVIEW & QUICK NAVIGATION */}
      <FadeContent>
        <div
          style={{
            backgroundColor: 'var(--bg-surface)',
            border: '1px solid var(--border-default)',
            borderRadius: 'var(--radius-xl)',
            padding: '22px 24px'
          }}
        >
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '16px', flexWrap: 'wrap', gap: '12px' }}>
            <div>
              <h3 style={{ fontSize: '1.15rem', fontWeight: 700, color: 'var(--text-primary)', margin: 0, fontFamily: 'var(--font-display)' }}>
                {course.title} Overview
              </h3>
              <span style={{ fontSize: '11px', fontFamily: 'var(--font-mono)', color: 'var(--text-secondary)' }}>
                {course.units.length} UNITS • {totalLessonsInCourse} INTERACTIVE LESSONS
              </span>
            </div>

            <div style={{ display: 'flex', alignItems: 'center', gap: '14px', flexWrap: 'wrap' }}>
              <div style={{ textAlign: 'right' }}>
                <div style={{ fontSize: '0.9rem', fontWeight: 700, fontFamily: 'var(--font-mono)', color: 'var(--brand-primary)' }} className="tabular-nums">
                  {courseProgressPct}% COMPLETED
                </div>
                <div style={{ fontSize: '10px', fontFamily: 'var(--font-mono)', color: 'var(--text-muted)' }} className="tabular-nums">
                  {completedLessonsInCourse} OF {totalLessonsInCourse} LESSONS
                </div>
              </div>
              <Button
                variant="secondary"
                size="sm"
                onClick={() => navigateTo('/app/learn')}
                icon={<Icon name="map" size={15} />}
              >
                View Learning Path
              </Button>
            </div>
          </div>

          <ProgressBar progress={courseProgressPct} height={8} />

          {/* Quick Actions Bar */}
          <div
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: '10px',
              flexWrap: 'wrap',
              marginTop: '18px',
              paddingTop: '16px',
              borderTop: '1px solid var(--border-subtle)'
            }}
          >
            <Button
              variant="outline"
              size="sm"
              onClick={() => navigateTo('/app/practice?tab=challenges')}
              icon={<Icon name="code" size={15} />}
            >
              View All Challenges
            </Button>
            <Button
              variant="outline"
              size="sm"
              onClick={() => navigateTo('/app/projects')}
              icon={<Icon name="folder" size={15} />}
            >
              View Projects
            </Button>
            <Button
              variant="outline"
              size="sm"
              onClick={() => navigateTo('/app/profile?section=achievements')}
              icon={<Icon name="trophy" size={15} />}
            >
              Achievements
            </Button>
            <Button
              variant="outline"
              size="sm"
              onClick={() => navigateTo('/app/profile')}
              icon={<Icon name="user" size={15} />}
            >
              Profile & Settings
            </Button>
          </div>
        </div>
      </FadeContent>

      {/* 4B. RECENT ACTIVITY & RECOMMENDED NEXT LESSON */}
      <div
        style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 290px), 1fr))',
          gap: '20px',
          marginTop: '24px'
        }}
      >
        <div
          style={{
            backgroundColor: 'var(--bg-surface)',
            border: '1px solid var(--border-default)',
            borderRadius: 'var(--radius-lg)',
            padding: '22px'
          }}
        >
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '14px' }}>
            <h3 style={{ fontSize: '1rem', fontWeight: 700, color: 'var(--text-primary)', margin: 0, fontFamily: 'var(--font-display)' }}>
              Recent Activity
            </h3>
            <span style={{ fontSize: '10px', fontFamily: 'var(--font-mono)', color: 'var(--text-muted)' }}>
              LAST SESSIONS
            </span>
          </div>
          {recentSessions.length === 0 ? (
            <p style={{ fontSize: '0.85rem', color: 'var(--text-secondary)', margin: 0, lineHeight: 1.5 }}>
              No sessions logged yet. Complete your first lesson or challenge to start building your activity history.
            </p>
          ) : (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
              {recentSessions.map((item) => (
                <div
                  key={item.date}
                  style={{
                    display: 'flex',
                    justifyContent: 'space-between',
                    alignItems: 'center',
                    padding: '8px 12px',
                    borderRadius: 'var(--radius-sm)',
                    backgroundColor: 'var(--bg-surface-subtle)',
                    border: '1px solid var(--border-subtle)',
                    gap: '12px'
                  }}
                >
                  <div style={{ display: 'flex', flexDirection: 'column', minWidth: 0 }}>
                    <span style={{ fontFamily: 'var(--font-mono)', fontSize: '0.8rem', fontWeight: 600, color: 'var(--text-primary)' }}>
                      {formatActivityDateLabel(item.date)}
                    </span>
                    <span style={{ fontFamily: 'var(--font-mono)', fontSize: '0.7rem', color: 'var(--text-muted)' }}>
                      {item.date}{item.lessonsCount > 0 ? ` · ${item.lessonsCount} ${item.lessonsCount === 1 ? 'lesson' : 'lessons'}` : ''}
                    </span>
                  </div>
                  <span style={{ fontFamily: 'var(--font-mono)', fontSize: '0.8rem', fontWeight: 700, color: 'var(--brand-primary)', flexShrink: 0 }} className="tabular-nums">
                    +{item.xp} XP
                  </span>
                </div>
              ))}
            </div>
          )}
        </div>

        <div
          style={{
            backgroundColor: 'var(--bg-surface)',
            border: '1px solid var(--border-default)',
            borderRadius: 'var(--radius-lg)',
            padding: '22px',
            display: 'flex',
            flexDirection: 'column',
            justifyContent: 'space-between',
            gap: '14px'
          }}
        >
          <div>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '8px', gap: '8px' }}>
              <span style={{ fontSize: '10px', fontFamily: 'var(--font-mono)', fontWeight: 700, color: isCourseCompleted ? 'var(--success-text)' : 'var(--brand-primary)', letterSpacing: '0.06em' }}>
                {isCourseCompleted ? 'NEXT STEP' : 'RECOMMENDED NEXT LESSON'}
              </span>
              <span style={{ fontSize: '11px', fontFamily: 'var(--font-mono)', color: 'var(--text-muted)' }}>
                {isCourseCompleted ? 'PRACTICE MODE' : `~${activeLesson?.estimatedMinutes || 5} MIN`}
              </span>
            </div>
            <h3 style={{ fontSize: '1.05rem', fontWeight: 700, color: 'var(--text-primary)', margin: '0 0 6px', fontFamily: 'var(--font-display)' }}>
              {isCourseCompleted ? 'Coding Challenges & Projects' : (activeLesson?.title || 'Start Foundations')}
            </h3>
            <p style={{ fontSize: '0.85rem', color: 'var(--text-secondary)', margin: 0, lineHeight: 1.5 }}>
              {isCourseCompleted
                ? `You have completed ${course.title}. Apply what you learned with real coding challenges and guided projects.`
                : `${activeUnit?.title || course.title} — ${activeLesson?.description || 'Interactive step-by-step practice.'}`}
            </p>
          </div>
          <div>
            <Button
              variant="secondary"
              size="sm"
              onClick={() => (isCourseCompleted ? navigateTo('/app/practice?tab=challenges') : handleContinueClick())}
              icon={<Icon name="arrow-right" size={15} />}
              iconPosition="right"
            >
              {isCourseCompleted
                ? 'Explore Challenges'
                : completedLessonsInCourse === 0 && !isResumed
                ? 'Start First Lesson'
                : 'Open Next Lesson'}
            </Button>
          </div>
        </div>
      </div>

      {/* 5. COURSE EXPLORER */}
      <CourseExplorer />
    </div>
  );
};
