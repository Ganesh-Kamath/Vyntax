import React, { useEffect, useState } from 'react';

interface BlurTextProps {
  text: string;
  delayMs?: number;
  className?: string;
  style?: React.CSSProperties;
  as?: 'h1' | 'h2' | 'h3' | 'p' | 'span';
}

/**
 * ReactBits-inspired BlurText: restrained word-by-word entrance for hero/section headings.
 */
export const BlurText: React.FC<BlurTextProps> = ({
  text,
  delayMs = 35,
  className = '',
  style,
  as: Tag = 'h1',
}) => {
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    const reduced =
      typeof window !== 'undefined' &&
      (window.matchMedia('(prefers-reduced-motion: reduce)').matches ||
        document.documentElement.getAttribute('data-reduced-motion') === 'true');
    if (reduced) {
      setMounted(true);
      return;
    }
    const id = requestAnimationFrame(() => setMounted(true));
    return () => cancelAnimationFrame(id);
  }, [text]);

  const words = text.split(' ');

  return (
    <Tag className={className} style={{ display: Tag === 'span' ? 'inline' : 'block', ...style }}>
      {words.map((word, idx) => (
        <React.Fragment key={`${word}-${idx}`}>
          <span
            style={{
              display: 'inline-block',
              opacity: mounted ? 1 : 0,
              filter: mounted ? 'blur(0px)' : 'blur(6px)',
              transform: mounted ? 'translateY(0)' : 'translateY(6px)',
              transition: `opacity 320ms var(--ease-out) ${idx * delayMs}ms, filter 320ms var(--ease-out) ${idx * delayMs}ms, transform 320ms var(--ease-out) ${idx * delayMs}ms`,
            }}
          >
            {word}
          </span>
          {idx < words.length - 1 ? ' ' : ''}
        </React.Fragment>
      ))}
    </Tag>
  );
};
