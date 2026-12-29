import React from 'react';
import { useApp } from '../context/AppContext';
import { Icon } from '../components/ui/Icon';
import { Button } from '../components/common/Button';
import { ProgressBar } from '../components/common/ProgressBar';
import { StreakRescueModal } from '../components/common/StreakRescueModal';
import { ModelViewerFrame } from '../components/common/ModelViewerFrame';
import { progressionService } from '../services/progressionService';
import { CourseExplorer } from '../components/courses/CourseExplorer';
import { BlurText, CountUp, FadeContent } from '../components/reactbits';

// Circular SVG Daily Goal Ring with Stitch Cyan-Violet Arc
const DailyGoalRing: React.FC<{
  earned: number;
  target: number;
  size?: number;
}> = ({ earned, target, size = 110 }) => {
  const strokeWidth = 8;
  const radius = (size - strokeWidth) / 2;
  const circumference = 2 * Math.PI * radius;
  const percentage = Math.min(100, Math.round((earned / (target || 50)) * 100));
  const offset = circumference - (percentage / 100) * circumference;

  return (
    <div style={{ position: 'relative', width: size, height: size, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
      <svg width={size} height={size} style={{ transform: 'rotate(-90deg)' }}>
        <circle
          cx={size / 2}
          cy={size / 2}
          r={radius}
          stroke="var(--border-default)"
          strokeWidth={strokeWidth}
          fill="transparent"
        />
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
            filter: 'drop-shadow(0 0 6px rgba(142, 168, 255, 0.32))'
          }}
        />
      </svg>
      <div style={{ position: 'absolute', textAlign: 'center', display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
        <span style={{ fontSize: '1.25rem', fontWeight: 700, fontFamily: 'var(--font-mono)', color: 'var(--text-primary)', lineHeight: 1 }}>
          {percentage}%
        </span>
        <span style={{ fontSize: '9px', fontWeight: 700, color: 'var(--brand-primary)', textTransform: 'uppercase', letterSpacing: '0.08em', marginTop: '2px', fontFamily: 'var(--font-mono)' }}>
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
    freezeInventory,
    streakRescuePending,
    dismissStreakRescue,
    isStreakAtRisk
  } = useApp();

  const getGreeting = () => {
    const hour = new Date().getHours();
    if (hour < 12) return 'Good morning';
    if (hour < 18) return 'Good afternoon';
    return 'Good evening';
  };

  const isCourseCompleted = progressionService.getNextLesson(userProgress, course) === null && userProgress.completedLessonIds.length > 0;
  const nextLessonId = progressionService.getNextLesson(userProgress, course) || '1.1';
  const unresolvedMistakes = mistakes.filter(m => !m.resolved);
  const primaryWeakness = unresolvedMistakes[0];

  let activeUnit = course.units[0];
  let activeSkill = course.units[0]?.skills[0];
  let activeLesson = activeSkill?.lessons[0];

  for (const unit of course.units) {
    for (const skill of unit.skills) {
      const foundLesson = skill.lessons.find(l => l.id === nextLessonId);
      if (foundLesson) {
        activeUnit = unit;
        activeSkill = skill;
        activeLesson = foundLesson;
        break;
      }
    }
  }

  let totalLessonsCount = 0;
  for (const unit of course.units) {
    for (const skill of unit.skills) {
      totalLessonsCount += skill.lessons.length;
    }
  }
  const completedLessonsCount = userProgress.completedLessonIds.length;
  const courseProgressPct = totalLessonsCount > 0 ? Math.round((completedLessonsCount / totalLessonsCount) * 100) : 0;

  const unitLessons = activeUnit ? activeUnit.skills.flatMap(s => s.lessons) : [];
  const completedUnitLessons = unitLessons.filter(l => userProgress.completedLessonIds.includes(l.id)).length;
  const unitProgressPct = unitLessons.length > 0 ? Math.round((completedUnitLessons / unitLessons.length) * 100) : 0;

  const heatmapDays = React.useMemo(() => {
    const days: Array<{ date: string; dayNumber: number; xp: number; hasActivity: boolean; isToday: boolean }> = [];
    const today = new Date();

    for (let i = 29; i >= 0; i--) {
      const d = new Date(today);
      d.setDate(today.getDate() - i);
      const dateStr = d.toISOString().split('T')[0];
      const match = userProgress.activityHistory?.find(a => a.date === dateStr);
      const isToday = i === 0;

      days.push({
        date: dateStr,
        dayNumber: d.getDate(),
        xp: match?.xp || 0,
        hasActivity: Boolean(match && match.xp > 0),
        isToday
      });
    }
    return days;
  }, [userProgress.activityHistory]);

  const weeklyData = React.useMemo(() => {
    const past7Days: Array<{ label: string; date: string; xp: number; isToday: boolean }> = [];
    const today = new Date();

    for (let i = 6; i >= 0; i--) {
      const d = new Date(today);
      d.setDate(today.getDate() - i);
      const dateStr = d.toISOString().split('T')[0];
      const match = userProgress.activityHistory?.find(a => a.date === dateStr);
      const dayName = d.toLocaleDateString('en-US', { weekday: 'short' });

      past7Days.push({
        label: dayName,
        date: dateStr,
        xp: match?.xp || 0,
        isToday: i === 0
      });
    }
    return past7Days;
  }, [userProgress.activityHistory]);

  const maxWeeklyXp = Math.max(100, ...weeklyData.map(d => d.xp));
  const totalWeeklyXp = weeklyData.reduce((acc, curr) => acc + curr.xp, 0);

  const dailyXpTarget = userProgress.dailyGoal?.xpTarget || userProgress.dailyGoalXp || 50;
  const dailyXpEarned = userProgress.dailyGoal?.xpEarned || userProgress.dailyGoalEarnedXp || 0;

  return (
    <div style={{ maxWidth: '1240px', margin: '0 auto', padding: '28px 24px 80px' }} className="animate-fade-in">
      <StreakRescueModal
        isOpen={streakRescuePending}
        streak={userProgress.streak}
        remainingFreezes={freezeInventory}
        onDismiss={dismissStreakRescue}
        onGoToFixItLab={() => navigateTo('/app/review')}
      />

      {/* At-Risk Streak Warning Banner */}
      {isStreakAtRisk && (
        <div
          style={{
            background: 'linear-gradient(90deg, rgba(239, 68, 68, 0.15) 0%, rgba(121, 40, 202, 0.15) 100%)',
            border: '1px solid #EF4444',
            borderRadius: 'var(--radius-lg)',
            padding: '14px 20px',
            marginBottom: '24px',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            gap: '12px',
            boxShadow: '0 0 16px rgba(239, 68, 68, 0.2)'
          }}
        >
          <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
            <Icon name="flame" size={20} style={{ color: '#EF4444', flexShrink: 0 }} />
            <div>
              <div style={{ fontWeight: 700, fontSize: '0.9375rem', color: 'var(--text-primary)', fontFamily: 'var(--font-display)' }}>
                {userProgress.streak}-day streak at risk
              </div>
              <div style={{ fontSize: '0.8125rem', color: 'var(--text-secondary)' }}>
                Complete one lesson or practice drill today to keep your streak active.
              </div>
            </div>
          </div>
          <Button variant="primary" size="sm" onClick={() => startLesson(nextLessonId)}>
            Practice Now
          </Button>
        </div>
      )}

      {/* Dashboard Top Header */}
      <div style={{ marginBottom: '28px', display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', flexWrap: 'wrap', gap: '16px', paddingBottom: '20px', borderBottom: '1px solid var(--border-default)' }}>
        <div>
          <h1
            style={{
              fontSize: '2rem',
              fontWeight: 700,
              letterSpacing: '-0.03em',
              color: 'var(--text-primary)',
              fontFamily: 'var(--font-display)',
              margin: 0
            }}
          >
            <BlurText as="span" text={`${getGreeting()}, ${userProgress.name.split(' ')[0]}`} delayMs={35} />
          </h1>
          <p style={{ color: 'var(--text-secondary)', fontSize: '0.9375rem', margin: '4px 0 0' }}>
            {course.title} · <span style={{ fontFamily: 'var(--font-mono)' }}>{completedLessonsCount}</span> of <span style={{ fontFamily: 'var(--font-mono)' }}>{totalLessonsCount}</span> lessons completed
          </p>
        </div>

        <div style={{ display: 'flex', alignItems: 'center', gap: '16px', fontFamily: 'var(--font-mono)', fontSize: '12px' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '6px', color: 'var(--text-secondary)' }}>
            <span>STREAK</span>
            <strong style={{ color: 'var(--text-primary)' }}>{userProgress.streak}d</strong>
          </div>
          <span style={{ color: 'var(--border-strong)' }}>|</span>
          <div style={{ display: 'flex', alignItems: 'center', gap: '6px', color: 'var(--text-secondary)' }}>
            <span>LEVEL</span>
            <strong style={{ color: 'var(--text-primary)' }}>{userProgress.level || 1}</strong>
          </div>
          <span style={{ color: 'var(--border-strong)' }}>|</span>
          <div style={{ display: 'flex', alignItems: 'center', gap: '6px', color: 'var(--text-secondary)' }}>
            <span>XP</span>
            <strong style={{ color: 'var(--brand-primary)', display: 'inline-flex', alignItems: 'center' }}>
              <CountUp to={userProgress.totalXp} />
            </strong>
          </div>
        </div>
      </div>

      {/* 1. DOMINANT CONTINUE LEARNING BANNER */}
      <div
        style={{
          padding: '28px 32px',
          marginBottom: '28px',
          backgroundColor: 'var(--bg-surface)',
          borderRadius: 'var(--radius-lg)',
          border: '1px solid var(--border-default)',
          borderTop: '2px solid var(--brand-primary)',
          position: 'relative'
        }}
      >
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '24px' }}>
          <div style={{ flex: 1, minWidth: '300px' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '10px' }}>
              <span
                style={{
                  fontFamily: 'var(--font-mono)',
                  fontSize: '11px',
                  fontWeight: 600,
                  color: isCourseCompleted ? 'var(--state-success)' : 'var(--brand-primary)',
                  backgroundColor: isCourseCompleted ? 'var(--success-bg)' : 'var(--brand-light)',
                  padding: '3px 8px',
                  borderRadius: 'var(--radius-sm)',
                  border: isCourseCompleted ? '1px solid var(--success-border)' : '1px solid var(--brand-border)'
                }}
              >
                {isCourseCompleted ? 'Course Complete' : `Unit ${activeUnit?.unitNumber || 1} · ${activeUnit?.title || 'Foundations'}`}
              </span>
              <span style={{ fontSize: '12px', fontFamily: 'var(--font-mono)', color: 'var(--text-muted)' }}>
                {isCourseCompleted ? `${course.units.length}/${course.units.length} units` : `${completedUnitLessons}/${unitLessons.length} lessons in unit`}
              </span>
            </div>

            <h2
              style={{
                fontFamily: 'var(--font-display)',
                fontSize: '1.65rem',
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
                : (activeLesson?.title || 'Next Lesson')}
            </h2>

            <p style={{ fontSize: '0.95rem', color: 'var(--text-secondary)', lineHeight: 1.6, maxWidth: '640px', marginBottom: '18px' }}>
              {isCourseCompleted
                ? 'All structured lessons in this track are complete. Continue practicing in the Coding Playground or review concepts in the Fix-It Lab.'
                : (activeLesson?.description || 'Interactive lesson with concept explanation, output prediction, code completion, debugging, and live execution.')}
            </p>

            <div style={{ display: 'flex', alignItems: 'center', gap: '18px', flexWrap: 'wrap', marginBottom: '18px', fontSize: '12px', fontFamily: 'var(--font-mono)', color: 'var(--text-secondary)' }}>
              <span>{isCourseCompleted ? 'Track Completed' : `~${activeLesson?.estimatedMinutes || 8} min`}</span>
              <span>•</span>
              <span>{unitProgressPct}% unit progress</span>
            </div>

            <div style={{ maxWidth: '420px' }}>
              <ProgressBar progress={isCourseCompleted ? 100 : unitProgressPct} height={6} />
            </div>
          </div>

          <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'flex-end', justifyContent: 'center', gap: '8px' }}>
            {isCourseCompleted ? (
              <Button
                variant="primary"
                size="lg"
                onClick={() => navigateTo('/app/practice')}
                icon={<Icon name="terminal" size={18} fill="var(--text-on-brand)" />}
                iconPosition="left"
                style={{ padding: '12px 28px', fontSize: '0.95rem', minWidth: '220px' }}
              >
                Open Playground
              </Button>
            ) : (
              <Button
                variant="primary"
                size="lg"
                onClick={() => startLesson(nextLessonId)}
                icon={<Icon name="player-play" size={18} fill="var(--text-on-brand)" />}
                iconPosition="left"
                style={{ padding: '12px 28px', fontSize: '0.95rem', minWidth: '220px' }}
              >
                {userProgress.completedLessonIds.length === 0 ? 'Start Lesson 1.1' : 'Continue Lesson'}
              </Button>
            )}
            <span style={{ fontFamily: 'var(--font-mono)', fontSize: '11px', color: 'var(--text-muted)' }}>
              {isCourseCompleted ? 'Practice in sandbox' : `Lesson ${nextLessonId}`}
            </span>
          </div>
        </div>
      </div>

      {/* 2. STATS ROW: DAILY GOAL FUEL + 30-DAY RADAR + WEEKLY RHYTHM */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))', gap: '20px', marginBottom: '28px' }}>
        
        {/* A. Daily Fuel Ring */}
        <div
          style={{
            backgroundColor: 'var(--bg-surface)',
            border: '1px solid var(--border-default)',
            borderRadius: 'var(--radius-lg)',
            padding: '24px'
          }}
        >
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '18px' }}>
            <div>
              <h3 style={{ fontSize: '1.05rem', fontWeight: 700, color: 'var(--text-primary)', margin: 0, fontFamily: 'var(--font-display)' }}>
                Daily XP Goal
              </h3>
              <span style={{ fontSize: '11px', fontFamily: 'var(--font-mono)', color: 'var(--text-secondary)' }}>
                DAILY TARGET
              </span>
            </div>
            <span
              style={{
                fontFamily: 'var(--font-mono)',
                fontSize: '10px',
                fontWeight: 700,
                color: dailyXpEarned >= dailyXpTarget ? 'var(--state-success)' : 'var(--brand-primary)',
                backgroundColor: dailyXpEarned >= dailyXpTarget ? 'var(--success-bg)' : 'var(--brand-light)',
                padding: '2px 8px',
                borderRadius: 'var(--radius-xs)',
                border: dailyXpEarned >= dailyXpTarget ? '1px solid var(--success-border)' : '1px solid var(--brand-border)'
              }}
            >
              {dailyXpEarned >= dailyXpTarget ? 'COMPLETED' : 'IN PROGRESS'}
            </span>
          </div>

          <div style={{ display: 'flex', alignItems: 'center', gap: '24px' }}>
            <DailyGoalRing earned={dailyXpEarned} target={dailyXpTarget} size={110} />
            
            <div style={{ display: 'flex', flexDirection: 'column', gap: '12px', flex: 1 }}>
              <div>
                <div style={{ fontSize: '10px', fontWeight: 700, color: 'var(--text-muted)', textTransform: 'uppercase', fontFamily: 'var(--font-mono)' }}>
                  XP EARNED
                </div>
                <div style={{ fontSize: '1.25rem', fontWeight: 700, color: 'var(--text-primary)', fontFamily: 'var(--font-mono)' }}>
                  {dailyXpEarned} <span style={{ fontSize: '0.85rem', color: 'var(--text-secondary)' }}>/ {dailyXpTarget} XP</span>
                </div>
              </div>

              <div>
                <div style={{ fontSize: '10px', fontWeight: 700, color: 'var(--text-muted)', textTransform: 'uppercase', fontFamily: 'var(--font-mono)' }}>
                  LESSONS TODAY
                </div>
                <div style={{ fontSize: '0.95rem', fontWeight: 700, color: 'var(--text-secondary)', fontFamily: 'var(--font-mono)' }}>
                  {userProgress.dailyGoal?.lessonsCompleted || (dailyXpEarned > 0 ? 1 : 0)} / {userProgress.dailyGoal?.lessonsTarget || 2} lessons
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* B. Streak Calendar: 30-Day Activity Heatmap */}
        <div
          style={{
            backgroundColor: 'var(--bg-surface)',
            border: '1px solid var(--border-default)',
            borderRadius: 'var(--radius-lg)',
            padding: '24px'
          }}
        >
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '14px', flexWrap: 'wrap', gap: '8px' }}>
            <div>
              <div style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
                <Icon name="flame" size={18} style={{ color: 'var(--brand-primary)' }} />
                <h3 style={{ fontSize: '1.05rem', fontWeight: 700, color: 'var(--text-primary)', margin: 0, fontFamily: 'var(--font-display)' }}>
                  {userProgress.streak}-Day Streak
                </h3>
              </div>
              <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginTop: '4px' }}>
                <span style={{ fontSize: '11px', fontFamily: 'var(--font-mono)', color: 'var(--text-secondary)' }}>
                  30-DAY ACTIVITY
                </span>
                <span
                  style={{
                    fontSize: '10px',
                    fontFamily: 'var(--font-mono)',
                    fontWeight: 700,
                    color: 'var(--state-success)',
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
            <span style={{ fontSize: '10px', fontFamily: 'var(--font-mono)', fontWeight: 700, color: 'var(--text-secondary)', backgroundColor: 'var(--bg-surface-subtle)', padding: '2px 8px', borderRadius: 'var(--radius-xs)' }}>
              BEST: {Math.max(userProgress.streak, userProgress.bestStreak || userProgress.streak)}D
            </span>
          </div>

          {/* 30-Day Heatmap Grid */}
          <div
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(10, 1fr)',
              gap: '6px',
              padding: '10px 0'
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

          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginTop: '8px', fontSize: '10px', fontFamily: 'var(--font-mono)', color: 'var(--text-muted)' }}>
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
            padding: '24px'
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
            <div style={{ display: 'flex', alignItems: 'center', gap: '4px', fontSize: '10px', fontFamily: 'var(--font-mono)', color: 'var(--brand-primary)', fontWeight: 700, backgroundColor: 'var(--brand-light)', padding: '2px 8px', borderRadius: 'var(--radius-xs)' }}>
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
              height: '95px',
              padding: '0 4px',
              borderBottom: '1px solid var(--border-default)',
              marginBottom: '10px'
            }}
          >
            {weeklyData.map((d) => {
              const heightPct = Math.min(100, Math.max(14, (d.xp / maxWeeklyXp) * 100));

              return (
                <div key={d.date} style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '4px', flex: 1 }}>
                  <span style={{ fontSize: '9px', fontFamily: 'var(--font-mono)', fontWeight: 700, color: d.xp > 0 ? 'var(--brand-primary)' : 'transparent' }}>
                    {d.xp}
                  </span>
                  <div
                    style={{
                      width: '18px',
                      height: `${heightPct}%`,
                      backgroundColor: d.isToday
                        ? 'var(--brand-primary)'
                        : d.xp > 0
                        ? 'var(--secondary-solid)'
                        : 'var(--bg-surface-subtle)',
                      borderRadius: '2px 2px 0 0',
                      border: d.xp === 0 ? '1px dashed var(--border-default)' : 'none',
                      boxShadow: d.isToday ? 'var(--tactile-primary)' : 'none',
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
            <strong style={{ color: 'var(--text-primary)' }}>{totalWeeklyXp} XP</strong>
          </div>
        </div>
      </div>

      {/* 3. OPTIONAL MISTAKE BANK ALERT */}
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
          <div style={{ display: 'flex', alignItems: 'flex-start', gap: '16px', maxWidth: '720px' }}>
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
            <div>
              <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '4px' }}>
                <span style={{ fontSize: '10px', fontFamily: 'var(--font-mono)', fontWeight: 700, color: 'var(--secondary-text)', textTransform: 'uppercase', letterSpacing: '0.08em' }}>
                  FIX-IT TELEMETRY LAB // ADAPTIVE CALIBRATION
                </span>
                <span style={{ fontSize: '10px', fontFamily: 'var(--font-mono)', backgroundColor: 'var(--error-bg)', color: 'var(--error-text)', fontWeight: 700, padding: '2px 8px', borderRadius: 'var(--radius-xs)', border: '1px solid var(--error-border)' }}>
                  {primaryWeakness.frequency}× MISCONCEPTION
                </span>
              </div>
              <h4 style={{ fontSize: '1rem', fontWeight: 700, color: 'var(--text-primary)', margin: '0 0 4px', fontFamily: 'var(--font-display)' }}>
                {primaryWeakness.conceptName}: {primaryWeakness.explanation}
              </h4>
              <p style={{ fontSize: '0.85rem', color: 'var(--text-secondary)', margin: 0, lineHeight: 1.5 }}>
                Repair faulty cognitive heuristics and verify algorithmic correctness before ascending to higher tiers.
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

      {/* 4. TRACK MATRIX CURRICULUM OVERVIEW */}
      <FadeContent>
        <div
          style={{
            backgroundColor: 'var(--bg-surface)',
            border: '1px solid var(--border-default)',
            borderRadius: 'var(--radius-xl)',
            padding: '24px'
          }}
        >
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '16px', flexWrap: 'wrap', gap: '12px' }}>
            <div>
              <h3 style={{ fontSize: '1.15rem', fontWeight: 700, color: 'var(--text-primary)', margin: 0, fontFamily: 'var(--font-display)' }}>
                {course.title} Overview
              </h3>
              <span style={{ fontSize: '11px', fontFamily: 'var(--font-mono)', color: 'var(--text-secondary)' }}>
                {course.units.length} UNITS • {totalLessonsCount} INTERACTIVE LESSONS
              </span>
            </div>

            <div style={{ display: 'flex', alignItems: 'center', gap: '14px' }}>
              <div style={{ textAlign: 'right' }}>
                <div style={{ fontSize: '0.9rem', fontWeight: 700, fontFamily: 'var(--font-mono)', color: 'var(--brand-primary)' }}>
                  {courseProgressPct}% COMPLETED
                </div>
                <div style={{ fontSize: '10px', fontFamily: 'var(--font-mono)', color: 'var(--text-muted)' }}>
                  {completedLessonsCount} OF {totalLessonsCount} LESSONS
                </div>
              </div>
              <Button
                variant="secondary"
                size="sm"
                onClick={() => navigateTo('/app/learn')}
                icon={<Icon name="map" size={15} />}
              >
                Open Learning Path
              </Button>
            </div>
          </div>

          <ProgressBar progress={courseProgressPct} height={8} />
        </div>
      </FadeContent>

      {/* 4B. RECENT ACTIVITY & RECOMMENDED NEXT LESSON */}
      <div
        style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 320px), 1fr))',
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
          {(() => {
            const recent = [...(userProgress.activityHistory || [])]
              .filter((a) => a.xp > 0)
              .sort((a, b) => b.date.localeCompare(a.date))
              .slice(0, 4);
            if (recent.length === 0) {
              return (
                <p style={{ fontSize: '0.85rem', color: 'var(--text-secondary)', margin: 0, lineHeight: 1.5 }}>
                  No sessions logged yet. Complete your first lesson to start building your activity history.
                </p>
              );
            }
            return (
              <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
                {recent.map((item) => (
                  <div
                    key={item.date}
                    style={{
                      display: 'flex',
                      justifyContent: 'space-between',
                      alignItems: 'center',
                      padding: '8px 12px',
                      borderRadius: 'var(--radius-sm)',
                      backgroundColor: 'var(--bg-surface-subtle)',
                      border: '1px solid var(--border-subtle)'
                    }}
                  >
                    <span style={{ fontFamily: 'var(--font-mono)', fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                      {item.date}
                    </span>
                    <span style={{ fontFamily: 'var(--font-mono)', fontSize: '0.8rem', fontWeight: 700, color: 'var(--brand-primary)' }}>
                      +{item.xp} XP
                    </span>
                  </div>
                ))}
              </div>
            );
          })()}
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
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '8px' }}>
              <span style={{ fontSize: '10px', fontFamily: 'var(--font-mono)', fontWeight: 700, color: 'var(--brand-primary)', letterSpacing: '0.06em' }}>
                RECOMMENDED NEXT LESSON
              </span>
              <span style={{ fontSize: '11px', fontFamily: 'var(--font-mono)', color: 'var(--text-muted)' }}>
                ~{activeLesson?.estimatedMinutes || 5} MIN
              </span>
            </div>
            <h3 style={{ fontSize: '1.05rem', fontWeight: 700, color: 'var(--text-primary)', margin: '0 0 6px', fontFamily: 'var(--font-display)' }}>
              {isCourseCompleted ? 'Practice Sandbox & Projects' : (activeLesson?.title || 'Start Foundations')}
            </h3>
            <p style={{ fontSize: '0.85rem', color: 'var(--text-secondary)', margin: 0, lineHeight: 1.5 }}>
              {isCourseCompleted
                ? `You have completed ${course.title}. Sharpen your skills with coding challenges and projects.`
                : `${activeUnit?.title || course.title} — ${activeLesson?.description || 'Interactive step-by-step practice.'}`}
            </p>
          </div>
          <div>
            <Button
              variant="secondary"
              size="sm"
              onClick={() => (isCourseCompleted ? navigateTo('/app/practice') : startLesson(nextLessonId))}
              icon={<Icon name="arrow-right" size={15} />}
              iconPosition="right"
            >
              {isCourseCompleted ? 'Open Practice' : 'Start Next Lesson'}
            </Button>
          </div>
        </div>
      </div>

      {/* 5. COURSE EXPLORER */}
      <CourseExplorer />

    </div>
  );
};
