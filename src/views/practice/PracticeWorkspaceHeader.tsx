import React from 'react';
import { Icon } from '../../components/ui/Icon';
import { LanguageDefinition, SUPPORTED_LANGUAGES } from '../../types/languages';

interface PracticeWorkspaceHeaderProps {
  title: string;
  subtitle?: string;
  backLabel?: string;
  onBack?: () => void;
  selectedLanguage: LanguageDefinition;
  onSelectLanguage?: (lang: LanguageDefinition) => void;
  saveStatus?: 'saved' | 'saving' | 'unsaved';
  rightExtra?: React.ReactNode;
}

export const PracticeWorkspaceHeader: React.FC<PracticeWorkspaceHeaderProps> = ({
  title,
  subtitle,
  backLabel = 'Practice',
  onBack,
  selectedLanguage,
  onSelectLanguage,
  saveStatus,
  rightExtra
}) => {
  return (
    <header
      className="practice-workspace-header"
      style={{
        minHeight: '56px',
        backgroundColor: '#10131C',
        borderBottom: '1px solid #22283A',
        display: 'flex',
        flexWrap: 'wrap',
        alignItems: 'center',
        justifyContent: 'space-between',
        gap: '10px',
        padding: '8px 14px',
        userSelect: 'none',
        zIndex: 20,
        maxWidth: '100%',
        overflowX: 'clip'
      }}
    >
      {/* Left Back Button & Workspace Breadcrumb */}
      <div style={{ display: 'flex', alignItems: 'center', gap: '10px', minWidth: 0, flexWrap: 'wrap' }}>
        {onBack && (
          <>
            <button
              onClick={onBack}
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: '6px',
                backgroundColor: 'transparent',
                border: '1px solid #2D333B',
                borderRadius: '8px',
                color: '#ADBAC7',
                padding: '6px 10px',
                fontSize: '0.8125rem',
                fontFamily: 'var(--font-sans, system-ui)',
                fontWeight: 600,
                cursor: 'pointer',
                transition: 'all 120ms ease',
                flexShrink: 0
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.backgroundColor = '#1C2128';
                e.currentTarget.style.borderColor = '#444C56';
                e.currentTarget.style.color = '#FFFFFF';
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.backgroundColor = 'transparent';
                e.currentTarget.style.borderColor = '#2D333B';
                e.currentTarget.style.color = '#ADBAC7';
              }}
              title="Return to Practice Navigation"
            >
              <Icon name="arrow-left" size={15} />
              <span>{backLabel}</span>
            </button>

            <div className="desktop-only" style={{ width: '1px', height: '20px', backgroundColor: '#23272E' }} />
          </>
        )}

        <div style={{ display: 'flex', alignItems: 'center', gap: '8px', minWidth: 0, flexWrap: 'wrap' }}>
          <span
            style={{
              color: '#F0F6FC',
              fontSize: '0.9375rem',
              fontWeight: 700,
              fontFamily: 'var(--font-display, inherit)',
              whiteSpace: 'nowrap',
              overflow: 'hidden',
              textOverflow: 'ellipsis'
            }}
          >
            {title}
          </span>
          {subtitle && (
            <span
              className="desktop-only"
              style={{
                color: '#ADBAC7',
                fontSize: '0.75rem',
                backgroundColor: '#1C2128',
                padding: '2px 8px',
                borderRadius: '6px',
                border: '1px solid #2D333B',
                whiteSpace: 'nowrap'
              }}
            >
              {subtitle}
            </span>
          )}
        </div>
      </div>

      {/* Right Controls: Save state, Language selector, Custom Actions */}
      <div style={{ display: 'flex', alignItems: 'center', gap: '10px', flexWrap: 'wrap', maxWidth: '100%' }}>
        {/* Autosave subtle indicator */}
        {saveStatus && (
          <div
            title={saveStatus === 'saving' ? 'Saving draft locally...' : 'Code draft saved locally in your browser'}
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: '5px',
              fontSize: '0.75rem',
              color: saveStatus === 'saving' ? '#E3B341' : '#57AB5F',
              fontFamily: 'var(--font-mono, monospace)',
              whiteSpace: 'nowrap'
            }}
          >
            {saveStatus === 'saving' ? (
              <>
                <span
                  style={{
                    display: 'inline-block',
                    width: '6px',
                    height: '6px',
                    borderRadius: '50%',
                    backgroundColor: '#E3B341',
                    animation: 'pulse 1.5s infinite'
                  }}
                />
                <span>Saving...</span>
              </>
            ) : (
              <>
                <Icon name="check" size={13} stroke={2.5} />
                <span>Saved</span>
              </>
            )}
          </div>
        )}

        {/* Language Selector or Badge */}
        {onSelectLanguage ? (
          <div
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: '6px',
              backgroundColor: '#161B22',
              border: '1px solid #30363D',
              borderRadius: '8px',
              padding: '3px 10px',
              color: '#F0F6FC'
            }}
          >
            <Icon name="code" size={14} style={{ color: '#8EA8FF', flexShrink: 0 }} />
            <select
              aria-label="Select programming language"
              value={selectedLanguage.id}
              onChange={(e) => {
                const nextLang = SUPPORTED_LANGUAGES.find((l) => l.id === e.target.value);
                if (nextLang) onSelectLanguage(nextLang);
              }}
              style={{
                backgroundColor: 'transparent',
                color: '#F0F6FC',
                border: 'none',
                outline: 'none',
                fontSize: '0.8125rem',
                fontWeight: 600,
                fontFamily: 'var(--font-mono, monospace)',
                cursor: 'pointer',
                paddingRight: '4px'
              }}
            >
              {SUPPORTED_LANGUAGES.map((lang) => (
                <option key={lang.id} value={lang.id} style={{ backgroundColor: '#161B22', color: '#F0F6FC' }}>
                  {lang.label}
                </option>
              ))}
            </select>
          </div>
        ) : (
          <div
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: '6px',
              backgroundColor: '#1C2128',
              border: '1px solid #2D333B',
              borderRadius: '8px',
              padding: '4px 10px',
              fontSize: '0.8125rem',
              color: '#C9D1D9',
              fontFamily: 'var(--font-mono, monospace)'
            }}
          >
            <Icon name="code" size={14} style={{ color: '#8EA8FF' }} />
            <span style={{ fontWeight: 600 }}>{selectedLanguage.label}</span>
          </div>
        )}

        {rightExtra && (
          <>
            <div style={{ width: '1px', height: '20px', backgroundColor: '#23272E' }} />
            {rightExtra}
          </>
        )}
      </div>
    </header>
  );
};
