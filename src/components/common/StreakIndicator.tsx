import React from 'react';
import { Icon } from '../ui/Icon';
import Counter from './Counter';

interface StreakIndicatorProps {
  streak: number;
  showLabel?: boolean;
}

export const StreakIndicator: React.FC<StreakIndicatorProps> = ({ streak, showLabel = true }) => {
  return (
    <div
      style={{
        display: 'inline-flex',
        alignItems: 'center',
        gap: '6px',
        padding: '5px 12px',
        backgroundColor: 'var(--streak-bg)',
        border: '1px solid var(--streak-border)',
        borderRadius: 'var(--radius-full)',
        color: 'var(--streak-text)',
        fontWeight: 700,
        fontSize: 'var(--text-sm)',
        fontFamily: 'var(--font-mono)',
        boxShadow: '0 2px 8px rgba(255, 107, 107, 0.15)',
        transition: 'transform var(--transition-fast)'
      }}
      title={`${streak} day learning streak!`}
    >
      <Icon name="flame" size={16} stroke={2.5} style={{ color: 'var(--streak-solid)' }} />
      <div style={{ display: 'inline-flex', alignItems: 'center' }}>
        <Counter value={streak} fontSize="var(--text-sm)" fontWeight={700} duration={0.8} />
      </div>
      {showLabel && (
        <span style={{ color: 'var(--streak-solid)', fontSize: '11px', fontWeight: 600, letterSpacing: '0.02em' }}>
          {streak === 1 ? 'day' : 'days'}
        </span>
      )}
    </div>
  );
};
