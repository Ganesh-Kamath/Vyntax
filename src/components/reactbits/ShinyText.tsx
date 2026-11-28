import React from 'react';

interface ShinyTextProps {
  text: string;
  className?: string;
  style?: React.CSSProperties;
}

/**
 * ReactBits-inspired ShinyText: subtle restrained Electric Periwinkle shimmer for status pills.
 */
export const ShinyText: React.FC<ShinyTextProps> = ({ text, className = '', style }) => {
  return (
    <span
      className={className}
      style={{
        backgroundImage:
          'linear-gradient(110deg, var(--brand-primary) 0%, #F1EEE7 45%, var(--brand-primary) 100%)',
        backgroundSize: '220% 100%',
        WebkitBackgroundClip: 'text',
        backgroundClip: 'text',
        color: 'transparent',
        fontWeight: 700,
        ...style,
      }}
    >
      {text}
    </span>
  );
};
