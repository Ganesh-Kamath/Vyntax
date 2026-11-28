import React from 'react';
import { FadeContent } from '../reactbits';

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
  return (
    <section id="gallery" className="mkt-section" style={{ borderTop: '1px solid #1C2233' }}>
      <div className="mkt-container">
        <FadeContent>
          <div style={{ maxWidth: '680px', marginBottom: '48px' }}>
            <span className="mkt-eyebrow">PRODUCT GALLERY</span>
            <h2 className="mkt-h2">Every screen built for focused engineering.</h2>
            <p className="mkt-lead">
              Real captures from the VYNTAX application at 1440px — from your daily dashboard to live Monaco execution and misconception diagnostics.
            </p>
          </div>
        </FadeContent>

        <div className="mkt-gallery-bento">
          {GALLERY_ITEMS.map((item) => (
            <figure
              key={item.id}
              style={{
                gridColumn: `span ${item.span}`,
                margin: 0,
                backgroundColor: '#151926',
                border: '1px solid #22283A',
                borderRadius: '16px',
                overflow: 'hidden',
                display: 'flex',
                flexDirection: 'column',
                justifyContent: 'space-between'
              }}
            >
              <figcaption style={{ padding: '20px 22px 16px' }}>
                <div style={{ fontFamily: 'var(--font-mono)', fontSize: '0.68rem', fontWeight: 700, letterSpacing: '0.08em', color: '#8EA8FF', marginBottom: '6px' }}>
                  {item.label}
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
    </section>
  );
};
