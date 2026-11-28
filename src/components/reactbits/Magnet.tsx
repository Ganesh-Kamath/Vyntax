import React, { useRef, useState } from 'react';

interface MagnetProps {
  children: React.ReactNode;
  padding?: number;
  strength?: number;
  className?: string;
  style?: React.CSSProperties;
}

/**
 * ReactBits-inspired Magnet: subtle magnetic pointer pull for focal actions
 * on fine-pointer desktop devices, automatically disabled for reduced motion.
 */
export const Magnet: React.FC<MagnetProps> = ({
  children,
  strength = 0.22,
  className = '',
  style,
}) => {
  const ref = useRef<HTMLDivElement>(null);
  const [offset, setOffset] = useState({ x: 0, y: 0 });

  const isDisabled = () => {
    if (typeof window === 'undefined') return true;
    const reduced =
      window.matchMedia('(prefers-reduced-motion: reduce)').matches ||
      document.documentElement.getAttribute('data-reduced-motion') === 'true';
    const coarse = window.matchMedia('(pointer: coarse)').matches;
    return reduced || coarse;
  };

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (isDisabled() || !ref.current) return;
    const rect = ref.current.getBoundingClientRect();
    const dx = e.clientX - (rect.left + rect.width / 2);
    const dy = e.clientY - (rect.top + rect.height / 2);
    setOffset({ x: dx * strength, y: dy * strength });
  };

  const handleMouseLeave = () => {
    setOffset({ x: 0, y: 0 });
  };

  return (
    <div
      ref={ref}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      className={className}
      style={{
        display: 'inline-block',
        transform: `translate3d(${offset.x.toFixed(1)}px, ${offset.y.toFixed(1)}px, 0)`,
        transition: offset.x === 0 && offset.y === 0 ? 'transform 220ms var(--ease-out)' : 'transform 60ms linear',
        ...style,
      }}
    >
      {children}
    </div>
  );
};
