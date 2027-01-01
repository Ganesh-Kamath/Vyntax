import React, { useState, useEffect, useRef, useMemo } from 'react';
import Editor from '@monaco-editor/react';
import { fireCelebrationConfetti } from '../utils/confetti';
import { Project } from '../data/projectsData';
import { Badge } from '../components/common/Badge';
import { Button } from '../components/common/Button';
import { Icon } from '../components/ui/Icon';
import { sound } from '../utils/audio';
import { useApp } from '../context/AppContext';
import { codeExecutionService, RuntimeStatusInfo } from '../services/codeExecutionService';
import { practiceStorageService } from '../services/practiceStorageService';

interface ProjectWorkspaceViewProps {
  project: Project;
  onBack: () => void;
}

interface ProjectLanguageMeta {
  monacoLang: string;
  fileName: string;
  badgeLabel: string;
  commentPrefix: string;
}

function getLanguageMeta(language: Project['language']): ProjectLanguageMeta {
  switch (language) {
    case 'javascript':
      return { monacoLang: 'javascript', fileName: 'main.js', badgeLabel: 'JavaScript', commentPrefix: '//' };
    case 'web':
      return { monacoLang: 'html', fileName: 'index.html', badgeLabel: 'HTML / CSS / JS', commentPrefix: '//' };
    case 'typescript':
      return { monacoLang: 'typescript', fileName: 'main.ts', badgeLabel: 'TypeScript', commentPrefix: '//' };
    case 'java':
      return { monacoLang: 'java', fileName: 'Main.java', badgeLabel: 'Java', commentPrefix: '//' };
    case 'cpp':
      return { monacoLang: 'cpp', fileName: 'main.cpp', badgeLabel: 'C++', commentPrefix: '//' };
    case 'python':
    default:
      return { monacoLang: 'python', fileName: 'main.py', badgeLabel: 'Python 3', commentPrefix: '#' };
  }
}

function buildStarterCode(project: Project): string {
  if (project.starterCode && project.starterCode.trim()) {
    return project.starterCode;
  }
  const meta = getLanguageMeta(project.language);
  if (project.language === 'web') {
    return `<!-- ${project.title} (${project.difficulty.toUpperCase()}) -->\n<main style="font-family: system-ui, sans-serif; padding: 24px;">\n  <h1>${project.title}</h1>\n  <p>Build your solution below and click RUN CODE to preview.</p>\n</main>\n<script>\n  console.log("${project.title} initialized");\n</script>\n`;
  }
  if (project.language === 'java') {
    return `${meta.commentPrefix} Project: ${project.title}\n${meta.commentPrefix} Difficulty: ${project.difficulty.toUpperCase()}\n\npublic class Main {\n  public static void main(String[] args) {\n    System.out.println("${project.title} ready");\n  }\n}\n`;
  }
  if (project.language === 'cpp') {
    return `${meta.commentPrefix} Project: ${project.title}\n${meta.commentPrefix} Difficulty: ${project.difficulty.toUpperCase()}\n#include <iostream>\n\nint main() {\n  std::cout << "${project.title} ready" << std::endl;\n  return 0;\n}\n`;
  }
  return `${meta.commentPrefix} Start building your project here\n${meta.commentPrefix} Project: ${project.title}\n${meta.commentPrefix} Difficulty: ${project.difficulty.toUpperCase()}\n\n`;
}

function getProjectXpReward(difficulty: Project['difficulty']): number {
  switch (difficulty) {
    case 'advanced':
      return 200;
    case 'intermediate':
      return 150;
    case 'beginner':
    default:
      return 100;
  }
}

export const ProjectWorkspaceView: React.FC<ProjectWorkspaceViewProps> = ({ project, onBack }) => {
  const { theme, userProgress, completeProject } = useApp();
  const langMeta = useMemo(() => getLanguageMeta(project.language), [project.language]);
  const defaultStarter = useMemo(() => buildStarterCode(project), [project]);
  const xpReward = useMemo(() => getProjectXpReward(project.difficulty), [project.difficulty]);

  const [code, setCode] = useState<string>(() =>
    practiceStorageService.getProjectCode(project.id, defaultStarter)
  );
  const [checklist, setChecklist] = useState<Record<number, boolean>>(() =>
    practiceStorageService.getProjectChecklist(project.id)
  );
  const [hasVerifiedCleanRun, setHasVerifiedCleanRun] = useState<boolean>(() =>
    practiceStorageService.getProjectVerifiedRun(project.id)
  );
  const [output, setOutput] = useState<string>('');
  const [errorOutput, setErrorOutput] = useState<string>('');
  const [webPreviewHtml, setWebPreviewHtml] = useState<string>('');
  const [isRunning, setIsRunning] = useState<boolean>(false);
  const [executionTime, setExecutionTime] = useState<number | null>(null);
  const [hasError, setHasError] = useState<boolean>(false);
  const [runtimeStatus, setRuntimeStatus] = useState<RuntimeStatusInfo>(() => codeExecutionService.getRuntimeStatus());
  const [awaitingInput, setAwaitingInput] = useState<boolean>(false);
  const [inputPrompt, setInputPrompt] = useState<string>('');
  const [pendingStdinValue, setPendingStdinValue] = useState<string>('');
  const [collectedStdin, setCollectedStdin] = useState<string[]>([]);
  const [presetStdin, setPresetStdin] = useState<string>('');
  const [showStdinPanel, setShowStdinPanel] = useState<boolean>(false);
  const [isSidebarCollapsed, setIsSidebarCollapsed] = useState<boolean>(false);

  const editorRef = useRef<any>(null);
  const stdinInputRef = useRef<HTMLInputElement>(null);
  const activeRunSeqRef = useRef<number>(0);

  const isPersistedCompleted =
    (userProgress.completedProjectIds || []).includes(project.id) ||
    practiceStorageService.isProjectCompleted(project.id);

  // Sync local state cleanly only when switching projects
  useEffect(() => {
    activeRunSeqRef.current += 1;
    setCode(practiceStorageService.getProjectCode(project.id, defaultStarter));
    setChecklist(practiceStorageService.getProjectChecklist(project.id));
    setHasVerifiedCleanRun(practiceStorageService.getProjectVerifiedRun(project.id));
    setOutput('');
    setErrorOutput('');
    setWebPreviewHtml('');
    setHasError(false);
    setExecutionTime(null);
    setAwaitingInput(false);
    setInputPrompt('');
    setPendingStdinValue('');
    setCollectedStdin([]);
    setIsRunning(false);
  }, [project.id, defaultStarter]);

  // Subscribe to Python runtime status when working on Python projects
  useEffect(() => {
    const unsubscribe = codeExecutionService.onRuntimeStatusChange((info) => {
      setRuntimeStatus(info);
    });
    if (project.language === 'python') {
      codeExecutionService.ensureRuntimeReady().catch(() => {});
    }
    return unsubscribe;
  }, [project.language]);

  useEffect(() => {
    if (awaitingInput) {
      setTimeout(() => stdinInputRef.current?.focus(), 40);
    }
  }, [awaitingInput, collectedStdin.length]);

  const handleCodeChange = (nextCode: string) => {
    setCode(nextCode);
    practiceStorageService.saveProjectCode(project.id, nextCode);
    if (hasVerifiedCleanRun) {
      setHasVerifiedCleanRun(false);
      practiceStorageService.setProjectVerifiedRun(project.id, false);
    }
  };

  const toggleRequirementCheck = (idx: number) => {
    sound.playClick();
    setChecklist((prev) => {
      const next = { ...prev, [idx]: !prev[idx] };
      practiceStorageService.saveProjectChecklist(project.id, next);
      return next;
    });
  };

  const checkedCount = project.requirements.filter((_, idx) => Boolean(checklist[idx])).length;
  const allRequirementsChecked = checkedCount === project.requirements.length;
  const hasSubstantiveCode = code.trim().length > 0 && code.trim() !== defaultStarter.trim();
  const canCompleteProject = isPersistedCompleted || (hasSubstantiveCode && hasVerifiedCleanRun && allRequirementsChecked);

  const runCodeWithInputs = async (stdinOverride?: string[]) => {
    const runSeq = ++activeRunSeqRef.current;
    sound.playClick();
    practiceStorageService.saveProjectCode(project.id, code);

    if (!code || !code.trim()) {
      setHasError(true);
      setOutput('');
      setErrorOutput('No code written yet. Add your solution in the editor before running.');
      setAwaitingInput(false);
      setHasVerifiedCleanRun(false);
      practiceStorageService.setProjectVerifiedRun(project.id, false);
      sound.playError();
      return;
    }

    setIsRunning(true);
    setHasError(false);
    setErrorOutput('');
    setAwaitingInput(false);

    const parsedPresetStdin = presetStdin.trim().length > 0
      ? presetStdin.replace(/\r\n/g, '\n').split('\n')
      : [];
    const stdinQueue = stdinOverride !== undefined ? stdinOverride : parsedPresetStdin;
    if (stdinOverride === undefined) {
      setCollectedStdin(stdinQueue);
    }

    try {
      if (project.language === 'python') {
        const res = await codeExecutionService.executeRaw(code, {
          stdinInputs: stdinQueue
        });
        if (activeRunSeqRef.current !== runSeq) return;
        setExecutionTime(res.executionTimeMs);

        if (res.awaitingInput) {
          setOutput(res.stdout);
          setErrorOutput('');
          setHasError(false);
          setAwaitingInput(true);
          setInputPrompt(res.inputPrompt || 'Program is waiting for input():');
          setPendingStdinValue('');
          return;
        }

        if (res.error) {
          setHasError(true);
          setOutput(res.stdout);
          setErrorOutput(res.error);
          setHasVerifiedCleanRun(false);
          practiceStorageService.setProjectVerifiedRun(project.id, false);
          sound.playError();
        } else {
          setHasError(false);
          setOutput(res.stdout);
          setErrorOutput('');
          const verified = hasSubstantiveCode;
          setHasVerifiedCleanRun(verified);
          practiceStorageService.setProjectVerifiedRun(project.id, verified);
          sound.playSuccess();
        }
      } else if (project.language === 'javascript') {
        const res = await codeExecutionService.executeJavaScriptRaw(code);
        if (activeRunSeqRef.current !== runSeq) return;
        setExecutionTime(res.executionTimeMs);
        if (res.error) {
          setHasError(true);
          setOutput(res.stdout);
          setErrorOutput(res.error);
          setHasVerifiedCleanRun(false);
          practiceStorageService.setProjectVerifiedRun(project.id, false);
          sound.playError();
        } else {
          setOutput(res.stdout);
          setErrorOutput('');
          const verified = hasSubstantiveCode;
          setHasVerifiedCleanRun(verified);
          practiceStorageService.setProjectVerifiedRun(project.id, verified);
          sound.playSuccess();
        }
      } else if (project.language === 'web') {
        // If code looks like HTML markup, render sandboxed iframe preview; otherwise run as JS
        if (/<\s*[a-z!][^>]*>/i.test(code)) {
          setWebPreviewHtml(code);
          setOutput('Rendered live HTML/CSS preview below.');
          setErrorOutput('');
          setExecutionTime(1);
          const verified = hasSubstantiveCode;
          setHasVerifiedCleanRun(verified);
          practiceStorageService.setProjectVerifiedRun(project.id, verified);
          sound.playSuccess();
        } else {
          const res = await codeExecutionService.executeJavaScriptRaw(code);
          if (activeRunSeqRef.current !== runSeq) return;
          setExecutionTime(res.executionTimeMs);
          if (res.error) {
            setHasError(true);
            setOutput(res.stdout);
            setErrorOutput(res.error);
            setHasVerifiedCleanRun(false);
            practiceStorageService.setProjectVerifiedRun(project.id, false);
            sound.playError();
          } else {
            setOutput(res.stdout);
            setErrorOutput('');
            const verified = hasSubstantiveCode;
            setHasVerifiedCleanRun(verified);
            practiceStorageService.setProjectVerifiedRun(project.id, verified);
            sound.playSuccess();
          }
        }
      } else if (project.language === 'typescript') {
        const res = await codeExecutionService.executeTypeScriptRaw(code);
        if (activeRunSeqRef.current !== runSeq) return;
        setExecutionTime(res.executionTimeMs);
        if (res.error) {
          setHasError(true);
          setOutput(res.stdout);
          setErrorOutput(res.error);
          setHasVerifiedCleanRun(false);
          practiceStorageService.setProjectVerifiedRun(project.id, false);
          sound.playError();
        } else {
          setOutput(res.stdout);
          setErrorOutput('');
          const verified = hasSubstantiveCode;
          setHasVerifiedCleanRun(verified);
          practiceStorageService.setProjectVerifiedRun(project.id, verified);
          sound.playSuccess();
        }
      } else if (project.language === 'java') {
        const res = await codeExecutionService.executeJavaRaw(code);
        if (activeRunSeqRef.current !== runSeq) return;
        setExecutionTime(res.executionTimeMs);
        if (res.error) {
          setHasError(true);
          setOutput(res.stdout);
          setErrorOutput(res.error);
          setHasVerifiedCleanRun(false);
          practiceStorageService.setProjectVerifiedRun(project.id, false);
          sound.playError();
        } else {
          setOutput(res.stdout);
          setErrorOutput('');
          const verified = hasSubstantiveCode;
          setHasVerifiedCleanRun(verified);
          practiceStorageService.setProjectVerifiedRun(project.id, verified);
          sound.playSuccess();
        }
      } else if (project.language === 'cpp') {
        const res = await codeExecutionService.executeCppRaw(code);
        if (activeRunSeqRef.current !== runSeq) return;
        setExecutionTime(res.executionTimeMs);
        if (res.error) {
          setHasError(true);
          setOutput(res.stdout);
          setErrorOutput(res.error);
          setHasVerifiedCleanRun(false);
          practiceStorageService.setProjectVerifiedRun(project.id, false);
          sound.playError();
        } else {
          setOutput(res.stdout);
          setErrorOutput('');
          const verified = hasSubstantiveCode;
          setHasVerifiedCleanRun(verified);
          practiceStorageService.setProjectVerifiedRun(project.id, verified);
          sound.playSuccess();
        }
      }
    } catch (err: any) {
      if (activeRunSeqRef.current !== runSeq) return;
      setHasError(true);
      setErrorOutput(err?.message || 'Unknown runtime error');
      setHasVerifiedCleanRun(false);
      practiceStorageService.setProjectVerifiedRun(project.id, false);
      sound.playError();
    } finally {
      if (activeRunSeqRef.current === runSeq) {
        setIsRunning(false);
      }
    }
  };

  const handleRun = () => {
    if (isRunning) return;
    runCodeWithInputs();
  };

  const handleStop = () => {
    activeRunSeqRef.current += 1;
    codeExecutionService.cancelExecution();
    setIsRunning(false);
    setAwaitingInput(false);
    setHasError(true);
    setErrorOutput('Execution stopped by student.');
    sound.playClick();
  };

  const handleSubmitStdinValue = (e: React.FormEvent) => {
    e.preventDefault();
    if (isRunning) return;
    const nextInputs = [...collectedStdin, pendingStdinValue];
    setCollectedStdin(nextInputs);
    setPendingStdinValue('');
    setAwaitingInput(false);
    runCodeWithInputs(nextInputs);
  };

  const handleResetCode = () => {
    if (window.confirm('Reset code to starter template? Your current editor code will be cleared.')) {
      activeRunSeqRef.current += 1;
      setCode(defaultStarter);
      practiceStorageService.resetProjectCode(project.id, defaultStarter);
      setHasVerifiedCleanRun(false);
      setOutput('');
      setErrorOutput('');
      setWebPreviewHtml('');
      setHasError(false);
      setAwaitingInput(false);
      setCollectedStdin([]);
      sound.playClick();
    }
  };

  const handleCompleteProject = () => {
    if (isPersistedCompleted || !canCompleteProject) {
      return;
    }
    completeProject(project.id, xpReward);
    sound.playSuccess();
    try {
      fireCelebrationConfetti({ particleCount: 120, spread: 70, origin: { y: 0.6 } });
    } catch {}
  };

  const scrollToEditor = () => {
    sound.playClick();
    const el = document.getElementById('project-editor-container');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const getDifficultyBadge = () => {
    switch (project.difficulty) {
      case 'beginner':
        return <Badge variant="success" size="md">Beginner</Badge>;
      case 'intermediate':
        return <Badge variant="warning" size="md">Intermediate</Badge>;
      case 'advanced':
        return <Badge variant="brand" size="md">Advanced</Badge>;
      default:
        return <Badge variant="neutral" size="md">{project.difficulty}</Badge>;
    }
  };

  const completionHint = isPersistedCompleted
    ? 'Project completed and recorded in your progress.'
    : !hasSubstantiveCode
      ? 'Write your implementation before completing this project.'
      : !hasVerifiedCleanRun
        ? 'Run your code cleanly without errors to verify execution.'
        : !allRequirementsChecked
          ? `Confirm all architecture requirements in the self-assessment checklist (${checkedCount}/${project.requirements.length}).`
          : `Ready! Earn +${xpReward} XP and mark this project as built.`;

  return (
    <div
      className="project-workspace-root"
      style={{ minHeight: '100vh', backgroundColor: 'var(--bg-app)', display: 'flex', flexDirection: 'column' }}
    >
      {/* Top Header */}
      <header
        className="project-workspace-header"
        style={{
          minHeight: '68px',
          backgroundColor: 'var(--bg-surface)',
          borderBottom: '1.5px solid var(--border-default)',
          boxShadow: '0 2px 0 var(--border-subtle)',
          padding: '10px 24px',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          gap: '12px',
          position: 'sticky',
          top: 0,
          zIndex: 40
        }}
      >
        <div
          className="project-workspace-header-left"
          style={{ display: 'flex', alignItems: 'center', gap: '14px', minWidth: 0, flexWrap: 'wrap' }}
        >
          <button
            type="button"
            onClick={onBack}
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: '8px',
              color: 'var(--text-primary)',
              fontFamily: 'var(--font-display)',
              fontWeight: 800,
              fontSize: '0.85rem',
              backgroundColor: 'var(--bg-surface-subtle)',
              border: '1.5px solid var(--border-default)',
              boxShadow: '0 2px 0 var(--border-default)',
              cursor: 'pointer',
              padding: '8px 14px',
              borderRadius: 'var(--radius-md)',
              whiteSpace: 'nowrap'
            }}
            title="Return to projects list"
          >
            <Icon name="arrow-left" size={16} stroke={2.5} />
            <span>All Projects</span>
          </button>

          <div style={{ display: 'flex', alignItems: 'center', gap: '10px', flexWrap: 'wrap', minWidth: 0 }}>
            <span
              style={{
                fontFamily: 'var(--font-display)',
                fontSize: '1.15rem',
                fontWeight: 800,
                color: 'var(--text-primary)',
                overflowWrap: 'anywhere'
              }}
            >
              {project.title}
            </span>
            {getDifficultyBadge()}
            <Badge variant="neutral" size="sm">{langMeta.badgeLabel}</Badge>
          </div>
        </div>

        {/* Header Right Actions */}
        <div
          className="project-workspace-header-right"
          style={{ display: 'flex', alignItems: 'center', gap: '10px', flexWrap: 'wrap' }}
        >
          <button
            type="button"
            onClick={() => {
              sound.playClick();
              setIsSidebarCollapsed(prev => !prev);
            }}
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: '6px',
              padding: '8px 14px',
              borderRadius: 'var(--radius-md)',
              fontSize: '0.82rem',
              fontFamily: 'var(--font-display)',
              fontWeight: 800,
              border: '1.5px solid var(--border-default)',
              backgroundColor: isSidebarCollapsed ? 'var(--brand-primary)' : 'var(--bg-surface)',
              color: isSidebarCollapsed ? 'var(--text-on-brand)' : 'var(--text-primary)',
              boxShadow: isSidebarCollapsed ? '0 2px 0 var(--brand-bevel)' : '0 2px 0 var(--border-default)',
              cursor: 'pointer',
              transition: 'all 120ms ease'
            }}
            title={isSidebarCollapsed ? 'Show project requirements' : 'Hide project requirements for full editor view'}
          >
            <Icon name={isSidebarCollapsed ? 'layout-sidebar' : 'layout-sidebar-left-collapse'} size={15} />
            <span>{isSidebarCollapsed ? 'Show Brief' : 'Hide Brief'}</span>
          </button>

          <button
            type="button"
            onClick={handleCompleteProject}
            disabled={isPersistedCompleted || !canCompleteProject}
            title={completionHint}
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: '8px',
              padding: '8px 16px',
              borderRadius: 'var(--radius-md)',
              fontSize: '0.85rem',
              fontFamily: 'var(--font-display)',
              fontWeight: 800,
              border: isPersistedCompleted
                ? '1.5px solid var(--success-border)'
                : canCompleteProject
                  ? '1.5px solid var(--brand-border)'
                  : '1.5px solid var(--border-default)',
              backgroundColor: isPersistedCompleted
                ? 'var(--success-bg)'
                : canCompleteProject
                  ? 'var(--brand-primary)'
                  : 'var(--bg-surface-subtle)',
              color: isPersistedCompleted
                ? 'var(--success-text)'
                : canCompleteProject
                  ? 'var(--text-on-brand)'
                  : 'var(--text-muted)',
              cursor: isPersistedCompleted || !canCompleteProject ? 'not-allowed' : 'pointer',
              opacity: !isPersistedCompleted && !canCompleteProject ? 0.72 : 1,
              transition: 'all 120ms ease'
            }}
          >
            <Icon name={isPersistedCompleted ? 'check' : 'award'} size={16} stroke={2.5} />
            <span>
              {isPersistedCompleted
                ? 'Built'
                : canCompleteProject
                  ? `Mark as Built (+${xpReward} XP)`
                  : `Verify to Complete (${checkedCount}/${project.requirements.length})`}
            </span>
          </button>
        </div>
      </header>

      {/* Main Workspace Layout */}
      <main
        className="project-workspace-body"
        style={{ flex: 1, display: 'flex', overflow: 'hidden', position: 'relative' }}
      >
        {/* Left Column: Project Brief (Collapsible) */}
        {!isSidebarCollapsed && (
          <div
            className="project-workspace-sidebar animate-fade-in"
            style={{
              flex: '1 1 45%',
              maxWidth: '620px',
              minWidth: '320px',
              backgroundColor: 'var(--bg-app)',
              borderRight: '1.5px solid var(--border-default)',
              overflowY: 'auto',
              padding: '28px 24px 80px',
              display: 'flex',
              flexDirection: 'column',
              gap: '20px'
            }}
          >
            {/* Brief Overview Card */}
            <div className="card-plate" style={{ padding: '22px' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '8px', flexWrap: 'wrap', marginBottom: '8px' }}>
                <span style={{ fontSize: '0.72rem', fontFamily: 'var(--font-display)', fontWeight: 800, color: 'var(--brand-primary)', textTransform: 'uppercase', letterSpacing: '0.06em' }}>
                  SPECIFICATION & ARCHITECTURE
                </span>
                <span style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>•</span>
                <span style={{ fontSize: '0.78rem', color: 'var(--text-secondary)', fontWeight: 600, display: 'flex', alignItems: 'center', gap: '4px' }}>
                  <Icon name="clock" size={14} /> Est. {project.estimatedTime}
                </span>
              </div>

              <h1 style={{ fontFamily: 'var(--font-display)', fontSize: '1.7rem', fontWeight: 800, color: 'var(--text-primary)', margin: '0 0 10px' }}>
                {project.title}
              </h1>

              <p style={{ fontSize: '0.95rem', color: 'var(--text-secondary)', lineHeight: 1.6, margin: '0 0 18px' }}>
                {project.shortDescription}
              </p>

              <div style={{ display: 'flex', flexWrap: 'wrap', gap: '10px', alignItems: 'center' }}>
                <Button
                  variant="primary"
                  size="md"
                  onClick={scrollToEditor}
                  icon={<Icon name="code" size={16} />}
                >
                  Jump to Code Workspace
                </Button>
                <span style={{ fontSize: '0.76rem', color: 'var(--text-muted)', fontWeight: 600 }}>
                  Saved locally in your browser
                </span>
              </div>
            </div>

            {/* Completion Readiness Card (Honest Verification Status) */}
            <div
              className="card-plate"
              role="status"
              aria-live="polite"
              style={{
                padding: '18px 20px',
                borderColor: isPersistedCompleted
                  ? 'var(--success-border)'
                  : canCompleteProject
                    ? 'var(--brand-border)'
                    : 'var(--border-default)',
                backgroundColor: isPersistedCompleted ? 'var(--success-bg)' : 'var(--bg-surface)'
              }}
            >
              <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: '8px', marginBottom: '10px' }}>
                <h2 style={{ fontFamily: 'var(--font-display)', fontSize: '0.95rem', fontWeight: 800, color: 'var(--text-primary)', margin: 0, display: 'flex', alignItems: 'center', gap: '8px' }}>
                  <Icon name={isPersistedCompleted ? 'circle-check' : 'checklist'} size={17} style={{ color: isPersistedCompleted ? 'var(--success-text)' : 'var(--brand-primary)' }} />
                  Completion Verification
                </h2>
                <Badge variant={isPersistedCompleted ? 'success' : canCompleteProject ? 'brand' : 'neutral'} size="sm">
                  {isPersistedCompleted ? 'Built' : canCompleteProject ? 'Ready to Complete' : 'In Progress'}
                </Badge>
              </div>
              <p style={{ fontSize: '0.8rem', color: 'var(--text-secondary)', margin: '0 0 12px', lineHeight: 1.45 }}>
                Open-ended projects do not run hidden grading tests. Complete by verifying clean execution and reviewing each requirement yourself:
              </p>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '6px', fontSize: '0.82rem' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '8px', color: hasSubstantiveCode ? 'var(--success-text)' : 'var(--text-secondary)' }}>
                  <Icon name={hasSubstantiveCode ? 'check' : 'circle'} size={15} />
                  <span>1. Implementation written in editor</span>
                </div>
                <div style={{ display: 'flex', alignItems: 'center', gap: '8px', color: hasVerifiedCleanRun ? 'var(--success-text)' : 'var(--text-secondary)' }}>
                  <Icon name={hasVerifiedCleanRun ? 'check' : 'circle'} size={15} />
                  <span>2. Clean execution verified (zero errors on latest code)</span>
                </div>
                <div style={{ display: 'flex', alignItems: 'center', gap: '8px', color: allRequirementsChecked ? 'var(--success-text)' : 'var(--text-secondary)' }}>
                  <Icon name={allRequirementsChecked ? 'check' : 'circle'} size={15} />
                  <span>3. Manual self-assessment checklist ({checkedCount}/{project.requirements.length})</span>
                </div>
              </div>
            </div>

            {/* Project Goal Card */}
            <div className="card-plate" style={{ padding: '22px' }}>
              <h2 style={{ fontFamily: 'var(--font-display)', fontSize: '1.05rem', fontWeight: 800, color: 'var(--text-primary)', margin: '0 0 10px', display: 'flex', alignItems: 'center', gap: '8px' }}>
                <Icon name="target" size={18} style={{ color: 'var(--brand-primary)' }} />
                Project Goal
              </h2>
              <p style={{ fontSize: '0.92rem', color: 'var(--text-secondary)', lineHeight: 1.6, margin: '0 0 14px' }}>
                {project.goal}
              </p>
              <div style={{ padding: '14px 16px', backgroundColor: 'var(--bg-surface-subtle)', borderRadius: 'var(--radius-md)', border: '1px solid var(--border-default)', fontSize: '0.88rem', color: 'var(--text-primary)', lineHeight: 1.5 }}>
                <strong>What you're building:</strong> {project.whatYouAreBuilding}
              </div>
              {project.learningObjectives && project.learningObjectives.length > 0 && (
                <div style={{ marginTop: '14px' }}>
                  <div style={{ fontSize: '0.78rem', fontWeight: 800, color: 'var(--text-muted)', textTransform: 'uppercase', letterSpacing: '0.04em', marginBottom: '6px' }}>
                    Learning Objectives
                  </div>
                  <ul style={{ margin: 0, paddingLeft: '18px', display: 'flex', flexDirection: 'column', gap: '4px' }}>
                    {project.learningObjectives.map((obj, idx) => (
                      <li key={idx} style={{ fontSize: '0.86rem', color: 'var(--text-secondary)', lineHeight: 1.45 }}>{obj}</li>
                    ))}
                  </ul>
                </div>
              )}
              {project.prerequisites && project.prerequisites.length > 0 && (
                <div style={{ marginTop: '12px', display: 'flex', flexWrap: 'wrap', gap: '6px', alignItems: 'center' }}>
                  <span style={{ fontSize: '0.76rem', fontWeight: 800, color: 'var(--text-muted)', textTransform: 'uppercase' }}>Prerequisites:</span>
                  {project.prerequisites.map((pre, idx) => (
                    <span key={idx} style={{ fontSize: '0.76rem', backgroundColor: 'var(--bg-surface-subtle)', border: '1px solid var(--border-default)', padding: '2px 8px', borderRadius: '6px', color: 'var(--text-secondary)' }}>
                      {pre}
                    </span>
                  ))}
                </div>
              )}
            </div>

            {/* Interactive Self-Assessment Requirements Card */}
            <div className="card-plate" style={{ padding: '22px' }}>
              <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: '8px', marginBottom: '6px' }}>
                <h2 style={{ fontFamily: 'var(--font-display)', fontSize: '1.05rem', fontWeight: 800, color: 'var(--text-primary)', margin: 0, display: 'flex', alignItems: 'center', gap: '8px' }}>
                  <Icon name="checklist" size={18} style={{ color: 'var(--brand-primary)' }} />
                  Architecture Requirements (Self-Assessment)
                </h2>
                <span style={{ fontSize: '0.76rem', fontWeight: 800, color: 'var(--text-muted)' }}>
                  {checkedCount}/{project.requirements.length}
                </span>
              </div>
              <p style={{ fontSize: '0.78rem', color: 'var(--text-muted)', margin: '0 0 12px', lineHeight: 1.4 }}>
                Check off each requirement once you have built and tested it in the workspace.
              </p>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
                {project.requirements.map((req, idx) => {
                  const checked = Boolean(checklist[idx]);
                  return (
                    <label
                      key={idx}
                      style={{
                        display: 'flex',
                        alignItems: 'flex-start',
                        gap: '10px',
                        padding: '10px 12px',
                        borderRadius: 'var(--radius-md)',
                        border: checked ? '1px solid var(--success-border)' : '1px solid var(--border-default)',
                        backgroundColor: checked ? 'var(--success-bg)' : 'var(--bg-surface-subtle)',
                        cursor: 'pointer',
                        fontSize: '0.9rem',
                        color: 'var(--text-primary)',
                        lineHeight: 1.45
                      }}
                    >
                      <input
                        type="checkbox"
                        checked={checked}
                        onChange={() => toggleRequirementCheck(idx)}
                        style={{ marginTop: '3px', width: '16px', height: '16px', accentColor: 'var(--brand-primary)', cursor: 'pointer', flexShrink: 0 }}
                      />
                      <span>{req}</span>
                    </label>
                  );
                })}
              </div>
            </div>

            {/* Milestones & Suggested Architecture (if defined) */}
            {(project.milestones || project.suggestedArchitecture || project.testRequirements) && (
              <div className="card-plate" style={{ padding: '22px', display: 'flex', flexDirection: 'column', gap: '14px' }}>
                {project.milestones && project.milestones.length > 0 && (
                  <div>
                    <h2 style={{ fontFamily: 'var(--font-display)', fontSize: '1rem', fontWeight: 800, color: 'var(--text-primary)', margin: '0 0 8px', display: 'flex', alignItems: 'center', gap: '8px' }}>
                      <Icon name="flag" size={17} style={{ color: 'var(--brand-primary)' }} />
                      Guided Milestones
                    </h2>
                    <ul style={{ margin: 0, paddingLeft: '18px', display: 'flex', flexDirection: 'column', gap: '5px' }}>
                      {project.milestones.map((m, idx) => (
                        <li key={idx} style={{ fontSize: '0.88rem', color: 'var(--text-secondary)', lineHeight: 1.45 }}>{m}</li>
                      ))}
                    </ul>
                  </div>
                )}
                {project.suggestedArchitecture && project.suggestedArchitecture.length > 0 && (
                  <div>
                    <div style={{ fontSize: '0.78rem', fontWeight: 800, color: 'var(--text-muted)', textTransform: 'uppercase', letterSpacing: '0.04em', marginBottom: '6px' }}>
                      Suggested Architecture
                    </div>
                    <ul style={{ margin: 0, paddingLeft: '18px', display: 'flex', flexDirection: 'column', gap: '4px' }}>
                      {project.suggestedArchitecture.map((a, idx) => (
                        <li key={idx} style={{ fontSize: '0.84rem', fontFamily: 'var(--font-mono)', color: 'var(--text-secondary)' }}>{a}</li>
                      ))}
                    </ul>
                  </div>
                )}
                {project.testRequirements && project.testRequirements.length > 0 && (
                  <div>
                    <div style={{ fontSize: '0.78rem', fontWeight: 800, color: 'var(--text-muted)', textTransform: 'uppercase', letterSpacing: '0.04em', marginBottom: '6px' }}>
                      Recommended Manual Tests
                    </div>
                    <ul style={{ margin: 0, paddingLeft: '18px', display: 'flex', flexDirection: 'column', gap: '4px' }}>
                      {project.testRequirements.map((t, idx) => (
                        <li key={idx} style={{ fontSize: '0.86rem', color: 'var(--text-secondary)' }}>{t}</li>
                      ))}
                    </ul>
                  </div>
                )}
              </div>
            )}

            {/* Skills & Concepts Involved */}
            <div className="card-plate" style={{ padding: '22px' }}>
              <h2 style={{ fontFamily: 'var(--font-display)', fontSize: '1.05rem', fontWeight: 800, color: 'var(--text-primary)', margin: '0 0 12px', display: 'flex', alignItems: 'center', gap: '8px' }}>
                <Icon name="cpu" size={18} style={{ color: 'var(--warning-text)' }} />
                Key Concepts & Skills Involved
              </h2>
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px', marginBottom: '14px' }}>
                {project.skills.map((skill, idx) => (
                  <span
                    key={idx}
                    style={{
                      fontSize: '0.8rem',
                      fontWeight: 700,
                      color: 'var(--text-primary)',
                      backgroundColor: 'var(--bg-surface-subtle)',
                      padding: '4px 10px',
                      borderRadius: '8px',
                      border: '1.5px solid var(--border-default)',
                      boxShadow: '0 2px 0 var(--border-default)',
                      fontFamily: 'var(--font-mono, monospace)'
                    }}
                  >
                    {skill}
                  </span>
                ))}
              </div>

              <div style={{ fontSize: '0.84rem', color: 'var(--text-secondary)', display: 'flex', flexWrap: 'wrap', gap: '6px' }}>
                {project.topics.map((topic, idx) => (
                  <span
                    key={idx}
                    style={{
                      backgroundColor: 'var(--bg-surface-subtle)',
                      color: 'var(--text-secondary)',
                      border: '1px solid var(--border-subtle)',
                      padding: '2px 8px',
                      borderRadius: '4px',
                      fontSize: '0.78rem',
                      fontFamily: 'var(--font-mono)'
                    }}
                  >
                    {topic}
                  </span>
                ))}
              </div>
            </div>

            {/* Things to Think About */}
            <div
              className="card-plate"
              style={{
                backgroundColor: 'var(--info-bg)',
                borderColor: 'var(--info-border)',
                padding: '20px 22px'
              }}
            >
              <h2 style={{ fontFamily: 'var(--font-display)', fontSize: '1rem', fontWeight: 800, color: 'var(--info-text)', margin: '0 0 10px', display: 'flex', alignItems: 'center', gap: '8px' }}>
                <Icon name="bulb" size={18} style={{ color: 'var(--info-text)' }} />
                Things to Think About
              </h2>
              <ul style={{ margin: 0, paddingLeft: '18px', display: 'flex', flexDirection: 'column', gap: '8px' }}>
                {project.thinkingPoints.map((point, idx) => (
                  <li key={idx} style={{ fontSize: '0.88rem', color: 'var(--text-primary)', lineHeight: 1.5 }}>
                    {point}
                  </li>
                ))}
              </ul>
            </div>

            {/* Extensions */}
            <div
              className="card-plate"
              style={{
                backgroundColor: 'var(--warning-bg)',
                borderColor: 'var(--warning-border)',
                padding: '20px 22px'
              }}
            >
              <h2 style={{ fontFamily: 'var(--font-display)', fontSize: '1rem', fontWeight: 800, color: 'var(--warning-text)', margin: '0 0 10px', display: 'flex', alignItems: 'center', gap: '8px' }}>
                <Icon name="sparkles" size={18} style={{ color: 'var(--warning-text)' }} />
                Ambitious Extensions (Optional)
              </h2>
              <ul style={{ margin: 0, paddingLeft: '18px', display: 'flex', flexDirection: 'column', gap: '6px' }}>
                {project.extensions.map((ext, idx) => (
                  <li key={idx} style={{ fontSize: '0.88rem', color: 'var(--text-primary)', lineHeight: 1.5 }}>
                    {ext}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        )}

        {/* Small expand button if collapsed */}
        {isSidebarCollapsed && (
          <button
            type="button"
            onClick={() => {
              sound.playClick();
              setIsSidebarCollapsed(false);
            }}
            style={{
              position: 'absolute',
              left: '12px',
              top: '12px',
              zIndex: 20,
              display: 'flex',
              alignItems: 'center',
              gap: '6px',
              backgroundColor: 'var(--bg-surface)',
              border: '1.5px solid var(--border-default)',
              boxShadow: '0 2px 8px rgba(0,0,0,0.2)',
              borderRadius: 'var(--radius-md)',
              padding: '6px 12px',
              fontSize: '0.8rem',
              fontWeight: 800,
              color: 'var(--text-primary)',
              cursor: 'pointer'
            }}
            title="Expand requirements panel"
          >
            <Icon name="layout-sidebar" size={14} />
            <span>Show Brief</span>
          </button>
        )}

        {/* Right Column: Code Editor & Execution Terminal */}
        <div
          id="project-editor-container"
          className="project-workspace-editor-pane"
          style={{
            flex: isSidebarCollapsed ? '1 1 100%' : '1 1 55%',
            minWidth: 0,
            display: 'flex',
            flexDirection: 'column',
            backgroundColor: '#1E1E1E',
            borderLeft: isSidebarCollapsed ? 'none' : '1px solid var(--border-default)'
          }}
        >
          {/* Runtime readiness banner if Python fails to initialize */}
          {project.language === 'python' && runtimeStatus.status === 'error' && (
            <div
              role="alert"
              style={{
                padding: '8px 16px',
                backgroundColor: 'var(--error-bg)',
                borderBottom: '1px solid var(--error-border)',
                color: 'var(--error-text)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
                gap: '12px',
                fontSize: '0.8rem'
              }}
            >
              <span>Python runtime unavailable: {runtimeStatus.error || 'Initialization failed.'}</span>
              <button
                type="button"
                onClick={() => codeExecutionService.retryRuntimeInit()}
                style={{
                  background: 'var(--bg-surface)',
                  color: 'var(--text-primary)',
                  border: '1px solid var(--border-default)',
                  borderRadius: '6px',
                  padding: '4px 10px',
                  fontWeight: 700,
                  cursor: 'pointer'
                }}
              >
                Retry Runtime
              </button>
            </div>
          )}

          {/* Editor Header Bar */}
          <div
            style={{
              minHeight: '48px',
              backgroundColor: '#252526',
              borderBottom: '1px solid #333333',
              padding: '6px 14px',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              flexWrap: 'wrap',
              gap: '8px'
            }}
          >
            <div style={{ display: 'flex', alignItems: 'center', gap: '8px', flexWrap: 'wrap' }}>
              <Icon name="code" size={16} style={{ color: '#10B981' }} />
              <span style={{ fontSize: '0.84rem', fontWeight: 700, color: '#D4D4D4', fontFamily: 'var(--font-mono, monospace)' }}>
                {langMeta.fileName}
              </span>
              <span style={{ fontSize: '0.72rem', color: '#D1D5DB', backgroundColor: '#333', padding: '2px 6px', borderRadius: '4px' }}>
                {langMeta.badgeLabel}
              </span>
              {project.language === 'python' && (
                <span style={{ fontSize: '0.7rem', color: runtimeStatus.status === 'ready' ? '#34D399' : '#9CA3AF' }}>
                  {runtimeStatus.status === 'ready' ? '• Python Ready' : runtimeStatus.status === 'initializing' ? '• Loading Python...' : ''}
                </span>
              )}
            </div>

            <div style={{ display: 'flex', alignItems: 'center', gap: '8px', flexWrap: 'wrap' }}>
              {project.language === 'python' && (
                <button
                  type="button"
                  onClick={() => setShowStdinPanel(prev => !prev)}
                  style={{
                    background: showStdinPanel ? '#374151' : 'none',
                    border: '1px solid #4B5563',
                    color: '#D1D5DB',
                    fontSize: '0.75rem',
                    fontWeight: 700,
                    cursor: 'pointer',
                    padding: '4px 10px',
                    borderRadius: '6px'
                  }}
                >
                  Stdin
                </button>
              )}

              <button
                type="button"
                onClick={handleResetCode}
                style={{
                  background: 'none',
                  border: 'none',
                  color: '#D1D5DB',
                  fontSize: '0.75rem',
                  display: 'flex',
                  alignItems: 'center',
                  gap: '4px',
                  cursor: 'pointer',
                  padding: '4px 8px',
                  borderRadius: '4px'
                }}
                title="Reset to starter template"
              >
                <Icon name="history" size={14} />
                <span>Reset</span>
              </button>

              {isRunning ? (
                <Button
                  variant="danger"
                  size="sm"
                  onClick={handleStop}
                  icon={<Icon name="square" size={12} fill="#fff" />}
                  style={{ fontWeight: 800, padding: '7px 14px' }}
                >
                  STOP
                </Button>
              ) : (
                <Button
                  variant="success"
                  size="sm"
                  onClick={handleRun}
                  icon={<Icon name="player-play" size={14} fill="#fff" />}
                  style={{ fontWeight: 800, padding: '7px 16px' }}
                >
                  RUN CODE
                </Button>
              )}
            </div>
          </div>

          {/* Optional pre-queued stdin drawer */}
          {showStdinPanel && project.language === 'python' && (
            <div style={{ backgroundColor: '#1F2937', borderBottom: '1px solid #374151', padding: '10px 14px' }}>
              <label htmlFor="project-preset-stdin" style={{ display: 'block', fontSize: '0.74rem', color: '#E5E7EB', fontWeight: 700, marginBottom: '6px' }}>
                Pre-queued Program Input (one line per input() call)
              </label>
              <textarea
                id="project-preset-stdin"
                rows={2}
                value={presetStdin}
                onChange={(e) => setPresetStdin(e.target.value)}
                placeholder={'42\nyes'}
                style={{
                  width: '100%',
                  backgroundColor: '#111827',
                  color: '#F9FAFB',
                  border: '1px solid #4B5563',
                  borderRadius: '6px',
                  padding: '6px 8px',
                  fontFamily: 'var(--font-mono, monospace)',
                  fontSize: '0.8rem',
                  resize: 'vertical'
                }}
              />
            </div>
          )}

          {/* Monaco Code Editor */}
          <div className="project-workspace-monaco" style={{ flex: 1, minHeight: '320px' }}>
            <Editor
              height="100%"
              language={langMeta.monacoLang}
              value={code}
              onChange={(val) => handleCodeChange(val || '')}
              theme={theme === 'dark' ? 'vs-dark' : 'light'}
              onMount={(editor) => {
                editorRef.current = editor;
              }}
              options={{
                fontSize: 14,
                fontFamily: 'JetBrains Mono, Fira Code, monospace',
                minimap: { enabled: false },
                lineNumbers: 'on',
                scrollBeyondLastLine: false,
                automaticLayout: true,
                tabSize: 4,
                wordWrap: 'on',
                padding: { top: 12, bottom: 12 }
              }}
            />
          </div>

          {/* Interactive Stdin Prompt Bar when Python input() pauses execution */}
          {awaitingInput && project.language === 'python' && (
            <form
              onSubmit={handleSubmitStdinValue}
              style={{
                backgroundColor: '#1E293B',
                borderTop: '1px solid #334155',
                padding: '10px 14px',
                display: 'flex',
                flexWrap: 'wrap',
                alignItems: 'center',
                gap: '8px'
              }}
            >
              <label htmlFor="project-stdin-input" style={{ fontSize: '0.8rem', color: '#93C5FD', fontWeight: 700, fontFamily: 'var(--font-mono, monospace)' }}>
                {inputPrompt}
              </label>
              <input
                id="project-stdin-input"
                ref={stdinInputRef}
                type="text"
                value={pendingStdinValue}
                onChange={(e) => setPendingStdinValue(e.target.value)}
                placeholder="Type input and press Enter..."
                style={{
                  flex: '1 1 180px',
                  backgroundColor: '#0F172A',
                  color: '#F8FAFC',
                  border: '1px solid #60A5FA',
                  borderRadius: '6px',
                  padding: '6px 10px',
                  fontFamily: 'var(--font-mono, monospace)',
                  fontSize: '0.82rem'
                }}
              />
              <Button variant="primary" size="sm" type="submit">
                Submit Input
              </Button>
            </form>
          )}

          {/* Terminal Output Console */}
          <div
            className="project-workspace-terminal"
            style={{
              height: '240px',
              backgroundColor: '#181818',
              borderTop: '2px solid #2D3748',
              display: 'flex',
              flexDirection: 'column'
            }}
          >
            {/* Console Toolbar */}
            <div
              style={{
                height: '36px',
                backgroundColor: '#1F1F1F',
                padding: '0 16px',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
                borderBottom: '1px solid #2D2D2D'
              }}
            >
              <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                <Icon name="terminal" size={14} style={{ color: '#9CA3AF' }} />
                <span style={{ fontSize: '0.72rem', fontWeight: 800, color: '#9CA3AF', textTransform: 'uppercase', letterSpacing: '0.05em' }}>
                  TERMINAL OUTPUT
                </span>
                {executionTime !== null && (
                  <span style={{ fontSize: '0.7rem', color: '#9CA3AF', fontFamily: 'monospace' }}>
                    ({executionTime} ms)
                  </span>
                )}
              </div>

              {(output || errorOutput || webPreviewHtml) && (
                <button
                  type="button"
                  onClick={() => {
                    setOutput('');
                    setErrorOutput('');
                    setWebPreviewHtml('');
                    setHasError(false);
                  }}
                  style={{
                    background: 'none',
                    border: 'none',
                    color: '#D1D5DB',
                    fontSize: '0.72rem',
                    cursor: 'pointer',
                    padding: '2px 6px'
                  }}
                >
                  Clear Console
                </button>
              )}
            </div>

            {/* Console Body */}
            <div
              style={{
                flex: 1,
                overflowY: 'auto',
                padding: '12px 16px',
                fontFamily: 'var(--font-mono, monospace)',
                fontSize: '0.85rem',
                lineHeight: 1.5
              }}
            >
              {webPreviewHtml && (
                <iframe
                  title={`${project.title} Live Preview`}
                  sandbox="allow-scripts"
                  srcDoc={webPreviewHtml}
                  style={{
                    width: '100%',
                    height: '160px',
                    border: '1px solid #374151',
                    borderRadius: '6px',
                    backgroundColor: '#FFFFFF',
                    marginBottom: '8px'
                  }}
                />
              )}
              {output && (
                <pre style={{ margin: 0, whiteSpace: 'pre-wrap', fontFamily: 'inherit', color: '#4ADE80' }}>
                  {output}
                </pre>
              )}
              {errorOutput && (
                <pre
                  style={{
                    margin: output ? '10px 0 0' : 0,
                    whiteSpace: 'pre-wrap',
                    fontFamily: 'inherit',
                    color: '#F87171'
                  }}
                >
                  [Error] {errorOutput}
                </pre>
              )}
              {!output && !errorOutput && !webPreviewHtml && (
                <div style={{ color: '#9CA3AF', fontStyle: 'italic', fontSize: '0.8rem' }}>
                  {hasError
                    ? 'Execution failed.'
                    : 'Write your code above and click RUN CODE to execute and see console output.'}
                </div>
              )}
            </div>
          </div>
        </div>
      </main>
    </div>
  );
};
