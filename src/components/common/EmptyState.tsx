import React from 'react';
import { Icon } from '../ui/Icon';
import { Button } from './Button';
import { ModelViewerFrame } from './ModelViewerFrame';

export interface EmptyStateProps {
  icon?: string;
  title: string;
  description: string;
  actionLabel?: string;
  onAction?: () => void;
  secondaryActionLabel?: string;
  onSecondaryAction?: () => void;
  className?: string;
  style?: React.CSSProperties;
  modelUrl?: string;
  modelAlt?: string;
  use3D?: boolean;
}

export const EmptyState: React.FC<EmptyStateProps> = ({
  icon = 'search',
  title,
  description,
  actionLabel,
  onAction,
  secondaryActionLabel,
  onSecondaryAction,
  className = '',
  style,
  modelUrl,
  modelAlt,
  use3D = false
}) => {
  const effectiveModelUrl = modelUrl || (use3D ? '/models/vyntax-companion.glb' : undefined);

  return (
    <div
      className={`card-plate ${className}`}
      style={{
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        textAlign: 'center',
        padding: 'var(--space-12) var(--space-6)',
        backgroundColor: 'var(--bg-surface)',
        borderRadius: 'var(--radius-2xl)',
        border: '1.5px dashed var(--border-strong)',
        boxShadow: 'none',
        ...style
      }}
    >
      {effectiveModelUrl ? (
        <div style={{ maxWidth: '200px', width: '100%', marginBottom: 'var(--space-4)' }}>
          <ModelViewerFrame
            modelUrl={effectiveModelUrl}
            modelAlt={modelAlt || title}
            technicalBadge="3D SENSOR TELEMETRY"
            height="150px"
            autoRotateSpeed={0.8}
          />
        </div>
      ) : (
        <div
          style={{
            width: '64px',
            height: '64px',
            borderRadius: 'var(--radius-xl)',
            backgroundColor: 'var(--bg-surface-subtle)',
            border: '1.5px solid var(--border-default)',
            boxShadow: 'var(--tactile-card)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            color: 'var(--brand-primary)',
            marginBottom: 'var(--space-4)'
          }}
        >
          <Icon name={icon} size={30} />
        </div>
      )}

      <h3
        style={{
          fontFamily: 'var(--font-display)',
          fontSize: 'var(--text-xl)',
          fontWeight: 800,
          color: 'var(--text-primary)',
          marginBottom: 'var(--space-2)'
        }}
      >
        {title}
      </h3>

      <p
        style={{
          fontSize: 'var(--text-sm)',
          color: 'var(--text-secondary)',
          maxWidth: '420px',
          lineHeight: 1.5,
          marginBottom: actionLabel || secondaryActionLabel ? 'var(--space-6)' : '0'
        }}
      >
        {description}
      </p>

      {(actionLabel || secondaryActionLabel) && (
        <div style={{ display: 'flex', alignItems: 'center', gap: 'var(--space-3)', flexWrap: 'wrap', justifyContent: 'center' }}>
          {actionLabel && onAction && (
            <Button variant="primary" size="md" onClick={onAction}>
              {actionLabel}
            </Button>
          )}
          {secondaryActionLabel && onSecondaryAction && (
            <Button variant="secondary" size="md" onClick={onSecondaryAction}>
              {secondaryActionLabel}
            </Button>
          )}
        </div>
      )}
    </div>
  );
};
