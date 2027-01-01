import React from 'react';

export interface TooltipProps {
  content: React.ReactNode;
  children: React.ReactNode;
  position?: 'top' | 'bottom';
  align?: 'center' | 'right';
  className?: string;
}

export const Tooltip: React.FC<TooltipProps> = ({
  content,
  children,
  position = 'top',
  align = 'center',
  className = ''
}) => {
  if (!content) return <>{children}</>;

  const positionClass = position === 'bottom' ? 'vyntax-tooltip-bottom' : 'vyntax-tooltip-top';
  const alignClass = align === 'right' ? 'vyntax-tooltip-right' : '';

  return (
    <div className={`vyntax-tooltip-wrapper ${className}`}>
      {children}
      <div
        role="tooltip"
        className={`vyntax-tooltip-content ${positionClass} ${alignClass}`.trim()}
      >
        {content}
      </div>
    </div>
  );
};
