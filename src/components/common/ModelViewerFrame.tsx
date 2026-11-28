import React, { Suspense, useEffect, useState, useMemo } from 'react';
import { ErrorBoundary } from './ErrorBoundary';
import { Skeleton } from './Skeleton';
import { Icon } from '../ui/Icon';

const LazyModelViewer = React.lazy(() => import('./ModelViewer'));

export interface ModelViewerFrameProps {
  url?: string;
  modelUrl?: string;
  width?: number | string;
  height?: number | string;
  alt?: string;
  modelAlt?: string;
  environment?: 'studio' | 'city' | 'night' | 'sunset' | 'dawn' | 'apartment' | 'none';
  environmentIntensity?: number;
  exposure?: number;
  autoRotate?: boolean;
  autoRotateSpeed?: number;
  dragRotate?: boolean;
  zoom?: boolean;
  shadow?: boolean;
  className?: string;
  style?: React.CSSProperties;
  staticFallback?: React.ReactNode;
  showBadge?: boolean;
  badgeLabel?: string;
  technicalBadge?: string;
}

/** Check if WebGL context can be created in current environment */
function checkWebGLSupport(): boolean {
  if (typeof window === 'undefined') return false;
  try {
    const canvas = document.createElement('canvas');
    return !!(
      window.WebGLRenderingContext &&
      (canvas.getContext('webgl') || canvas.getContext('experimental-webgl'))
    );
  } catch {
    return false;
  }
}

export const ModelViewerFrame: React.FC<ModelViewerFrameProps> = ({
  url,
  modelUrl,
  width = '100%',
  height = '320px',
  alt,
  modelAlt,
  environment = 'city',
  environmentIntensity = 0.8,
  exposure = 1.0,
  autoRotate = true,
  autoRotateSpeed = 0.5,
  dragRotate = true,
  zoom = false,
  shadow = true,
  className = '',
  style = {},
  staticFallback,
  showBadge = true,
  badgeLabel,
  technicalBadge
}) => {
  const activeUrl = url || modelUrl || '';
  const activeAlt = alt || modelAlt || '3D Model';
  const activeBadgeLabel = technicalBadge || badgeLabel || 'INTERACTIVE 3D';
  const [webGLSupported, setWebGLSupported] = useState(true);
  const [prefersReducedMotion, setPrefersReducedMotion] = useState(false);
  const [isIntersecting, setIsIntersecting] = useState(false);
  const containerRef = React.useRef<HTMLDivElement>(null);

  useEffect(() => {
    setWebGLSupported(checkWebGLSupport());

    const mediaQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
    setPrefersReducedMotion(mediaQuery.matches);

    const handleMotionChange = (e: MediaQueryListEvent) => {
      setPrefersReducedMotion(e.matches);
    };

    if (mediaQuery.addEventListener) {
      mediaQuery.addEventListener('change', handleMotionChange);
      return () => mediaQuery.removeEventListener('change', handleMotionChange);
    }
  }, []);

  // Viewport intersection observer to defer heavy 3D rendering until near viewport
  useEffect(() => {
    const el = containerRef.current;
    if (!el) return;

    if (typeof IntersectionObserver === 'undefined') {
      setIsIntersecting(true);
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0]?.isIntersecting) {
          setIsIntersecting(true);
          observer.disconnect(); // Keep active once in viewport
        }
      },
      { rootMargin: '100px' }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  const defaultFallback = useMemo(() => (
    <div
      style={{
        width: '100%',
        height: '100%',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        background: 'radial-gradient(circle at center, rgba(142, 168, 255, 0.1) 0%, rgba(16, 19, 28, 0.65) 70%)',
        borderRadius: 'var(--radius-xl)',
        border: '1px solid var(--border-subtle)',
        padding: 'var(--space-4)',
        textAlign: 'center'
      }}
      role="img"
      aria-label={activeAlt}
    >
      <div
        style={{
          width: '56px',
          height: '56px',
          borderRadius: 'var(--radius-lg)',
          background: 'linear-gradient(135deg, rgba(142, 168, 255, 0.16), rgba(108, 123, 255, 0.22))',
          border: '1px solid var(--border-default)',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          color: 'var(--brand-primary)',
          marginBottom: 'var(--space-2)'
        }}
      >
        <Icon name="code" size={28} />
      </div>
      <span
        style={{
          fontFamily: 'var(--font-mono)',
          fontSize: 'var(--text-xs)',
          color: 'var(--text-secondary)',
          letterSpacing: '0.05em'
        }}
      >
        {activeAlt}
      </span>
    </div>
  ), [activeAlt]);

  const skeletonFallback = (
    <div
      style={{
        width: '100%',
        height: '100%',
        position: 'relative',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        background: 'rgba(16, 21, 36, 0.4)',
        borderRadius: 'var(--radius-xl)',
        border: '1px solid var(--border-subtle)'
      }}
    >
      <Skeleton width="60%" height="60%" borderRadius="var(--radius-lg)" />
      <div
        style={{
          position: 'absolute',
          bottom: '12px',
          left: '50%',
          transform: 'translateX(-50%)',
          display: 'flex',
          alignItems: 'center',
          gap: '6px',
          fontFamily: 'var(--font-mono)',
          fontSize: '11px',
          color: 'var(--text-muted)'
        }}
      >
        <div
          style={{
            width: '6px',
            height: '6px',
            borderRadius: '50%',
            backgroundColor: 'var(--brand-primary)',
            animation: 'pulse 1.5s infinite ease-in-out'
          }}
        />
        LOADING 3D TELEMETRY...
      </div>
    </div>
  );

  return (
    <div
      ref={containerRef}
      className={`model-viewer-frame ${className}`.trim()}
      style={{
        width,
        height,
        position: 'relative',
        overflow: 'hidden',
        borderRadius: 'var(--radius-xl)',
        ...style
      }}
      role="img"
      aria-label={activeAlt}
    >
      <ErrorBoundary fallback={staticFallback || defaultFallback}>
        {!webGLSupported ? (
          staticFallback || defaultFallback
        ) : !isIntersecting ? (
          skeletonFallback
        ) : (
          <Suspense fallback={skeletonFallback}>
            <LazyModelViewer
              url={activeUrl}
              width="100%"
              height="100%"
              environment={environment}
              environmentIntensity={environmentIntensity}
              exposure={exposure}
              autoRotate={autoRotate && !prefersReducedMotion}
              autoRotateSpeed={autoRotateSpeed}
              dragRotate={dragRotate}
              zoom={zoom}
              shadow={shadow}
              intro="fade"
              float={prefersReducedMotion ? 0 : 0.08}
              hoverTilt={prefersReducedMotion ? 0 : 0.12}
            />
          </Suspense>
        )}
      </ErrorBoundary>

      {/* Subtle Technical Badge */}
      {showBadge && (
        <div
          style={{
            position: 'absolute',
            bottom: '10px',
            right: '12px',
            pointerEvents: 'none',
            display: 'inline-flex',
            alignItems: 'center',
            gap: '5px',
            padding: '3px 8px',
            borderRadius: 'var(--radius-full)',
            background: 'rgba(16, 19, 28, 0.8)',
            backdropFilter: 'blur(8px)',
            border: '1px solid rgba(142, 168, 255, 0.2)',
            fontFamily: 'var(--font-mono)',
            fontSize: '10px',
            letterSpacing: '0.08em',
            color: 'var(--brand-primary)',
            textTransform: 'uppercase',
            zIndex: 2
          }}
        >
          <span
            style={{
              width: '5px',
              height: '5px',
              borderRadius: '50%',
              backgroundColor: 'var(--brand-primary)',
              boxShadow: '0 0 6px var(--brand-primary)'
            }}
          />
          {activeBadgeLabel}
        </div>
      )}
    </div>
  );
};
export default ModelViewerFrame;
