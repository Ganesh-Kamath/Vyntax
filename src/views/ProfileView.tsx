import React, { useState, useEffect } from 'react';
import { useApp } from '../context/AppContext';
import { Icon } from '../components/ui/Icon';
import { Badge } from '../components/common/Badge';
import { Button } from '../components/common/Button';
import { Modal } from '../components/common/Modal';
import { ProgressBar } from '../components/common/ProgressBar';
import { progressionService } from '../services/progressionService';
import { sound } from '../utils/audio';
import { AVATAR_PRESETS, DEFAULT_AVATAR_URL, resolveSafeAvatarUrl } from '../utils/avatar';

import { ImportMode } from '../services/dataManagementService';

export const ProfileView: React.FC = () => {
  const {
    course,
    userProfile,
    currentRoute,
    navigateTo,
    theme,
    themePreference,
    setThemePreference,
    soundEnabled,
    toggleSound,
    reducedMotion,
    toggleReducedMotion,
    updateProfile,
    resetProgress,
    exportProgress,
    importProgressDetailed
  } = useApp();

  const dailyGoalState = progressionService.getDailyGoalState(userProfile);
  const stats = progressionService.getStudentStats(userProfile, course);
  const achievementsList = userProfile.achievements || [];

  useEffect(() => {
    if (currentRoute.includes('section=achievements')) {
      const el = document.getElementById('achievements');
      if (el) {
        el.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    }
  }, [currentRoute]);

  // Modals
  const [showEditProfileModal, setShowEditProfileModal] = useState<boolean>(false);
  const [showResetConfirmModal, setShowResetConfirmModal] = useState<boolean>(false);
  const [showImportModal, setShowImportModal] = useState<boolean>(false);
  const [showShortcutsModal, setShowShortcutsModal] = useState<boolean>(false);
  const [importJsonText, setImportJsonText] = useState<string>('');
  const [importMode, setImportMode] = useState<ImportMode>('replace');
  const [importReplaceConfirmed, setImportReplaceConfirmed] = useState<boolean>(false);
  const [importError, setImportError] = useState<string | null>(null);
  const [resetConfirmed, setResetConfirmed] = useState<boolean>(false);
  const [dataStatus, setDataStatus] = useState<{ type: 'success' | 'error'; message: string } | null>(null);

  // Edit profile form state
  const [editName, setEditName] = useState<string>(userProfile.name || 'Learner');
  const [editUsername, setEditUsername] = useState<string>(userProfile.username || 'learner');
  const displayAvatar = resolveSafeAvatarUrl(userProfile.avatarUrl);
  const [editAvatarUrl, setEditAvatarUrl] = useState<string>(displayAvatar);

  const handleSaveProfile = () => {
    sound.playSuccess();
    updateProfile({
      name: editName.trim() || 'Learner',
      username: editUsername.trim() || 'learner',
      avatarUrl: editAvatarUrl
    });
    setShowEditProfileModal(false);
  };

  const handleSelectDailyGoal = (xpTarget: number) => {
    sound.playClick();
    updateProfile({
      dailyGoalXp: xpTarget
    });
  };

  const handleExportData = () => {
    sound.playClick();
    try {
      const jsonStr = exportProgress();
      const blob = new Blob([jsonStr], { type: 'application/json' });
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = `vyntax-progress-backup-${new Date().toISOString().slice(0, 10)}.json`;
      document.body.appendChild(a);
      a.click();
      document.body.removeChild(a);
      URL.revokeObjectURL(url);
      setDataStatus({ type: 'success', message: 'Backup exported safely without sensitive credentials.' });
    } catch {
      setDataStatus({ type: 'error', message: 'Unable to generate JSON backup file in this browser.' });
    }
  };

  const handleImportFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setImportError(null);
    if (file.size > 2 * 1024 * 1024) {
      setImportError('Backup file exceeds the 2 MB safety limit.');
      return;
    }
    const reader = new FileReader();
    reader.onload = () => {
      setImportJsonText(typeof reader.result === 'string' ? reader.result : '');
    };
    reader.onerror = () => {
      setImportError('Could not read the selected file.');
    };
    reader.readAsText(file);
  };

  const handleImportSubmit = () => {
    setImportError(null);
    if (!importJsonText.trim()) {
      setImportError('Please upload a .json backup file or paste exported JSON text.');
      return;
    }
    if (importMode === 'replace' && !importReplaceConfirmed) {
      setImportError('Please confirm replacement or switch to Merge Progress.');
      return;
    }
    const result = importProgressDetailed(importJsonText.trim(), { mode: importMode });
    if (result.success) {
      sound.playSuccess();
      setShowImportModal(false);
      setImportJsonText('');
      setImportReplaceConfirmed(false);
      setDataStatus({
        type: 'success',
        message: importMode === 'merge' ? 'Backup merged into your current progress.' : 'Backup validated and restored cleanly.'
      });
    } else {
      sound.playError();
      setImportError(result.error || 'Invalid backup JSON format. Your existing progress was not modified.');
    }
  };

  const handleResetAll = () => {
    if (!resetConfirmed) return;
    sound.playClick();
    resetProgress();
    setResetConfirmed(false);
    setShowResetConfirmModal(false);
    navigateTo('/app');
  };

  return (
    <div style={{ maxWidth: '1080px', margin: '0 auto', padding: 'clamp(16px, 3vw, 28px) clamp(12px, 3vw, 24px) 84px' }} className="animate-fade-in">
      {/* 1. Profile Header Hero */}
      <div
        className="card-plate"
        style={{
          padding: 'clamp(18px, 3vw, 28px)',
          marginBottom: '28px',
          borderLeft: '6px solid var(--brand-primary)',
          backgroundColor: 'var(--bg-surface)'
        }}
      >
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: '20px' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '20px', flexWrap: 'wrap' }}>
            <div style={{ position: 'relative' }}>
              <img
                src={displayAvatar}
                onError={(e) => { (e.currentTarget as HTMLImageElement).src = DEFAULT_AVATAR_URL; }}
                alt={`${userProfile.name} avatar`}
                style={{
                  width: '88px',
                  height: '88px',
                  borderRadius: '22px',
                  objectFit: 'cover',
                  border: '3px solid var(--brand-primary)',
                  boxShadow: '0 4px 0 var(--brand-bevel)',
                  backgroundColor: 'var(--bg-surface-subtle)'
                }}
              />
              <div style={{ 
                position: 'absolute', 
                bottom: '-10px', 
                left: '50%', 
                transform: 'translateX(-50%)',
                backgroundColor: 'var(--brand-primary)',
                color: 'var(--text-on-brand)',
                padding: '2px 10px',
                borderRadius: '12px',
                fontSize: '0.75rem',
                fontFamily: 'var(--font-display)',
                fontWeight: 900,
                border: '2px solid var(--bg-surface)',
                boxShadow: '0 2px 0 var(--brand-bevel)',
                whiteSpace: 'nowrap'
              }}>
                LVL {stats.level}
              </div>
            </div>

            <div style={{ minWidth: 0 }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '10px', flexWrap: 'wrap', marginBottom: '4px' }}>
                <h1 style={{ fontFamily: 'var(--font-display)', fontSize: 'clamp(1.45rem, 3vw, 1.9rem)', fontWeight: 800, color: 'var(--text-primary)', margin: 0, letterSpacing: '-0.02em', overflowWrap: 'anywhere' }}>
                  {userProfile.name}
                </h1>
                <button
                  type="button"
                  onClick={() => {
                    sound.playClick();
                    setEditName(userProfile.name || 'Learner');
                    setEditUsername(userProfile.username || 'learner');
                    setEditAvatarUrl(displayAvatar);
                    setShowEditProfileModal(true);
                  }}
                  style={{
                    backgroundColor: 'var(--bg-surface-subtle)',
                    border: '1.5px solid var(--border-default)',
                    boxShadow: '0 1px 0 var(--border-default)',
                    borderRadius: '8px',
                    padding: '5px 10px',
                    fontSize: '0.75rem',
                    fontWeight: 700,
                    color: 'var(--text-primary)',
                    cursor: 'pointer',
                    display: 'inline-flex',
                    alignItems: 'center',
                    gap: '4px'
                  }}
                  title="Edit your display name & avatar"
                >
                  <Icon name="pencil" size={13} />
                  <span>Edit Profile</span>
                </button>
              </div>

              <div style={{ fontSize: '0.9rem', color: 'var(--text-secondary)', marginBottom: '14px', fontWeight: 500 }}>
                @{userProfile.username} • {course?.title || 'Python'} learner
              </div>

              <div style={{ display: 'flex', alignItems: 'center', gap: '10px', flexWrap: 'wrap' }}>
                <span style={{ display: 'flex', alignItems: 'center', gap: '6px', backgroundColor: 'var(--bg-surface-subtle)', color: 'var(--text-primary)', padding: '5px 12px', borderRadius: 'var(--radius-full)', border: '1px solid var(--border-default)', fontSize: '0.82rem', fontWeight: 600 }}>
                  <Icon name="flame" size={15} style={{ color: 'var(--streak-color)' }} /> <span className="tabular-nums">{stats.currentStreak} day streak</span>
                </span>
                <span style={{ display: 'flex', alignItems: 'center', gap: '6px', backgroundColor: 'var(--bg-surface-subtle)', color: 'var(--text-primary)', padding: '5px 12px', borderRadius: 'var(--radius-full)', border: '1px solid var(--border-default)', fontSize: '0.82rem', fontWeight: 600 }}>
                  <Icon name="trophy" size={15} style={{ color: 'var(--brand-primary)' }} /> <span className="tabular-nums">Best: {stats.bestStreak}d</span>
                </span>
                <span style={{ display: 'flex', alignItems: 'center', gap: '6px', backgroundColor: 'var(--bg-surface-subtle)', color: 'var(--text-primary)', padding: '5px 12px', borderRadius: 'var(--radius-full)', border: '1px solid var(--border-default)', fontSize: '0.82rem', fontWeight: 600 }}>
                  <Icon name="sparkles" size={15} style={{ color: 'var(--warning-text)' }} /> <span className="tabular-nums">{stats.totalXp.toLocaleString()} XP</span>
                </span>
              </div>
            </div>
          </div>

        </div>
      </div>

      {/* 2. Stats Summary Strip (Single Source of Truth) */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 195px), 1fr))', gap: '14px', marginBottom: '28px' }}>
        <div className="card-plate" style={{ padding: '18px', display: 'flex', alignItems: 'center', gap: '14px', backgroundColor: 'var(--bg-surface)' }}>
          <div style={{ width: '42px', height: '42px', borderRadius: '12px', backgroundColor: 'var(--error-bg)', border: '1.5px solid var(--error-border)', display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'var(--error-text)', flexShrink: 0 }}>
            <Icon name="flame" size={22} />
          </div>
          <div style={{ minWidth: 0 }}>
            <div style={{ fontSize: '0.74rem', color: 'var(--text-secondary)', fontWeight: 700, textTransform: 'uppercase', fontFamily: 'var(--font-display)' }}>
              Streak
            </div>
            <div style={{ fontSize: '1.25rem', fontWeight: 800, color: 'var(--text-primary)', fontFamily: 'var(--font-display)' }} className="tabular-nums">
              {stats.currentStreak} {stats.currentStreak === 1 ? 'day' : 'days'}
            </div>
            <div style={{ fontSize: '0.72rem', color: 'var(--text-muted)' }}>Best: {stats.bestStreak}d</div>
          </div>
        </div>

        <div className="card-plate" style={{ padding: '18px', display: 'flex', alignItems: 'center', gap: '14px', backgroundColor: 'var(--bg-surface)' }}>
          <div style={{ width: '42px', height: '42px', borderRadius: '12px', backgroundColor: 'var(--warning-bg)', border: '1.5px solid var(--warning-border)', display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'var(--warning-text)', flexShrink: 0 }}>
            <Icon name="sparkles" size={22} />
          </div>
          <div style={{ minWidth: 0 }}>
            <div style={{ fontSize: '0.74rem', color: 'var(--text-secondary)', fontWeight: 700, textTransform: 'uppercase', fontFamily: 'var(--font-display)' }}>
              Total XP
            </div>
            <div style={{ fontSize: '1.25rem', fontWeight: 800, color: 'var(--text-primary)', fontFamily: 'var(--font-display)' }} className="tabular-nums">
              {stats.totalXp.toLocaleString()}
            </div>
            <div style={{ fontSize: '0.72rem', color: 'var(--text-muted)' }}>Level {stats.level}</div>
          </div>
        </div>

        <div className="card-plate" style={{ padding: '18px', display: 'flex', alignItems: 'center', gap: '14px', backgroundColor: 'var(--bg-surface)' }}>
          <div style={{ width: '42px', height: '42px', borderRadius: '12px', backgroundColor: 'var(--success-bg)', border: '1.5px solid var(--success-border)', display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'var(--success-text)', flexShrink: 0 }}>
            <Icon name="circle-check" size={22} stroke={2.5} />
          </div>
          <div style={{ minWidth: 0 }}>
            <div style={{ fontSize: '0.74rem', color: 'var(--text-secondary)', fontWeight: 700, textTransform: 'uppercase', fontFamily: 'var(--font-display)' }}>
              Lessons & Units
            </div>
            <div style={{ fontSize: '1.25rem', fontWeight: 800, color: 'var(--text-primary)', fontFamily: 'var(--font-display)' }} className="tabular-nums">
              {stats.lessonsCompleted} <span style={{ fontSize: '0.82rem', color: 'var(--text-muted)', fontWeight: 600 }}>/ {stats.totalLessons}</span>
            </div>
            <div style={{ fontSize: '0.72rem', color: 'var(--text-muted)' }}>{stats.unitsCompleted}/{stats.totalUnits} units finished</div>
          </div>
        </div>

        <div className="card-plate" style={{ padding: '18px', display: 'flex', alignItems: 'center', gap: '14px', backgroundColor: 'var(--bg-surface)' }}>
          <div style={{ width: '42px', height: '42px', borderRadius: '12px', backgroundColor: 'var(--brand-light)', border: '1.5px solid var(--brand-border)', display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'var(--brand-primary)', flexShrink: 0 }}>
            <Icon name="code" size={22} />
          </div>
          <div style={{ minWidth: 0 }}>
            <div style={{ fontSize: '0.74rem', color: 'var(--text-secondary)', fontWeight: 700, textTransform: 'uppercase', fontFamily: 'var(--font-display)' }}>
              Practice & Builds
            </div>
            <div style={{ fontSize: '1.25rem', fontWeight: 800, color: 'var(--text-primary)', fontFamily: 'var(--font-display)' }} className="tabular-nums">
              {stats.challengesCompleted} ch • {stats.projectsCompleted} proj
            </div>
            <div style={{ fontSize: '0.72rem', color: 'var(--text-muted)' }}>{stats.mistakesRepaired} Fix-It repairs</div>
          </div>
        </div>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 300px), 1fr))', gap: '24px', marginBottom: '32px' }}>
        {/* 3. Daily Goal */}
        <div className="card-plate" style={{ padding: '24px', backgroundColor: 'var(--bg-surface)' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '20px' }}>
            <div style={{ width: '38px', height: '38px', borderRadius: '12px', backgroundColor: 'var(--bg-surface-subtle)', border: '1px solid var(--border-default)', display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'var(--brand-primary)' }}>
              <Icon name="target" size={20} />
            </div>
            <h2 style={{ fontFamily: 'var(--font-display)', fontSize: '1.2rem', fontWeight: 800, color: 'var(--text-primary)', margin: 0 }}>
              Daily goal
            </h2>
          </div>
          
          <div style={{ marginBottom: '20px' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '8px', fontSize: '0.85rem', fontWeight: 600 }}>
              <span style={{ color: 'var(--text-secondary)' }}>Today's progress</span>
              <span style={{ color: 'var(--brand-primary)' }} className="tabular-nums">{dailyGoalState.xpEarned} / {dailyGoalState.xpTarget} XP</span>
            </div>
            <ProgressBar progress={dailyGoalState.percentage} height={10} />
            <div style={{ fontSize: '0.82rem', color: 'var(--text-muted)', marginTop: '10px', textAlign: 'center', fontWeight: 500 }}>
              {dailyGoalState.xpTarget - dailyGoalState.xpEarned > 0 
                ? `${dailyGoalState.xpTarget - dailyGoalState.xpEarned} XP remaining to reach today's goal.`
                : "Daily goal achieved."}
            </div>
          </div>

          <Button
            variant="secondary"
            size="md"
            fullWidth
            onClick={() => navigateTo('/app')}
            icon={<Icon name="player-play" size={16} />}
          >
            Continue learning
          </Button>
        </div>

        {/* 4. Achievements Grid */}
        <div id="achievements" className="card-plate" style={{ padding: '24px', backgroundColor: 'var(--bg-surface)' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '8px', marginBottom: '20px' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
              <div style={{ width: '38px', height: '38px', borderRadius: '12px', backgroundColor: 'var(--warning-bg)', border: '1.5px solid var(--warning-border)', display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'var(--warning-text)' }}>
                <Icon name="trophy" size={20} />
              </div>
              <h2 style={{ fontFamily: 'var(--font-display)', fontSize: '1.2rem', fontWeight: 800, color: 'var(--text-primary)', margin: 0 }}>
                Achievements
              </h2>
            </div>
            <Badge variant="brand" size="sm">
              {stats.achievementsUnlocked} / {stats.totalAchievements} Unlocked
            </Badge>
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(min(100%, 155px), 1fr))', gap: '14px' }}>
            {achievementsList.map((item) => (
              <div
                key={item.id}
                style={{
                  display: 'flex',
                  flexDirection: 'column',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                  padding: '16px 12px',
                  backgroundColor: item.unlocked ? 'var(--bg-surface)' : 'var(--bg-surface-subtle)',
                  borderRadius: 'var(--radius-xl)',
                  border: `1.5px solid ${item.unlocked ? 'var(--warning-border)' : 'var(--border-default)'}`,
                  boxShadow: item.unlocked ? 'var(--shadow-sm)' : 'none',
                  textAlign: 'center'
                }}
              >
                <div
                  style={{
                    width: '50px',
                    height: '50px',
                    borderRadius: '50%',
                    backgroundColor: item.unlocked ? 'var(--warning-bg)' : 'var(--bg-surface)',
                    border: `2px solid ${item.unlocked ? 'var(--warning-border)' : 'var(--border-default)'}`,
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    color: item.unlocked ? 'var(--warning-text)' : 'var(--text-muted)',
                    marginBottom: '10px'
                  }}
                >
                  <Icon name={item.unlocked ? 'award' : 'lock'} size={24} stroke={2.5} />
                </div>

                <div>
                  <div style={{ fontSize: '0.84rem', fontFamily: 'var(--font-display)', fontWeight: 800, color: 'var(--text-primary)', marginBottom: '4px', lineHeight: 1.25 }}>
                    {item.title}
                  </div>
                  <p style={{ fontSize: '0.73rem', color: 'var(--text-secondary)', lineHeight: 1.35, margin: '0 0 8px' }}>
                    {item.description}
                  </p>
                </div>

                {!item.unlocked ? (
                  <div style={{ width: '100%' }}>
                    <ProgressBar progress={Math.min(100, (item.progress / Math.max(1, item.maxProgress)) * 100)} height={6} />
                    <span style={{ fontSize: '0.7rem', color: 'var(--text-secondary)', marginTop: '5px', display: 'block', fontWeight: 700 }}>
                      Locked • {item.progress}/{item.maxProgress}
                    </span>
                  </div>
                ) : (
                  <span style={{ fontSize: '0.7rem', color: 'var(--success-text)', fontFamily: 'var(--font-display)', fontWeight: 800, display: 'inline-flex', alignItems: 'center', gap: '3px' }}>
                    <Icon name="check" size={12} stroke={3} /> Unlocked
                  </span>
                )}
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* 5. Preferences Card */}
      <div className="card-plate" style={{ padding: '24px', backgroundColor: 'var(--bg-surface)', marginBottom: '20px' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '20px' }}>
          <div style={{ width: '36px', height: '36px', borderRadius: '10px', backgroundColor: 'var(--bg-surface-subtle)', border: '1px solid var(--border-default)', display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'var(--text-primary)' }}>
            <Icon name="settings" size={18} />
          </div>
          <div>
            <h2 style={{ fontFamily: 'var(--font-display)', fontSize: '1.2rem', fontWeight: 800, color: 'var(--text-primary)', margin: 0 }}>
              Preferences
            </h2>
            <p style={{ margin: 0, fontSize: '0.82rem', color: 'var(--text-secondary)' }}>
              Display, audio, motion, and daily goals save automatically to this browser.
            </p>
          </div>
        </div>

        <div style={{ display: 'flex', flexDirection: 'column', gap: '14px' }}>
          {/* Theme Appearance */}
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: '12px', padding: '14px 16px', backgroundColor: 'var(--bg-surface-subtle)', borderRadius: '12px', border: '1px solid var(--border-default)' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
              <Icon name={theme === 'dark' ? 'moon' : 'sun'} size={18} style={{ color: 'var(--brand-primary)' }} />
              <div>
                <div style={{ fontWeight: 700, fontSize: '0.9rem', color: 'var(--text-primary)' }}>Theme</div>
                <div style={{ fontSize: '0.78rem', color: 'var(--text-muted)' }}>Light, dark, or match OS setting</div>
              </div>
            </div>
            <div style={{ display: 'flex', gap: '6px', flexWrap: 'wrap' }}>
              {(['light', 'dark', 'system'] as const).map((pref) => {
                const active = themePreference === pref;
                return (
                  <button
                    key={pref}
                    type="button"
                    aria-pressed={active}
                    onClick={() => setThemePreference(pref)}
                    style={{
                      padding: '6px 14px',
                      borderRadius: 'var(--radius-full)',
                      border: active ? '1px solid var(--brand-primary)' : '1px solid var(--border-default)',
                      backgroundColor: active ? 'var(--brand-primary)' : 'var(--bg-surface)',
                      color: active ? 'var(--text-on-brand)' : 'var(--text-secondary)',
                      fontWeight: 600,
                      fontSize: '0.8rem',
                      cursor: 'pointer',
                      textTransform: 'capitalize'
                    }}
                  >
                    {pref === 'light' ? 'Light' : pref === 'dark' ? 'Dark' : 'System'}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Audio Effects */}
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '14px 16px', backgroundColor: 'var(--bg-surface-subtle)', borderRadius: '12px', border: '1px solid var(--border-default)' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
              <Icon name={soundEnabled ? 'volume' : 'volume-off'} size={18} style={{ color: 'var(--brand-primary)' }} />
              <div>
                <div style={{ fontWeight: 700, fontSize: '0.9rem', color: 'var(--text-primary)' }}>Sound effects</div>
                <div style={{ fontSize: '0.78rem', color: 'var(--text-muted)' }}>Audio cues for correct answers and completions</div>
              </div>
            </div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
              <button
                onClick={() => sound.playSuccess()}
                disabled={!soundEnabled}
                style={{
                  padding: '5px 10px',
                  borderRadius: '6px',
                  border: '1px solid var(--border-default)',
                  backgroundColor: 'var(--bg-surface)',
                  color: 'var(--text-secondary)',
                  fontSize: '0.75rem',
                  fontWeight: 600,
                  cursor: soundEnabled ? 'pointer' : 'not-allowed',
                  opacity: soundEnabled ? 1 : 0.5
                }}
              >
                Test sound
              </button>
              <button
                onClick={toggleSound}
                style={{
                  padding: '6px 14px',
                  borderRadius: 'var(--radius-full)',
                  border: soundEnabled ? '1px solid var(--brand-primary)' : '1px solid var(--border-default)',
                  backgroundColor: soundEnabled ? 'var(--brand-primary)' : 'var(--bg-surface)',
                  color: soundEnabled ? 'var(--text-on-brand)' : 'var(--text-secondary)',
                  fontWeight: 600,
                  fontSize: '0.8rem',
                  cursor: 'pointer'
                }}
              >
                {soundEnabled ? 'Enabled' : 'Muted'}
              </button>
            </div>
          </div>

          {/* Reduced Motion */}
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '14px 16px', backgroundColor: 'var(--bg-surface-subtle)', borderRadius: '12px', border: '1px solid var(--border-default)' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
              <Icon name="player-pause" size={18} style={{ color: 'var(--brand-primary)' }} />
              <div>
                <div style={{ fontWeight: 700, fontSize: '0.9rem', color: 'var(--text-primary)' }}>Reduced motion</div>
                <div style={{ fontSize: '0.78rem', color: 'var(--text-muted)' }}>Minimize animations across views</div>
              </div>
            </div>
            <button
              onClick={toggleReducedMotion}
              style={{
                padding: '6px 14px',
                borderRadius: 'var(--radius-full)',
                border: reducedMotion ? '1px solid var(--brand-primary)' : '1px solid var(--border-default)',
                backgroundColor: reducedMotion ? 'var(--brand-primary)' : 'var(--bg-surface)',
                color: reducedMotion ? 'var(--text-on-brand)' : 'var(--text-secondary)',
                fontWeight: 600,
                fontSize: '0.8rem',
                cursor: 'pointer'
              }}
            >
              {reducedMotion ? 'Enabled' : 'Disabled'}
            </button>
          </div>

          {/* Daily Goal Target */}
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: '12px', padding: '14px 16px', backgroundColor: 'var(--bg-surface-subtle)', borderRadius: '12px', border: '1px solid var(--border-default)' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
              <Icon name="flame" size={18} style={{ color: 'var(--streak-color)' }} />
              <div>
                <div style={{ fontWeight: 700, fontSize: '0.9rem', color: 'var(--text-primary)' }}>Daily XP target</div>
                <div style={{ fontSize: '0.78rem', color: 'var(--text-muted)' }}>Target XP to maintain streak rhythm</div>
              </div>
            </div>
            <div style={{ display: 'flex', gap: '6px', flexWrap: 'wrap' }}>
              {[10, 20, 30, 50].map((goal) => {
                const active = userProfile.dailyGoalXp === goal;
                return (
                  <button
                    key={goal}
                    onClick={() => handleSelectDailyGoal(goal)}
                    style={{
                      padding: '6px 12px',
                      borderRadius: 'var(--radius-full)',
                      border: active ? '1px solid var(--brand-primary)' : '1px solid var(--border-default)',
                      backgroundColor: active ? 'var(--brand-primary)' : 'var(--bg-surface)',
                      color: active ? 'var(--text-on-brand)' : 'var(--text-secondary)',
                      fontWeight: 700,
                      fontSize: '0.8rem',
                      cursor: 'pointer'
                    }}
                  >
                    {goal} XP
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      </div>

      {/* 6. Data & Backups Card */}
      <div className="card-plate" style={{ padding: '24px', backgroundColor: 'var(--bg-surface)', marginBottom: '20px' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '16px' }}>
          <div style={{ width: '36px', height: '36px', borderRadius: '10px', backgroundColor: 'var(--bg-surface-subtle)', border: '1px solid var(--border-default)', display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'var(--text-primary)' }}>
            <Icon name="database" size={18} />
          </div>
          <div>
            <h2 style={{ fontFamily: 'var(--font-display)', fontSize: '1.2rem', fontWeight: 800, color: 'var(--text-primary)', margin: 0 }}>
              Data & Backups
            </h2>
            <p style={{ margin: 0, fontSize: '0.82rem', color: 'var(--text-secondary)' }}>
              All progress is stored locally in your browser. Export or restore backups at any time.
            </p>
          </div>
        </div>

        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: '12px', padding: '14px 16px', backgroundColor: 'var(--bg-surface-subtle)', borderRadius: '12px', border: '1px solid var(--border-default)' }}>
          <div>
            <div style={{ fontWeight: 700, fontSize: '0.88rem', color: 'var(--text-primary)' }}>Local progress snapshot</div>
            <div style={{ fontSize: '0.78rem', color: 'var(--text-muted)' }}>Export your curriculum progress, challenge history, and XP snapshot</div>
          </div>
          <div style={{ display: 'flex', gap: '8px' }}>
            <Button
              variant="secondary"
              size="sm"
              onClick={handleExportData}
              icon={<Icon name="download" size={14} />}
            >
              Export JSON
            </Button>
            <Button
              variant="secondary"
              size="sm"
              onClick={() => {
                sound.playClick();
                setImportError(null);
                setImportJsonText('');
                setImportMode('replace');
                setImportReplaceConfirmed(false);
                setShowImportModal(true);
              }}
              icon={<Icon name="upload" size={14} />}
            >
              Import JSON
            </Button>
          </div>
        </div>

        {dataStatus && (
          <div
            role={dataStatus.type === 'error' ? 'alert' : 'status'}
            style={{
              marginTop: '12px',
              padding: '10px 14px',
              borderRadius: '10px',
              border: `1px solid ${dataStatus.type === 'error' ? 'var(--error-border)' : 'var(--success-border)'}`,
              backgroundColor: dataStatus.type === 'error' ? 'var(--error-bg)' : 'var(--success-bg)',
              color: dataStatus.type === 'error' ? 'var(--error-text)' : 'var(--success-text)',
              fontSize: '0.82rem',
              fontWeight: 700,
              display: 'flex',
              alignItems: 'center',
              gap: '8px'
            }}
          >
            <Icon name={dataStatus.type === 'error' ? 'alert-triangle' : 'circle-check'} size={16} />
            <span>{dataStatus.message}</span>
          </div>
        )}
      </div>

      {/* 7. About VYNTAX Card */}
      <div className="card-plate" style={{ padding: '24px', backgroundColor: 'var(--bg-surface)', marginBottom: '20px' }}>
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: '12px', marginBottom: '16px' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
            <div style={{ width: '36px', height: '36px', borderRadius: '10px', backgroundColor: 'var(--bg-surface-subtle)', border: '1px solid var(--border-default)', display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'var(--text-primary)' }}>
              <Icon name="info-circle" size={18} />
            </div>
            <div>
              <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                <h2 style={{ fontFamily: 'var(--font-display)', fontSize: '1.2rem', fontWeight: 800, color: 'var(--text-primary)', margin: 0 }}>
                  About VYNTAX
                </h2>
                <Badge variant="brand" size="sm">v2025.1</Badge>
              </div>
              <p style={{ margin: 0, fontSize: '0.82rem', color: 'var(--text-secondary)' }}>
                Client-side Python deliberate practice. Runs locally in your browser.
              </p>
            </div>
          </div>
          <a
            href="mailto:feedback@vyntax.dev?subject=VYNTAX%20Feedback"
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: '6px',
              padding: '6px 12px',
              borderRadius: 'var(--radius-md)',
              border: '1px solid var(--border-default)',
              backgroundColor: 'var(--bg-surface-subtle)',
              color: 'var(--text-secondary)',
              fontSize: '0.8125rem',
              fontWeight: 600,
              textDecoration: 'none'
            }}
          >
            <Icon name="mail" size={14} />
            <span>Send feedback</span>
          </a>
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(180px, 1fr))', gap: '10px' }}>
          <button
            onClick={() => {
              sound.playClick();
              setShowShortcutsModal(true);
            }}
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: '8px',
              padding: '10px 14px',
              borderRadius: 'var(--radius-md)',
              backgroundColor: 'var(--bg-surface-subtle)',
              border: '1px solid var(--border-default)',
              color: 'var(--text-primary)',
              fontSize: '0.84rem',
              fontWeight: 600,
              cursor: 'pointer',
              textAlign: 'left'
            }}
            className="nav-hover-item"
          >
            <Icon name="keyboard" size={16} style={{ color: 'var(--brand-primary)' }} />
            <span>Keyboard shortcuts</span>
          </button>

          <button
            onClick={() => navigateTo('/changelog')}
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: '8px',
              padding: '10px 14px',
              borderRadius: 'var(--radius-md)',
              backgroundColor: 'var(--bg-surface-subtle)',
              border: '1px solid var(--border-default)',
              color: 'var(--text-primary)',
              fontSize: '0.84rem',
              fontWeight: 600,
              cursor: 'pointer',
              textAlign: 'left'
            }}
            className="nav-hover-item"
          >
            <Icon name="sparkles" size={16} style={{ color: 'var(--warning-text)' }} />
            <span>Changelog</span>
          </button>

          <button
            onClick={() => navigateTo('/privacy')}
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: '8px',
              padding: '10px 14px',
              borderRadius: 'var(--radius-md)',
              backgroundColor: 'var(--bg-surface-subtle)',
              border: '1px solid var(--border-default)',
              color: 'var(--text-primary)',
              fontSize: '0.84rem',
              fontWeight: 600,
              cursor: 'pointer',
              textAlign: 'left'
            }}
            className="nav-hover-item"
          >
            <Icon name="shield-check" size={16} style={{ color: 'var(--brand-primary)' }} />
            <span>Privacy policy</span>
          </button>

          <button
            onClick={() => navigateTo('/terms')}
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: '8px',
              padding: '10px 14px',
              borderRadius: 'var(--radius-md)',
              backgroundColor: 'var(--bg-surface-subtle)',
              border: '1px solid var(--border-default)',
              color: 'var(--text-primary)',
              fontSize: '0.84rem',
              fontWeight: 600,
              cursor: 'pointer',
              textAlign: 'left'
            }}
            className="nav-hover-item"
          >
            <Icon name="file-text" size={16} style={{ color: 'var(--text-secondary)' }} />
            <span>Terms of service</span>
          </button>
        </div>
      </div>

      {/* 8. Danger Zone Card */}
      <div
        style={{
          padding: '24px',
          borderRadius: 'var(--radius-xl)',
          backgroundColor: 'var(--bg-surface)',
          border: '1.5px solid var(--error-border)',
          marginBottom: '28px'
        }}
      >
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: '16px' }}>
          <div>
            <h2 style={{ fontFamily: 'var(--font-display)', fontSize: '1.15rem', fontWeight: 800, color: 'var(--error-solid)', margin: '0 0 4px' }}>
              Danger Zone
            </h2>
            <p style={{ margin: 0, fontSize: '0.82rem', color: 'var(--text-secondary)', maxWidth: '580px', lineHeight: 1.5 }}>
              Permanently reset your XP, streaks, completed units, and review logs back to the initial state. This cannot be undone.
            </p>
          </div>
          <Button
            variant="danger"
            size="md"
            onClick={() => {
              sound.playClick();
              setResetConfirmed(false);
              setShowResetConfirmModal(true);
            }}
            icon={<Icon name="trash" size={14} />}
          >
            Reset Progress
          </Button>
        </div>
      </div>

      {/* MODAL 1: Edit Profile */}
      <Modal
        isOpen={showEditProfileModal}
        onClose={() => setShowEditProfileModal(false)}
        title="Edit Learner Profile"
        size="md"
        footer={
          <div style={{ display: 'flex', justifyContent: 'flex-end', gap: '10px' }}>
            <Button variant="secondary" size="md" onClick={() => setShowEditProfileModal(false)}>
              Cancel
            </Button>
            <Button variant="primary" size="md" onClick={handleSaveProfile} icon={<Icon name="check" size={16} />}>
              Save Profile
            </Button>
          </div>
        }
      >
        <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
          <div>
            <label htmlFor="edit-profile-name" style={{ display: 'block', fontSize: '0.82rem', fontWeight: 800, color: 'var(--text-primary)', marginBottom: '6px' }}>
              Display Name
            </label>
            <input
              id="edit-profile-name"
              type="text"
              value={editName}
              onChange={(e) => setEditName(e.target.value)}
              placeholder="Your name"
              style={{
                width: '100%',
                padding: '10px 14px',
                borderRadius: 'var(--radius-md)',
                border: '1.5px solid var(--border-default)',
                backgroundColor: 'var(--bg-surface)',
                color: 'var(--text-primary)',
                fontFamily: 'inherit',
                fontSize: '0.9rem'
              }}
            />
          </div>

          <div>
            <label htmlFor="edit-profile-username" style={{ display: 'block', fontSize: '0.82rem', fontWeight: 800, color: 'var(--text-primary)', marginBottom: '6px' }}>
              Username Handle
            </label>
            <input
              id="edit-profile-username"
              type="text"
              value={editUsername}
              onChange={(e) => setEditUsername(e.target.value)}
              placeholder="username"
              style={{
                width: '100%',
                padding: '10px 14px',
                borderRadius: 'var(--radius-md)',
                border: '1.5px solid var(--border-default)',
                backgroundColor: 'var(--bg-surface)',
                color: 'var(--text-primary)',
                fontFamily: 'inherit',
                fontSize: '0.9rem'
              }}
            />
          </div>

          <div>
            <label style={{ display: 'block', fontSize: '0.82rem', fontWeight: 800, color: 'var(--text-primary)', marginBottom: '10px' }}>
              Choose Avatar
            </label>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(48px, 1fr))', gap: '10px' }}>
              {AVATAR_PRESETS.map((preset) => {
                const selected = editAvatarUrl === preset.url;
                return (
                  <button
                    type="button"
                    key={preset.name}
                    aria-pressed={selected}
                    aria-label={`Select ${preset.name} avatar`}
                    onClick={() => {
                      sound.playClick();
                      setEditAvatarUrl(preset.url);
                    }}
                    style={{
                      border: selected ? '2.5px solid var(--brand-primary)' : '1.5px solid var(--border-default)',
                      boxShadow: selected ? '0 3px 0 var(--brand-bevel)' : '0 1px 0 var(--border-default)',
                      borderRadius: '14px',
                      padding: '4px',
                      backgroundColor: 'var(--bg-surface-subtle)',
                      cursor: 'pointer',
                      transform: selected ? 'scale(1.05)' : 'none',
                      transition: 'all 120ms ease'
                    }}
                    title={preset.name}
                  >
                    <img
                      src={preset.url}
                      alt={preset.name}
                      style={{ width: '100%', height: 'auto', borderRadius: '10px', display: 'block' }}
                    />
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      </Modal>

      {/* MODAL 2: Import JSON Backup */}
      <Modal
        isOpen={showImportModal}
        onClose={() => setShowImportModal(false)}
        title="Import Progress Backup (JSON)"
        size="md"
        footer={
          <div style={{ display: 'flex', justifyContent: 'flex-end', gap: '10px', flexWrap: 'wrap' }}>
            <Button variant="secondary" size="md" onClick={() => setShowImportModal(false)}>
              Cancel
            </Button>
            <Button variant="primary" size="md" onClick={handleImportSubmit} icon={<Icon name="upload" size={16} />}>
              {importMode === 'merge' ? 'Validate & Merge' : 'Validate & Replace'}
            </Button>
          </div>
        }
      >
        <div style={{ display: 'flex', flexDirection: 'column', gap: '14px' }}>
          <p style={{ fontSize: '0.86rem', color: 'var(--text-secondary)', margin: 0, lineHeight: 1.5 }}>
            Upload or paste an exported VYNTAX JSON backup. Files are validated before changing any stored progress.
          </p>

          <div>
            <label htmlFor="import-mode-replace" style={{ display: 'block', fontSize: '0.78rem', fontWeight: 800, color: 'var(--text-primary)', marginBottom: '6px' }}>
              Import Behavior
            </label>
            <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap' }}>
              <button
                id="import-mode-replace"
                type="button"
                aria-pressed={importMode === 'replace'}
                onClick={() => { setImportMode('replace'); setImportError(null); }}
                style={{
                  padding: '6px 12px',
                  borderRadius: '8px',
                  border: importMode === 'replace' ? '1.5px solid var(--brand-primary)' : '1px solid var(--border-default)',
                  backgroundColor: importMode === 'replace' ? 'var(--brand-light)' : 'var(--bg-surface-subtle)',
                  color: 'var(--text-primary)',
                  fontSize: '0.8rem',
                  fontWeight: 700,
                  cursor: 'pointer'
                }}
              >
                Replace existing data
              </button>
              <button
                type="button"
                aria-pressed={importMode === 'merge'}
                onClick={() => { setImportMode('merge'); setImportError(null); }}
                style={{
                  padding: '6px 12px',
                  borderRadius: '8px',
                  border: importMode === 'merge' ? '1.5px solid var(--brand-primary)' : '1px solid var(--border-default)',
                  backgroundColor: importMode === 'merge' ? 'var(--brand-light)' : 'var(--bg-surface-subtle)',
                  color: 'var(--text-primary)',
                  fontSize: '0.8rem',
                  fontWeight: 700,
                  cursor: 'pointer'
                }}
              >
                Merge with current progress
              </button>
            </div>
          </div>

          <div>
            <label htmlFor="import-file-picker" style={{ display: 'block', fontSize: '0.78rem', fontWeight: 800, color: 'var(--text-primary)', marginBottom: '6px' }}>
              Choose .json file (optional)
            </label>
            <input
              id="import-file-picker"
              type="file"
              accept=".json,application/json"
              onChange={handleImportFileChange}
              style={{ fontSize: '0.82rem', color: 'var(--text-secondary)', maxWidth: '100%' }}
            />
          </div>

          <div>
            <label htmlFor="import-json-textarea" style={{ display: 'block', fontSize: '0.78rem', fontWeight: 800, color: 'var(--text-primary)', marginBottom: '6px' }}>
              Or paste backup JSON
            </label>
            <textarea
              id="import-json-textarea"
              value={importJsonText}
              onChange={(e) => { setImportJsonText(e.target.value); setImportError(null); }}
              placeholder='{"format": "vyntax-student-backup", "version": 2, "userProgress": { ... }}'
              style={{
                width: '100%',
                height: '150px',
                fontFamily: 'var(--font-mono, monospace)',
                fontSize: '0.8rem',
                padding: '12px',
                borderRadius: 'var(--radius-md)',
                border: '1.5px solid var(--border-default)',
                backgroundColor: 'var(--bg-surface-subtle)',
                color: 'var(--text-primary)',
                resize: 'vertical'
              }}
            />
          </div>

          {importMode === 'replace' && (
            <label
              style={{
                display: 'flex',
                alignItems: 'flex-start',
                gap: '8px',
                padding: '10px 12px',
                borderRadius: '8px',
                backgroundColor: 'var(--warning-bg)',
                border: '1px solid var(--warning-border)',
                color: 'var(--warning-text)',
                fontSize: '0.8rem',
                fontWeight: 600,
                cursor: 'pointer'
              }}
            >
              <input
                id="confirm-replace-checkbox"
                type="checkbox"
                checked={importReplaceConfirmed}
                onChange={(e) => setImportReplaceConfirmed(e.target.checked)}
                style={{ marginTop: '2px', accentColor: 'var(--brand-primary)' }}
              />
              <span>I understand Replace overwrites my current local progress (export a backup first if unsure).</span>
            </label>
          )}

          {importError && (
            <div role="alert" style={{ padding: '10px 12px', borderRadius: '8px', backgroundColor: 'var(--error-bg)', border: '1px solid var(--error-border)', color: 'var(--error-text)', fontSize: '0.82rem', fontWeight: 700 }}>
              {importError}
            </div>
          )}
        </div>
      </Modal>

      {/* MODAL 3: Reset Confirmation */}
      <Modal
        isOpen={showResetConfirmModal}
        onClose={() => setShowResetConfirmModal(false)}
        title="Reset Learning Progress?"
        size="md"
        footer={
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', width: '100%', flexWrap: 'wrap', gap: '10px' }}>
            <Button variant="secondary" size="sm" onClick={handleExportData} icon={<Icon name="download" size={14} />}>
              Export Backup First
            </Button>
            <div style={{ display: 'flex', gap: '10px' }}>
              <Button variant="secondary" size="md" onClick={() => setShowResetConfirmModal(false)}>
                Cancel
              </Button>
              <Button
                variant="danger"
                size="md"
                disabled={!resetConfirmed}
                onClick={handleResetAll}
                icon={<Icon name="trash" size={16} />}
              >
                Confirm Reset
              </Button>
            </div>
          </div>
        }
      >
        <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
          <div style={{ fontSize: '0.86rem', color: 'var(--text-secondary)', lineHeight: 1.5 }}>
            <strong>Will be removed:</strong> All XP, streaks, completed lessons/units, solved challenges, built projects, saved code drafts, and Fix-It Lab records.
          </div>
          <div style={{ fontSize: '0.84rem', color: 'var(--text-muted)', lineHeight: 1.5 }}>
            <strong>Will remain untouched:</strong> Your theme, sound, reduced-motion preferences, and any unrelated browser data.
          </div>
          <label
            style={{
              display: 'flex',
              alignItems: 'flex-start',
              gap: '8px',
              padding: '10px 12px',
              backgroundColor: 'var(--error-bg)',
              borderRadius: '8px',
              border: '1px solid var(--error-border)',
              color: 'var(--error-text)',
              fontSize: '0.82rem',
              fontWeight: 700,
              cursor: 'pointer'
            }}
          >
            <input
              id="confirm-reset-checkbox"
              type="checkbox"
              checked={resetConfirmed}
              onChange={(e) => setResetConfirmed(e.target.checked)}
              style={{ marginTop: '2px', accentColor: 'var(--error-solid)' }}
            />
            <span>I understand this permanently resets my VYNTAX learning progress.</span>
          </label>
        </div>
      </Modal>

      {/* MODAL 4: Keyboard Shortcuts */}
      <Modal
        isOpen={showShortcutsModal}
        onClose={() => setShowShortcutsModal(false)}
        title="Keyboard Shortcuts"
        size="md"
        footer={
          <div style={{ display: 'flex', justifyContent: 'flex-end' }}>
            <Button variant="secondary" size="md" onClick={() => setShowShortcutsModal(false)}>
              Close
            </Button>
          </div>
        }
      >
        <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
          {[
            { key: '⌘ K / Ctrl+K', desc: 'Open Command Palette from any screen' },
            { key: '⌘ ↵ / Ctrl+Enter', desc: 'Run code in the interactive editor' },
            { key: '1 – 4', desc: 'Select multiple-choice option directly' },
            { key: 'Esc', desc: 'Close open dialogs, modals, or popovers' },
            { key: 'Tab / Shift+Tab', desc: 'Navigate between interactive controls' },
            { key: 'Space / Enter', desc: 'Trigger selected action or button' }
          ].map((item) => (
            <div
              key={item.key}
              style={{
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
                padding: '8px 12px',
                borderRadius: '8px',
                backgroundColor: 'var(--bg-surface-subtle)',
                border: '1px solid var(--border-default)'
              }}
            >
              <span style={{ fontSize: '0.875rem', color: 'var(--text-secondary)' }}>{item.desc}</span>
              <kbd
                style={{
                  fontFamily: 'var(--font-mono)',
                  fontSize: '0.78rem',
                  padding: '3px 8px',
                  borderRadius: '6px',
                  backgroundColor: 'var(--bg-surface)',
                  border: '1px solid var(--border-default)',
                  boxShadow: '0 1px 0 var(--border-default)',
                  color: 'var(--text-primary)',
                  fontWeight: 600
                }}
              >
                {item.key}
              </kbd>
            </div>
          ))}
        </div>
      </Modal>
    </div>
  );
};
