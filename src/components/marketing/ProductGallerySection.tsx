import React, { useState, useEffect } from 'react';
import { FadeContent } from '../reactbits';
import { Icon } from '../ui/Icon';

interface GalleryItem {
  id: string;
  label: string;
  title: string;
  caption: string;
  src: string;
  alt: string;
  span: number;
}

const GALLERY_ITEMS: GalleryItem[] = [
  {
    id: 'dashboard',
    label: '01 / DASHBOARD',
    title: 'Operator Dashboard & Daily Momentum',
    caption: 'Continue active lessons, track daily XP targets, and inspect 30-day practice consistency.',
    src: '/screenshots/dashboard.png',
    alt: 'VYNTAX Dashboard showing active lesson card, daily XP ring, and 30-day streak calendar',
    span: 7
  },
  {
    id: 'course-explorer',
    label: '02 / COURSE EXPLORER',
    title: 'Multi-Track Curriculum Catalog',
    caption: 'Filter tracks by Languages, Web Development, and DSA with real unit and lesson counts.',
    src: '/screenshots/course-explorer.png',
    alt: 'VYNTAX Course Explorer displaying Python, JavaScript and Web Development, and TypeScript tracks',
    span: 5
  },
  {
    id: 'course-overview',
    label: '03 / LEARNING PATH',
    title: 'Stage-by-Stage Progression Spine',
    caption: 'Structured units and prerequisite nodes keep every concept anchored to what came before.',
    src: '/screenshots/course-overview.png',
    alt: 'VYNTAX Learning Path showing Unit 1 Python Foundations and skill nodes',
    span: 5
  },
  {
    id: 'lesson-interface',
    label: '04 / LESSON INTERFACE',
    title: 'Focused Lesson & Mental Model Cards',
    caption: 'Clear Explain → Predict → Fill → Fix → Write progression without visual clutter.',
    src: '/screenshots/lesson-interface.png',
    alt: 'VYNTAX Lesson Interface displaying concept explanation, mental model card, and loop progress',
    span: 7
  },
  {
    id: 'coding-playground',
    label: '05 / CODING PLAYGROUND',
    title: 'Monaco Editor & Execution Console',
    caption: 'Write, run, and inspect output inside a clean IDE workspace.',
    src: '/screenshots/coding-playground.png',
    alt: 'VYNTAX Coding Playground with Monaco code editor and terminal output panel',
    span: 6
  },
  {
    id: 'exercise-feedback',
    label: '06 / DIAGNOSTIC FEEDBACK',
    title: 'Misconception-Aware Exercise Feedback',
    caption: 'Immediate validation explains why an answer failed and surfaces progressive hints.',
    src: '/screenshots/exercise-feedback.png',
    alt: 'VYNTAX Exercise Feedback highlighting misconception explanation and mental model guidance',
    span: 6
  }
];

export const ProductGallerySection: React.FC = () => {
  const [activeShot, setActiveShot] = useState<GalleryItem | null>(null);

  useEffect(() => {
    if (!activeShot) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setActiveShot(null);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [activeShot]);

  return (
    <section id="gallery" className="mkt-section" style={{ borderTop: '1px solid #1C2233' }}>
      <div className="mkt-container">
        <FadeContent>
          <div style={{ maxWidth: '680px', marginBottom: '48px' }}>
            <span className="mkt-eyebrow">PRODUCT GALLERY</span>
            <h2 className="mkt-h2">Every screen built for focused engineering.</h2>
            <p className="mkt-lead">
              Explore the actual VYNTAX workspace before you sign up — from discovering a course and starting a lesson to debugging errors, running code, and tracking daily progress.
            </p>
          </div>
        </FadeContent>

        <div className="mkt-gallery-bento">
          {GALLERY_ITEMS.map((item) => (
            <figure
              key={item.id}
              onClick={() => setActiveShot(item)}
              role="button"
              tabIndex={0}
              onKeyDown={(e) => {
                if (e.key === 'Enter' || e.key === ' ') {
                  e.preventDefault();
                  setActiveShot(item);
                }
              }}
              style={{
                gridColumn: `span ${item.span}`,
                margin: 0,
                backgroundColor: '#151926',
                border: '1px solid #22283A',
                borderRadius: '16px',
                overflow: 'hidden',
                display: 'flex',
                flexDirection: 'column',
                justifyContent: 'space-between',
                cursor: 'zoom-in',
                transition: 'border-color 150ms ease, transform 150ms ease'
              }}
            >
              <figcaption style={{ padding: '20px 22px 16px' }}>
                <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: '8px', marginBottom: '6px' }}>
                  <div style={{ fontFamily: 'var(--font-mono)', fontSize: '0.68rem', fontWeight: 700, letterSpacing: '0.08em', color: '#8EA8FF' }}>
                    {item.label}
                  </div>
                  <span style={{ fontFamily: 'var(--font-mono)', fontSize: '0.66rem', color: '#6E778F' }}>
                    Inspect ↗
                  </span>
                </div>
                <h3 style={{ fontFamily: 'var(--font-display)', fontSize: '1.125rem', fontWeight: 600, color: '#F1EEE7', margin: '0 0 6px' }}>
                  {item.title}
                </h3>
                <p style={{ fontSize: '0.88rem', lineHeight: 1.55, color: '#9BA3B8', margin: 0 }}>
                  {item.caption}
                </p>
              </figcaption>

              <div style={{ borderTop: '1px solid #22283A', backgroundColor: '#0D1018', overflow: 'hidden' }}>
                <img
                  src={item.src}
                  alt={item.alt}
                  loading="lazy"
                  decoding="async"
                  className="mkt-shot-img"
                />
              </div>
            </figure>
          ))}
        </div>
      </div>

      {/* Full-Resolution Screenshot Lightbox */}
      {activeShot && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={activeShot.title}
          onClick={() => setActiveShot(null)}
          style={{
            position: 'fixed',
            inset: 0,
            zIndex: 9999,
            backgroundColor: 'rgba(10, 12, 18, 0.88)',
            backdropFilter: 'blur(8px)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            padding: '24px'
          }}
        >
          <div
            onClick={(e) => e.stopPropagation()}
            style={{
              maxWidth: '1180px',
              width: '100%',
              backgroundColor: '#151926',
              border: '1px solid #2D354C',
              borderRadius: '16px',
              overflow: 'hidden',
              boxShadow: '0 24px 70px rgba(0,0,0,0.65)'
            }}
          >
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '14px 20px', borderBottom: '1px solid #22283A' }}>
              <div>
                <div style={{ fontFamily: 'var(--font-mono)', fontSize: '0.68rem', color: '#8EA8FF', fontWeight: 700 }}>{activeShot.label}</div>
                <div style={{ fontFamily: 'var(--font-display)', fontSize: '1.05rem', color: '#F1EEE7', fontWeight: 600 }}>{activeShot.title}</div>
              </div>
              <button
                type="button"
                onClick={() => setActiveShot(null)}
                aria-label="Close preview"
                style={{
                  backgroundColor: '#1E2538',
                  border: '1px solid #2D354C',
                  color: '#F1EEE7',
                  borderRadius: '8px',
                  padding: '6px 10px',
                  cursor: 'pointer',
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: '6px',
                  fontSize: '0.8rem'
                }}
              >
                <Icon name="x" size={15} />
                <span>Close</span>
              </button>
            </div>
            <img
              src={activeShot.src}
              alt={activeShot.alt}
              style={{ width: '100%', height: 'auto', display: 'block', maxHeight: '78vh', objectFit: 'contain', backgroundColor: '#0D1018' }}
            />
          </div>
        </div>
      )}
    </section>
  );
};
