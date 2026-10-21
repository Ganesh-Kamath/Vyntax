import React from 'react';
import { Icon } from '../ui/Icon';
import Counter from './Counter';

interface XPIndicatorProps {
  xp: number;
}

export const XPIndicator: React.FC<XPIndicatorProps> = ({ xp }) => {
  return (
    <div
      style={{
        display: 'inline-flex',
        alignItems: 'center',
        gap: '6px',
        padding: '5px 12px',
        backgroundColor: 'var(--xp-bg)',
        border: '1px solid var(--xp-border)',
        borderRadius: 'var(--radius-full)',
        color: 'var(--xp-text)',
        fontWeight: 700,
        fontSize: 'var(--text-sm)',
        fontFamily: 'var(--font-mono)',
        boxShadow: '0 2px 8px rgba(245, 158, 11, 0.15)',
        transition: 'transform var(--transition-fast)'
      }}
      title={`${xp.toLocaleString()} total XP earned`}
    >
      <Icon name="sparkles" size={16} stroke={2.5} style={{ color: 'var(--xp-solid)' }} />
      <div style={{ display: 'inline-flex', alignItems: 'center' }}>
        <Counter value={xp} fontSize="var(--text-sm)" fontWeight={700} duration={0.8} />
      </div>
      <span style={{ color: 'var(--xp-solid)', fontSize: '11px', letterSpacing: '0.05em' }}>XP</span>
    </div>
  );
};
