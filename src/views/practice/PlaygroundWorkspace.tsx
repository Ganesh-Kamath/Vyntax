import React, { useState, useEffect, useRef } from 'react';
import Editor from '@monaco-editor/react';
import { PracticeWorkspaceHeader } from './PracticeWorkspaceHeader';
import { DEFAULT_LANGUAGE, LanguageDefinition } from '../../types/languages';
import { practiceStorageService } from '../../services/practiceStorageService';
import { codeExecutionService } from '../../services/codeExecutionService';
import { sound } from '../../utils/audio';
import { Icon } from '../../components/ui/Icon';
import { Modal } from '../../components/common/Modal';
import { WebDevPlayground } from './WebDevPlayground';

interface PlaygroundWorkspaceProps {
  onBack?: () => void;
  isEmbedded?: boolean;
}

interface RunHistoryEntry {
  id: string;
  timestamp: string;
  languageLabel: string;
  languageId: string;
  codeSnapshot: string;
  output: string;
  hasError: boolean;
  executionTimeMs: number;
}

type EditorThemeOption = 'vs-dark' | 'light' | 'hc-black';

export const PlaygroundWorkspace: React.FC<PlaygroundWorkspaceProps> = ({ onBack, isEmbedded }) => {
  const [selectedLanguage, setSelectedLanguage] = useState<LanguageDefinition>(DEFAULT_LANGUAGE);
  const [code, setCode] = useState<string>(() => {
    return practiceStorageService.getPlaygroundCode(DEFAULT_LANGUAGE.id, DEFAULT_LANGUAGE.starterTemplate);
  });
  const [saveStatus, setSaveStatus] = useState<'saved' | 'saving' | 'unsaved'>('saved');
  const [output, setOutput] = useState<string>('');
  const [isRunning, setIsRunning] = useState<boolean>(false);
  const [executionTime, setExecutionTime] = useState<number | null>(null);
  const [hasError, setHasError] = useState<boolean>(false);
  const [editorTheme, setEditorTheme] = useState<EditorThemeOption>(() => {
    try {
      const saved = localStorage.getItem('vyntax_playground_editor_theme');
      if (saved === 'vs-dark' || saved === 'light' || saved === 'hc-black') return saved;
    } catch {}
    return 'vs-dark';
  });
  const [runHistory, setRunHistory] = useState<RunHistoryEntry[]>([]);
  const [showHistory, setShowHistory] = useState<boolean>(false);
  const [fontSize, setFontSize] = useState<number>(14);
  const [wordWrap, setWordWrap] = useState<'on' | 'off'>('off');
  const [terminalHeight, setTerminalHeight] = useState<number>(() => {
    try {
      const saved = localStorage.getItem('vyntax_playground_terminal_height');
      if (saved) return Math.max(120, Math.min(window.innerHeight - 200, parseInt(saved, 10)));
    } catch {}
    return 240;
  });
  const [isTerminalCollapsed, setIsTerminalCollapsed] = useState<boolean>(false);
  const [showCheatSheet, setShowCheatSheet] = useState<boolean>(false);
  
  // Resizing state
  const isDraggingRef = useRef<boolean>(false);
  const startYRef = useRef<number>(0);
  const startHeightRef = useRef<number>(240);
  const editorRef = useRef<any>(null);

  // Debounced Autosave (600ms)
  useEffect(() => {
    setSaveStatus('saving');
    const timer = setTimeout(() => {
      practiceStorageService.savePlaygroundCode(selectedLanguage.id, code);
      setSaveStatus('saved');
    }, 600);

    return () => clearTimeout(timer);
  }, [code, selectedLanguage.id]);

  // Handle drag resizing of terminal height
  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      if (!isDraggingRef.current) return;
      const deltaY = startYRef.current - e.clientY;
      const newHeight = Math.max(120, Math.min(window.innerHeight - 200, startHeightRef.current + deltaY));
      setTerminalHeight(newHeight);
      try {
        localStorage.setItem('vyntax_playground_terminal_height', String(newHeight));
      } catch {}
    };

    const handleMouseUp = () => {
      isDraggingRef.current = false;
      document.body.style.cursor = 'default';
      document.body.style.userSelect = 'auto';
    };

    window.addEventListener('mousemove', handleMouseMove);
    window.addEventListener('mouseup', handleMouseUp);
    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
      window.removeEventListener('mouseup', handleMouseUp);
    };
  }, []);

  const handleResizeStart = (e: React.MouseEvent) => {
    isDraggingRef.current = true;
    startYRef.current = e.clientY;
    startHeightRef.current = terminalHeight;
    document.body.style.cursor = 'row-resize';
    document.body.style.userSelect = 'none';
  };

  const handleEditorDidMount = (editor: any, monaco: any) => {
    editorRef.current = editor;
    if (monaco?.KeyMod && monaco?.KeyCode) {
      editor.addCommand(monaco.KeyMod.CtrlCmd | monaco.KeyCode.Enter, () => {
        handleRun();
      });
    }
  };

  const handleRun = async () => {
    if (isRunning) return;
    sound.playClick();
    setIsRunning(true);
    setHasError(false);
    if (isTerminalCollapsed) setIsTerminalCollapsed(false);

    try {
      const res = selectedLanguage.id === 'cpp'
        ? await codeExecutionService.executeCppRaw(code)
        : selectedLanguage.id === 'java'
        ? await codeExecutionService.executeJavaRaw(code)
        : selectedLanguage.id === 'typescript'
        ? await codeExecutionService.executeTypeScriptRaw(code)
        : selectedLanguage.id === 'javascript'
        ? await codeExecutionService.executeJavaScriptRaw(code)
        : await codeExecutionService.executeRaw(code);
      setExecutionTime(res.executionTimeMs);
      const nextHasError = Boolean(res.error);
      const nextOutput = res.error
        ? (res.stdout ? `${res.stdout}\n\n[Execution Error]\n${res.error}` : `[Execution Error]\n${res.error}`)
        : (res.stdout || '(Program completed successfully with no output)');

      setHasError(nextHasError);
      setOutput(nextOutput);
      setRunHistory((prev) => [
        {
          id: `${Date.now()}`,
          timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit', second: '2-digit' }),
          languageLabel: selectedLanguage.label,
          languageId: selectedLanguage.id,
          codeSnapshot: code,
          output: nextOutput,
          hasError: nextHasError,
          executionTimeMs: res.executionTimeMs
        },
        ...prev.slice(0, 7)
      ]);
      if (nextHasError) {
        sound.playError();
      } else {
        sound.playSuccess();
      }
    } catch (err: any) {
      setHasError(true);
      const errOut = `[Execution Failed]\n${err?.message || 'Unknown runtime error'}`;
      setOutput(errOut);
      sound.playError();
    } finally {
      setIsRunning(false);
    }
  };

  // Keyboard shortcuts: Ctrl/Cmd + Enter to run, Ctrl/Cmd + L to clear console
  const handleKeyDown = (e: React.KeyboardEvent) => {
    if ((e.ctrlKey || e.metaKey) && e.key === 'Enter') {
      e.preventDefault();
      handleRun();
    } else if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'l') {
      e.preventDefault();
      handleClearOutput();
    }
  };

  const handleReset = () => {
    if (window.confirm('Reset playground code to default starter template? Current edits will be replaced.')) {
      sound.playClick();
      setCode(selectedLanguage.starterTemplate);
      setOutput('');
      setExecutionTime(null);
      setHasError(false);
      practiceStorageService.resetPlaygroundCode(selectedLanguage.id, selectedLanguage.starterTemplate);
    }
  };

  const handleClearOutput = () => {
    sound.playClick();
    setOutput('');
    setExecutionTime(null);
    setHasError(false);
  };

  return (
    <div
      onKeyDown={handleKeyDown}
      style={{
        display: 'flex',
        flexDirection: 'column',
        height: isEmbedded ? '720px' : '100vh',
        minHeight: isEmbedded ? '600px' : undefined,
        width: '100%',
        backgroundColor: '#10131C',
        color: '#F1EEE7',
        overflow: 'hidden',
        borderRadius: isEmbedded ? '12px' : '0',
        border: isEmbedded ? '1px solid #22283A' : 'none',
        boxShadow: isEmbedded ? '0 12px 32px rgba(0,0,0,0.28)' : 'none'
      }}
    >
      {/* Workspace Header */}
      <PracticeWorkspaceHeader
        title="Playground"
        subtitle={selectedLanguage.id === 'web' ? 'Web Lab (HTML/CSS/JS)' : `${selectedLanguage.label} Workspace`}
        backLabel="Practice"
        onBack={onBack}
        selectedLanguage={selectedLanguage}
        onSelectLanguage={(lang) => {
          setSelectedLanguage(lang);
          setCode(practiceStorageService.getPlaygroundCode(lang.id, lang.starterTemplate));
          setOutput('');
          setHasError(false);
        }}
        saveStatus={saveStatus}
        rightExtra={
          <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
            <button
              onClick={handleReset}
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: '6px',
                backgroundColor: '#21262D',
                border: '1px solid #30363D',
                borderRadius: '8px',
                color: '#C9D1D9',
                padding: '6px 13px',
                fontSize: '0.8125rem',
                fontWeight: 600,
                cursor: 'pointer',
                transition: 'all 120ms ease'
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.backgroundColor = '#30363D';
                e.currentTarget.style.color = '#FFFFFF';
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.backgroundColor = '#21262D';
                e.currentTarget.style.color = '#C9D1D9';
              }}
              title="Reset code to default template"
            >
              <Icon name="refresh" size={14} />
              <span>Reset</span>
            </button>

            <button
              onClick={handleRun}
              disabled={isRunning}
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: '6px',
                backgroundColor: isRunning ? '#14532D' : '#166534',
                border: '1px solid rgba(255, 255, 255, 0.1)',
                borderRadius: '8px',
                color: '#FFFFFF',
                padding: '6px 18px',
                fontSize: '0.8125rem',
                fontWeight: 700,
                cursor: isRunning ? 'not-allowed' : 'pointer',
                boxShadow: 'var(--shadow-xs)',
                opacity: isRunning ? 0.8 : 1,
                transition: 'all 120ms ease'
              }}
              onMouseEnter={(e) => {
                if (!isRunning) e.currentTarget.style.backgroundColor = '#15803D';
              }}
              onMouseLeave={(e) => {
                if (!isRunning) e.currentTarget.style.backgroundColor = '#166534';
              }}
              title="Execute Python Script (Ctrl + Enter)"
            >
              {isRunning ? (
                <>
                  <span
                    style={{
                      display: 'inline-block',
                      width: '12px',
                      height: '12px',
                      borderRadius: '50%',
                      border: '2px solid #FFFFFF',
                      borderTopColor: 'transparent',
                      animation: 'spin 0.8s linear infinite'
                    }}
                  />
                  <span>Running...</span>
                </>
              ) : (
                <>
                  <Icon name="player-play" size={15} />
                  <span>Run</span>
                  <span style={{ fontSize: '0.7rem', color: '#FFFFFF', marginLeft: '2px', fontFamily: 'var(--font-mono, monospace)' }}>
                    (Ctrl+Enter)
                  </span>
                </>
              )}
            </button>
          </div>
        }
      />

      {/* Main IDE Layout: Web Lab OR Vertical Stack with Dominant Editor & Bottom Resizable Terminal */}
      {selectedLanguage.id === 'web' ? (
        <WebDevPlayground />
      ) : (
      <div
        style={{
          display: 'flex',
          flexDirection: 'column',
          flex: 1,
          minHeight: 0,
          backgroundColor: '#0D1117'
        }}
      >
        {/* Editor Area (Dominant Workspace Element) */}
        <div
          style={{
            flex: 1,
            display: 'flex',
            flexDirection: 'column',
            minHeight: '200px',
            position: 'relative'
          }}
        >
          {/* Editor File Tab Bar */}
          <div
            style={{
              height: '36px',
              backgroundColor: '#151926',
              borderBottom: '1px solid #22283A',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              padding: '0 12px',
              userSelect: 'none'
            }}
          >
            <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
              <div
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: '6px',
                  backgroundColor: '#10131C',
                  borderTop: '2px solid #8EA8FF',
                  borderRight: '1px solid #22283A',
                  borderLeft: '1px solid #22283A',
                  padding: '6px 14px',
                  fontSize: '0.8125rem',
                  color: '#F1EEE7',
                  fontFamily: 'var(--font-mono, monospace)',
                  fontWeight: 600
                }}
              >
                <Icon name="code" size={14} style={{ color: '#8EA8FF' }} />
                <span>{selectedLanguage.defaultFileName}</span>
              </div>
            </div>

            <div style={{ display: 'flex', alignItems: 'center', gap: '8px', flexWrap: 'wrap' }}>
              <span style={{ fontSize: '0.75rem', color: '#8B949E', fontFamily: 'var(--font-mono, monospace)' }}>
                UTF-8
              </span>
              <button
                type="button"
                onClick={() => setWordWrap((w) => (w === 'on' ? 'off' : 'on'))}
                style={{
                  backgroundColor: wordWrap === 'on' ? '#1B2030' : '#151926',
                  border: `1px solid ${wordWrap === 'on' ? '#8EA8FF' : '#22283A'}`,
                  color: wordWrap === 'on' ? '#8EA8FF' : '#9BA3B8',
                  fontSize: '0.72rem',
                  padding: '2px 8px',
                  borderRadius: '4px',
                  fontWeight: 600,
                  fontFamily: 'var(--font-mono, monospace)',
                  cursor: 'pointer'
                }}
                title="Toggle word wrap"
              >
                Wrap: {wordWrap === 'on' ? 'On' : 'Off'}
              </button>
              <button
                type="button"
                onClick={() => setFontSize((s) => (s === 14 ? 16 : s === 16 ? 13 : 14))}
                style={{
                  backgroundColor: '#151926',
                  border: '1px solid #22283A',
                  color: '#9BA3B8',
                  fontSize: '0.72rem',
                  padding: '2px 8px',
                  borderRadius: '4px',
                  fontWeight: 600,
                  fontFamily: 'var(--font-mono, monospace)',
                  cursor: 'pointer'
                }}
                title="Cycle editor font size"
              >
                {fontSize}px
              </button>
              <select
                aria-label="Editor theme"
                value={editorTheme}
                onChange={(e) => {
                  const next = e.target.value as EditorThemeOption;
                  setEditorTheme(next);
                  try {
                    localStorage.setItem('vyntax_playground_editor_theme', next);
                  } catch {}
                }}
                style={{
                  backgroundColor: '#21262D',
                  border: '1px solid #30363D',
                  color: '#C9D1D9',
                  fontSize: '0.72rem',
                  padding: '2px 8px',
                  borderRadius: '4px',
                  fontWeight: 600,
                  fontFamily: 'var(--font-mono, monospace)',
                  cursor: 'pointer'
                }}
              >
                <option value="vs-dark">Theme: Midnight Dark</option>
                <option value="light">Theme: Porcelain Light</option>
                <option value="hc-black">Theme: High Contrast</option>
              </select>
              <button
                onClick={() => setShowHistory((prev) => !prev)}
                style={{
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: '4px',
                  backgroundColor: showHistory ? '#1F2937' : '#21262D',
                  border: `1px solid ${showHistory ? '#8EA8FF' : '#30363D'}`,
                  color: showHistory ? '#8EA8FF' : '#C9D1D9',
                  fontSize: '0.72rem',
                  cursor: 'pointer',
                  padding: '2px 8px',
                  borderRadius: '4px',
                  fontWeight: 600,
                  fontFamily: 'var(--font-mono, monospace)'
                }}
                title="Toggle recent execution history"
              >
                <Icon name="history" size={13} />
                <span>History ({runHistory.length})</span>
              </button>
              <button
                onClick={() => setShowCheatSheet(true)}
                style={{
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: '4px',
                  backgroundColor: '#21262D',
                  border: '1px solid #30363D',
                  color: '#C9D1D9',
                  fontSize: '0.72rem',
                  cursor: 'pointer',
                  padding: '2px 8px',
                  borderRadius: '4px',
                  fontWeight: 600,
                  fontFamily: 'var(--font-mono, monospace)'
                }}
                title="Keyboard Shortcuts Cheat Sheet"
              >
                <Icon name="help-circle" size={13} />
                <span>Shortcuts</span>
              </button>
            </div>
          </div>

          {/* Monaco Editor Container */}
          <div style={{ flex: 1, minHeight: 0, position: 'relative' }}>
            <Editor
              height="100%"
              language={selectedLanguage.monacoLanguage}
              theme={editorTheme}
              value={code}
              onChange={(val) => setCode(val || '')}
              onMount={handleEditorDidMount}
              options={{
                fontSize,
                wordWrap,
                fontFamily: "'IBM Plex Mono', 'JetBrains Mono', Menlo, Consolas, monospace",
                lineNumbers: 'on',
                minimap: { enabled: false },
                scrollBeyondLastLine: false,
                automaticLayout: true,
                tabSize: 4,
                insertSpaces: true,
                renderLineHighlight: 'all',
                cursorBlinking: 'smooth',
                padding: { top: 14, bottom: 14 },
                smoothScrolling: true,
                bracketPairColorization: { enabled: true },
                glyphMargin: false,
                folding: true,
                lineDecorationsWidth: 10,
                lineNumbersMinChars: 3
              }}
            />
          </div>
        </div>

        {/* Resizable Terminal Panel */}
        <div
          style={{
            display: 'flex',
            flexDirection: 'column',
            height: isTerminalCollapsed ? '36px' : `${terminalHeight}px`,
            backgroundColor: '#090D13',
            borderTop: '1px solid #21262D',
            transition: isDraggingRef.current ? 'none' : 'height 120ms ease'
          }}
        >
          {/* Resize Handle Strip */}
          {!isTerminalCollapsed && (
            <div
              onMouseDown={handleResizeStart}
              className="ide-resize-handle"
              style={{
                height: '4px',
                cursor: 'row-resize',
                backgroundColor: 'transparent',
                position: 'relative',
                zIndex: 10
              }}
              title="Drag to resize terminal"
            />
          )}

          {/* Terminal Header Bar */}
          <div
            style={{
              height: '36px',
              backgroundColor: '#161B22',
              borderBottom: isTerminalCollapsed ? 'none' : '1px solid #21262D',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              padding: '0 12px',
              userSelect: 'none'
            }}
          >
            <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
              <Icon name="terminal" size={15} style={{ color: hasError ? '#F85149' : '#58A6FF' }} />
              <span
                style={{
                  fontSize: '0.8125rem',
                  fontWeight: 700,
                  color: '#C9D1D9',
                  fontFamily: 'var(--font-mono, monospace)',
                  letterSpacing: '0.04em'
                }}
              >
                TERMINAL OUTPUT
              </span>

              {executionTime !== null && (
                <span
                  style={{
                    fontSize: '0.7rem',
                    color: '#8B949E',
                    backgroundColor: '#21262D',
                    padding: '1px 6px',
                    borderRadius: '4px',
                    fontFamily: 'var(--font-mono, monospace)'
                  }}
                >
                  {executionTime}ms
                </span>
              )}

              {hasError && (
                <span
                  style={{
                    fontSize: '0.7rem',
                    color: '#FF7B72',
                    backgroundColor: '#351F28',
                    padding: '1px 6px',
                    borderRadius: '4px',
                    fontFamily: 'var(--font-mono, monospace)',
                    fontWeight: 700
                  }}
                >
                  Error
                </span>
              )}
            </div>

            <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
              {output && !isTerminalCollapsed && (
                <>
                  <button
                    onClick={() => {
                      navigator.clipboard.writeText(output);
                      sound.playClick();
                    }}
                    style={{
                      display: 'inline-flex',
                      alignItems: 'center',
                      gap: '4px',
                      backgroundColor: 'transparent',
                      border: 'none',
                      color: '#8B949E',
                      fontSize: '0.75rem',
                      cursor: 'pointer',
                      fontFamily: 'var(--font-mono, monospace)',
                      padding: '3px 6px',
                      borderRadius: '4px'
                    }}
                    onMouseEnter={(e) => {
                      e.currentTarget.style.color = '#F0F6FC';
                      e.currentTarget.style.backgroundColor = '#21262D';
                    }}
                    onMouseLeave={(e) => {
                      e.currentTarget.style.color = '#8B949E';
                      e.currentTarget.style.backgroundColor = 'transparent';
                    }}
                    title="Copy terminal output"
                  >
                    <Icon name="copy" size={13} />
                    <span>Copy</span>
                  </button>
                  <button
                    onClick={handleClearOutput}
                  style={{
                    display: 'inline-flex',
                    alignItems: 'center',
                    gap: '4px',
                    backgroundColor: 'transparent',
                    border: 'none',
                    color: '#8B949E',
                    fontSize: '0.75rem',
                    cursor: 'pointer',
                    fontFamily: 'var(--font-mono, monospace)',
                    padding: '3px 6px',
                    borderRadius: '4px'
                  }}
                  onMouseEnter={(e) => {
                    e.currentTarget.style.color = '#F0F6FC';
                    e.currentTarget.style.backgroundColor = '#21262D';
                  }}
                  onMouseLeave={(e) => {
                    e.currentTarget.style.color = '#8B949E';
                    e.currentTarget.style.backgroundColor = 'transparent';
                  }}
                  title="Clear terminal console"
                >
                  <Icon name="trash" size={13} />
                  <span>Clear</span>
                </button>
              </>
            )}

              <button
                onClick={() => setIsTerminalCollapsed(prev => !prev)}
                style={{
                  display: 'inline-flex',
                  alignItems: 'center',
                  backgroundColor: 'transparent',
                  border: 'none',
                  color: '#8B949E',
                  cursor: 'pointer',
                  padding: '3px'
                }}
                title={isTerminalCollapsed ? 'Expand terminal' : 'Collapse terminal'}
              >
                <Icon name={isTerminalCollapsed ? 'chevron-up' : 'chevron-down'} size={15} />
              </button>
            </div>
          </div>

          {/* Execution History Drawer */}
          {showHistory && !isTerminalCollapsed && (
            <div
              style={{
                borderBottom: '1px solid #21262D',
                backgroundColor: '#0D1117',
                padding: '8px 12px',
                display: 'flex',
                gap: '8px',
                overflowX: 'auto'
              }}
            >
              {runHistory.length === 0 ? (
                <span style={{ fontSize: '0.75rem', color: '#8B949E', fontFamily: 'var(--font-mono, monospace)' }}>
                  No executions recorded yet. Run your code to capture history.
                </span>
              ) : (
                runHistory.map((item) => (
                  <button
                    key={item.id}
                    onClick={() => {
                      sound.playClick();
                      setOutput(item.output);
                      setHasError(item.hasError);
                      setExecutionTime(item.executionTimeMs);
                    }}
                    style={{
                      display: 'inline-flex',
                      alignItems: 'center',
                      gap: '6px',
                      padding: '4px 10px',
                      borderRadius: '6px',
                      backgroundColor: '#161B22',
                      border: `1px solid ${item.hasError ? '#351F28' : '#21262D'}`,
                      color: item.hasError ? '#FF7B72' : '#C9D1D9',
                      fontSize: '0.72rem',
                      fontFamily: 'var(--font-mono, monospace)',
                      whiteSpace: 'nowrap',
                      cursor: 'pointer'
                    }}
                    title="View this run's output"
                  >
                    <span style={{ width: '6px', height: '6px', borderRadius: '50%', backgroundColor: item.hasError ? '#F85149' : '#2EA043' }} />
                    <span>{item.languageLabel}</span>
                    <span style={{ color: '#8B949E' }}>{item.executionTimeMs}ms</span>
                    <span style={{ color: '#6E7681' }}>{item.timestamp}</span>
                  </button>
                ))
              )}
            </div>
          )}

          {/* Terminal Console Output Stream */}
          {!isTerminalCollapsed && (
            <div
              style={{
                flex: 1,
                padding: '14px 16px',
                overflowY: 'auto',
                fontFamily: "'JetBrains Mono', 'Fira Code', Consolas, monospace",
                fontSize: '0.875rem',
                lineHeight: 1.6,
                color: hasError ? '#FF7B72' : '#7EE787',
                whiteSpace: 'pre-wrap',
                wordBreak: 'break-word',
                backgroundColor: '#090D13'
              }}
            >
              {output ? (
                hasError ? (
                  <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
                    <div
                      style={{
                        display: 'inline-flex',
                        alignItems: 'center',
                        gap: '8px',
                        padding: '6px 10px',
                        borderRadius: '6px',
                        backgroundColor: 'rgba(248, 113, 113, 0.1)',
                        border: '1px solid rgba(248, 113, 113, 0.3)',
                        color: '#FCA5A5',
                        fontSize: '0.78rem',
                        fontWeight: 600,
                        alignSelf: 'flex-start'
                      }}
                    >
                      <Icon name="alert-triangle" size={14} />
                      <span>Execution stopped with error</span>
                    </div>
                    <div>{output}</div>
                  </div>
                ) : (
                  output
                )
              ) : (
                <div style={{ color: '#8B949E', fontStyle: 'italic', fontSize: '0.8125rem' }}>
                  Output will appear here.
                </div>
              )}
            </div>
          )}

          {/* Terminal Status Footer */}
          {!isTerminalCollapsed && (
            <div
              style={{
                height: '26px',
                backgroundColor: '#0D1117',
                borderTop: '1px solid #21262D',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
                padding: '0 12px',
                fontSize: '0.72rem',
                color: '#8B949E',
                fontFamily: 'var(--font-mono, monospace)'
              }}
            >
              <div style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
                <span
                  style={{
                    width: '6px',
                    height: '6px',
                    borderRadius: '50%',
                    backgroundColor: isRunning ? '#D29922' : hasError ? '#F85149' : '#2EA043'
                  }}
                />
                <span>
                  {isRunning
                    ? 'Running...'
                    : hasError
                    ? 'Execution failed'
                    : executionTime !== null
                    ? `Completed · ${executionTime} ms`
                    : 'Ready'}
                </span>
              </div>
              <span>
                {selectedLanguage.id === 'python'
                  ? 'Pyodide Python Sandbox'
                  : selectedLanguage.id === 'javascript'
                  ? 'V8 JavaScript Sandbox'
                  : selectedLanguage.id === 'typescript'
                  ? 'TypeScript Compiler & Sandbox'
                  : selectedLanguage.id === 'java'
                  ? 'Java Sandbox'
                  : 'C++20 Sandbox'}
              </span>
            </div>
          )}
        </div>
      </div>
      )}

      {/* Keyboard Shortcuts Cheat Sheet Modal */}
      <Modal
        isOpen={showCheatSheet}
        onClose={() => setShowCheatSheet(false)}
        title="Playground Keyboard Shortcuts"
      >
        <div style={{ display: 'flex', flexDirection: 'column', gap: '14px', padding: '6px 0 16px' }}>
          <p style={{ fontSize: '0.88rem', color: 'var(--text-secondary)', margin: '0 0 4px', lineHeight: 1.5 }}>
            Boost your coding speed with tactile IDE shortcuts supported in the sandbox.
          </p>

          <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
            {[
              { keys: ['Ctrl / ⌘', 'Enter'], desc: 'Run code in active sandbox', highlight: true },
              { keys: ['Ctrl / ⌘', 'L'], desc: 'Clear terminal console output', highlight: false },
              { keys: ['Ctrl / ⌘', 'K'], desc: 'Open global VYNTAX Command Palette', highlight: false },
              { keys: ['Ctrl / ⌘', 'S'], desc: 'Autosave code to local storage', highlight: false },
              { keys: ['Esc'], desc: 'Dismiss active modal or palette', highlight: false },
              { keys: ['Tab'], desc: 'Indent 4 spaces (soft tabs)', highlight: false },
              { keys: ['Shift', 'Tab'], desc: 'Outdent line / unindent', highlight: false }
            ].map((sc, i) => (
              <div
                key={i}
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                  padding: '10px 14px',
                  backgroundColor: sc.highlight ? 'var(--brand-light)' : 'var(--bg-surface-subtle)',
                  borderRadius: 'var(--radius-md)',
                  border: `1.5px solid ${sc.highlight ? 'var(--brand-border)' : 'var(--border-default)'}`
                }}
              >
                <span style={{ fontSize: '0.85rem', fontWeight: 600, color: 'var(--text-primary)' }}>
                  {sc.desc}
                </span>
                <div style={{ display: 'flex', alignItems: 'center', gap: '4px' }}>
                  {sc.keys.map((k, j) => (
                    <kbd
                      key={j}
                      style={{
                        padding: '3px 8px',
                        fontSize: '0.75rem',
                        fontWeight: 800,
                        fontFamily: 'var(--font-mono)',
                        backgroundColor: 'var(--bg-surface)',
                        border: '1px solid var(--border-strong)',
                        borderRadius: '4px',
                        color: 'var(--text-primary)',
                        boxShadow: '0 1px 0 var(--border-strong)'
                      }}
                    >
                      {k}
                    </kbd>
                  ))}
                </div>
              </div>
            ))}
          </div>

          <div style={{ display: 'flex', justifyContent: 'flex-end', marginTop: '12px' }}>
            <button
              onClick={() => setShowCheatSheet(false)}
              style={{
                padding: '8px 20px',
                borderRadius: 'var(--radius-md)',
                backgroundColor: 'var(--brand-primary)',
                border: '1.5px solid var(--brand-bevel)',
                boxShadow: '0 2px 0 var(--brand-bevel)',
                color: '#FFFFFF',
                fontWeight: 800,
                fontSize: '0.85rem',
                cursor: 'pointer'
              }}
            >
              Got it
            </button>
          </div>
        </div>
      </Modal>
    </div>
  );
};
