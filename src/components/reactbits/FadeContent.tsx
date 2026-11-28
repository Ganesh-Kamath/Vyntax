import React, { useEffect, useRef, useState } from 'react';

interface FadeContentProps {
  children: React.ReactNode;
  blur?: boolean;
  durationMs?: number;
  delayMs?: number;
  yOffset?: number;
  className?: string;
  style?: React.CSSProperties;
}

/**
 * ReactBits-inspired FadeContent: clean entrance reveal that honors prefers-reduced-motion.
 */
export const FadeContent: React.FC<FadeContentProps> = ({
  children,
  blur = false,
  durationMs = 360,
  delayMs = 0,
  yOffset = 10,
  className = '',
  style,
}) => {
  const ref = useRef<HTMLDivElement>(null);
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

    const el = ref.current;
    if (!el || typeof IntersectionObserver === 'undefined') {
      setVisible(true);
      return;
    }

    const obs = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true);
          obs.disconnect();
        }
      },
      { threshold: 0.05 }
    );
    obs.observe(el);
    return () => obs.disconnect();
  }, []);

  return (
    <div
      ref={ref}
      className={className}
      style={{
        opacity: visible ? 1 : 0,
        transform: visible ? 'translateY(0)' : `translateY(${yOffset}px)`,
        filter: blur ? (visible ? 'blur(0px)' : 'blur(4px)') : undefined,
        transition: `opacity ${durationMs}ms var(--ease-out) ${delayMs}ms, transform ${durationMs}ms var(--ease-out) ${delayMs}ms, filter ${durationMs}ms var(--ease-out) ${delayMs}ms`,
        ...style,
      }}
    >
      {children}
    </div>
  );
};
