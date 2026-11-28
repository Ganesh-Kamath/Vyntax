import React, { useEffect, useRef, useState } from 'react';

interface AnimatedContentProps {
  children: React.ReactNode;
  distance?: number;
  direction?: 'vertical' | 'horizontal';
  delayMs?: number;
  className?: string;
  style?: React.CSSProperties;
}

/**
 * ReactBits-inspired AnimatedContent: scroll-triggered directional entrance
 * using IntersectionObserver, honoring prefers-reduced-motion.
 */
export const AnimatedContent: React.FC<AnimatedContentProps> = ({
  children,
  distance = 18,
  direction = 'vertical',
  delayMs = 0,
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

    if (reduced || typeof IntersectionObserver === 'undefined') {
      setVisible(true);
      return;
    }

    const el = ref.current;
    if (!el) return;

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0]?.isIntersecting) {
          setVisible(true);
          observer.disconnect();
        }
      },
      { threshold: 0.08 }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  const hiddenTransform =
    direction === 'horizontal' ? `translateX(${distance}px)` : `translateY(${distance}px)`;

  return (
    <div
      ref={ref}
      className={className}
      style={{
        opacity: visible ? 1 : 0,
        transform: visible ? 'translate(0, 0)' : hiddenTransform,
        transition: `opacity 380ms var(--ease-out) ${delayMs}ms, transform 380ms var(--ease-out) ${delayMs}ms`,
        ...style,
      }}
    >
      {children}
    </div>
  );
};
