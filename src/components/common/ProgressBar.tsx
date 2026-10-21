import React from 'react';
import Counter from './Counter';

interface ProgressBarProps {
  progress: number; // 0 to 100
  color?: string;
  height?: number;
  showLabel?: boolean;
  label?: string;
}

export const ProgressBar: React.FC<ProgressBarProps> = ({
  progress,
  color = 'var(--brand-primary)',
  height = 8,
  showLabel = false,
  label
}) => {
  const clampedProgress = Math.min(100, Math.max(0, progress));
  const roundedProgress = Math.round(clampedProgress);

  return (
    <div style={{ width: '100%' }}>
      {showLabel && (
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '6px', fontSize: 'var(--text-xs)' }}>
          <span style={{ color: 'var(--text-secondary)', fontWeight: 600, fontFamily: 'var(--font-mono)', textTransform: 'uppercase', letterSpacing: '0.04em' }}>
            {label || 'Progress'}
          </span>
          <span style={{ color: 'var(--text-primary)', fontWeight: 700, fontFamily: 'var(--font-mono)', display: 'inline-flex', alignItems: 'center' }}>
            <Counter value={roundedProgress} fontSize="var(--text-xs)" fontWeight={700} duration={0.6} />%
          </span>
        </div>
      )}
      <div
        style={{
          width: '100%',
          height: `${height}px`,
          backgroundColor: 'var(--bg-surface-subtle)',
          border: '1px solid var(--border-subtle)',
          borderRadius: 'var(--radius-full)',
          overflow: 'hidden',
          position: 'relative'
        }}
        role="progressbar"
        aria-label={label || 'Progress tracker'}
        aria-valuenow={roundedProgress}
        aria-valuemin={0}
        aria-valuemax={100}
      >
        <div
          style={{
            width: `${clampedProgress}%`,
            height: '100%',
            background: color.includes('gradient') ? color : `linear-gradient(90deg, ${color}, var(--brand-secondary, #7928CA))`,
            borderRadius: 'var(--radius-full)',
            transition: 'width 400ms cubic-bezier(0.16, 1, 0.3, 1)',
            boxShadow: '0 0 10px rgba(0, 245, 212, 0.3)'
          }}
        />
      </div>
    </div>
  );
};
