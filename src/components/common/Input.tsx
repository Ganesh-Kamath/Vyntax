import React from 'react';

export interface InputProps extends React.InputHTMLAttributes<HTMLInputElement> {
  label?: string;
  helperText?: string;
  error?: string;
  leftIcon?: React.ReactNode;
  rightElement?: React.ReactNode;
  fullWidth?: boolean;
}

/**
 * Standardized text input aligned with VYNTAX Midnight Ink / Electric Periwinkle tokens.
 */
export const Input: React.FC<InputProps> = ({
  label,
  helperText,
  error,
  leftIcon,
  rightElement,
  fullWidth = true,
  id,
  className = '',
  style,
  ...props
}) => {
  const inputId = id || (label ? `vyntax-input-${label.toLowerCase().replace(/\s+/g, '-')}` : undefined);

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '6px', width: fullWidth ? '100%' : 'auto' }}>
      {label && (
        <label
          htmlFor={inputId}
          style={{
            fontSize: 'var(--text-xs)',
            fontFamily: 'var(--font-mono)',
            fontWeight: 600,
            color: 'var(--text-secondary)',
            letterSpacing: '0.04em',
            textTransform: 'uppercase',
          }}
        >
          {label}
        </label>
      )}
      <div style={{ position: 'relative', display: 'flex', alignItems: 'center' }}>
        {leftIcon && (
          <span
            style={{
              position: 'absolute',
              left: '12px',
              display: 'inline-flex',
              color: 'var(--text-muted)',
              pointerEvents: 'none',
            }}
          >
            {leftIcon}
          </span>
        )}
        <input
          id={inputId}
          className={`vyntax-input ${error ? 'vyntax-input-error' : ''} ${className}`}
          style={{
            width: '100%',
            padding: `10px ${rightElement ? '38px' : '14px'} 10px ${leftIcon ? '38px' : '14px'}`,
            backgroundColor: 'var(--bg-surface-subtle)',
            color: 'var(--text-primary)',
            border: `1px solid ${error ? 'var(--error-border)' : 'var(--border-default)'}`,
            borderRadius: 'var(--radius-md)',
            fontSize: 'var(--text-sm)',
            fontFamily: 'var(--font-sans)',
            outline: 'none',
            transition: 'border-color var(--transition-fast), box-shadow var(--transition-fast)',
            ...style,
          }}
          aria-invalid={Boolean(error) || undefined}
          {...props}
        />
        {rightElement && (
          <span style={{ position: 'absolute', right: '10px', display: 'inline-flex' }}>
            {rightElement}
          </span>
        )}
      </div>
      {(error || helperText) && (
        <span
          style={{
            fontSize: 'var(--text-xs)',
            color: error ? 'var(--error-text)' : 'var(--text-muted)',
            lineHeight: 1.4,
          }}
        >
          {error || helperText}
        </span>
      )}
    </div>
  );
};

export interface SelectOption {
  value: string;
  label: string;
  disabled?: boolean;
}

export interface SelectProps extends React.SelectHTMLAttributes<HTMLSelectElement> {
  label?: string;
  options: SelectOption[];
  error?: string;
  fullWidth?: boolean;
}

/**
 * Standardized select / dropdown control using VYNTAX surface & focus tokens.
 */
export const Select: React.FC<SelectProps> = ({
  label,
  options,
  error,
  fullWidth = true,
  id,
  className = '',
  style,
  ...props
}) => {
  const selectId = id || (label ? `vyntax-select-${label.toLowerCase().replace(/\s+/g, '-')}` : undefined);

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '6px', width: fullWidth ? '100%' : 'auto' }}>
      {label && (
        <label
          htmlFor={selectId}
          style={{
            fontSize: 'var(--text-xs)',
            fontFamily: 'var(--font-mono)',
            fontWeight: 600,
            color: 'var(--text-secondary)',
            letterSpacing: '0.04em',
            textTransform: 'uppercase',
          }}
        >
          {label}
        </label>
      )}
      <select
        id={selectId}
        className={`vyntax-select ${className}`}
        style={{
          width: '100%',
          padding: '10px 32px 10px 14px',
          backgroundColor: 'var(--bg-surface-subtle)',
          color: 'var(--text-primary)',
          border: `1px solid ${error ? 'var(--error-border)' : 'var(--border-default)'}`,
          borderRadius: 'var(--radius-md)',
          fontSize: 'var(--text-sm)',
          fontFamily: 'var(--font-sans)',
          cursor: 'pointer',
          outline: 'none',
          transition: 'border-color var(--transition-fast), box-shadow var(--transition-fast)',
          ...style,
        }}
        aria-invalid={Boolean(error) || undefined}
        {...props}
      >
        {options.map((opt) => (
          <option key={opt.value} value={opt.value} disabled={opt.disabled}>
            {opt.label}
          </option>
        ))}
      </select>
      {error && (
        <span style={{ fontSize: 'var(--text-xs)', color: 'var(--error-text)' }}>{error}</span>
      )}
    </div>
  );
};
