import React from 'react';

interface AuroraProps {
  className?: string;
  style?: React.CSSProperties;
  intensity?: 'subtle' | 'medium';
}

/**
 * ReactBits-inspired Aurora: restrained Midnight Ink + Electric Periwinkle
 * ambient lighting layer. Pure CSS/radial composition for 60fps & zero WebGL overhead.
 */
export const Aurora: React.FC<AuroraProps> = ({
  className = '',
  style,
  intensity = 'subtle',
}) => {
  const alphaPrimary = intensity === 'medium' ? 0.2 : 0.14;
  const alphaSecondary = intensity === 'medium' ? 0.1 : 0.06;

  return (
    <div
      aria-hidden="true"
      className={className}
      style={{
        position: 'absolute',
        inset: 0,
        pointerEvents: 'none',
        overflow: 'hidden',
        zIndex: 0,
        ...style,
      }}
    >
      <div
        style={{
          position: 'absolute',
          top: '-28%',
          left: '50%',
          transform: 'translateX(-50%)',
          width: '1150px',
          height: '620px',
          background: `radial-gradient(ellipse 58% 50% at 50% 38%, rgba(142, 168, 255, ${alphaPrimary}) 0%, rgba(108, 123, 255, ${alphaSecondary}) 48%, transparent 76%)`,
          filter: 'blur(24px)',
        }}
      />
    </div>
  );
};
