import React, { useEffect, useState } from 'react';

interface CountUpProps {
  to: number;
  from?: number;
  durationMs?: number;
  suffix?: string;
  className?: string;
  style?: React.CSSProperties;
}

/**
 * ReactBits-inspired CountUp: smooth numeric counter for real learner metrics.
 */
export const CountUp: React.FC<CountUpProps> = ({
  to,
  from = 0,
  durationMs = 550,
  suffix = '',
  className = '',
  style,
}) => {
  const [val, setVal] = useState(from);

  useEffect(() => {
    const reduced =
      typeof window !== 'undefined' &&
      (window.matchMedia('(prefers-reduced-motion: reduce)').matches ||
        document.documentElement.getAttribute('data-reduced-motion') === 'true');
    if (reduced || durationMs <= 0) {
      setVal(to);
      return;
    }

    let raf = 0;
    const start = performance.now();
    const tick = (now: number) => {
      const t = Math.min(1, (now - start) / durationMs);
      const eased = 1 - Math.pow(1 - t, 3);
      setVal(Math.round(from + (to - from) * eased));
      if (t < 1) raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [to, from, durationMs]);

  return (
    <span className={className} style={style}>
      {val.toLocaleString()}
      {suffix}
    </span>
  );
};
