import React, { useEffect, useState } from 'react';

interface SplitTextProps {
  text: string;
  delayMs?: number;
  className?: string;
  style?: React.CSSProperties;
  as?: 'h1' | 'h2' | 'h3' | 'p' | 'span';
}

/**
 * ReactBits-inspired SplitText: clean line/word staggered typographic entrance
 * that honors prefers-reduced-motion and preserves natural word spacing.
 */
export const SplitText: React.FC<SplitTextProps> = ({
  text,
  delayMs = 28,
  className = '',
  style,
  as: Tag = 'span',
}) => {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const reduced =
      typeof window !== 'undefined' &&
      (window.matchMedia('(prefers-reduced-motion: reduce)').matches ||
        document.documentElement.getAttribute('data-reduced-motion') === 'true');
    if (reduced) {
      setVisible(true);
      return;
    }
    const id = requestAnimationFrame(() => setVisible(true));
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
              opacity: visible ? 1 : 0,
              transform: visible ? 'translateY(0)' : 'translateY(10px)',
              transition: `opacity 300ms var(--ease-out) ${idx * delayMs}ms, transform 300ms var(--ease-out) ${idx * delayMs}ms`,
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
