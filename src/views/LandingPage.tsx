import React, { useState, useEffect } from 'react';
import { useApp } from '../context/AppContext';
import { Icon } from '../components/ui/Icon';
import { Button } from '../components/common/Button';
import { BrandLogo } from '../components/common/BrandLogo';
import { ModelViewerFrame } from '../components/common/ModelViewerFrame';
import { BlurText, FadeContent } from '../components/reactbits';
import { LearningLoopSection } from '../components/marketing/LearningLoopSection';
import { ProductGallerySection } from '../components/marketing/ProductGallerySection';
import '../styles/marketing.css';

interface LearningPathCard {
  id: string;
  title: string;
  category: string;
  level: string;
  unitsAndLessons: string;
  description: string;
  icon: string;
}

const LEARNING_PATHS: LearningPathCard[] = [
  {
    id: 'python',
    title: 'Python',
    category: 'Languages & Data',
    level: 'Beginner → Advanced',
    unitsAndLessons: '50 Units · 289 Lessons',
    description:
      'Start from variables and control flow, then progress through OOP, FastAPI, SQLAlchemy, data analysis, and algorithmic problem solving.',
    icon: 'terminal'
  },
  {
    id: 'javascript-web',
    title: 'JavaScript & Web Development',
    category: 'Full-Stack Web',
    level: 'Beginner → Advanced',
    unitsAndLessons: '24 Units · 120 Lessons · 36 Projects',
    description:
      'One integrated web engineering path covering ES6+, HTML5, CSS Grid & Flexbox, DOM APIs, React, Next.js, Node.js, and PostgreSQL.',
    icon: 'globe'
  },
  {
    id: 'typescript',
    title: 'TypeScript',
    category: 'Type-Safe Engineering',
    level: 'Intermediate → Advanced',
    unitsAndLessons: '16 Units · 80 Lessons · 24 Projects',
    description:
      'Master static typing, generics, conditional and mapped types, discriminated unions, strict React patterns, and production tooling.',
    icon: 'code'
  },
  {
    id: 'java',
    title: 'Java & DSA',
    category: 'Backend & Interview Prep',
    level: 'Beginner → Advanced',
    unitsAndLessons: '19 Units · 95 Lessons · 26 Projects',
    description:
      'Learn JVM fundamentals, OOP, Collections, Streams, concurrency, dedicated Data Structures & Algorithms, and Spring Boot.',
    icon: 'cpu'
  },
  {
    id: 'cpp',
    title: 'C++ & Systems',
    category: 'Systems & Algorithms',
    level: 'Beginner → Advanced',
    unitsAndLessons: '24 Units · 120 Lessons · 26 Projects',
    description:
      'Build deep mastery of pointers, RAII, smart pointers, STL containers, templates, move semantics, concurrency, and systems design.',
    icon: 'layers'
  }
];

const PHILOSOPHY_PRINCIPLES = [
  {
    title: 'Learn concepts properly',
    body: 'Understand execution order, memory, and types before memorizing API surface area.'
  },
  {
    title: 'Practice instead of memorizing',
    body: 'Every concept is immediately followed by output prediction, completion, and writing code.'
  },
  {
    title: 'Make mistakes early',
    body: 'Safe interactive exercises surface misconceptions before they turn into fragile habits.'
  },
  {
    title: 'Understand why something failed',
    body: 'Diagnostic feedback explains the mental model behind an error instead of hiding the answer.'
  },
  {
    title: 'Build confidence through repetition',
    body: 'Targeted drills in the Fix-It Lab reinforce weak areas until patterns feel natural.'
  },
  {
    title: 'Transfer skills to real projects',
    body: 'Move seamlessly from guided micro-lessons into multi-file challenges and real applications.'
  }
];

export const LandingPage: React.FC = () => {
  const { navigateTo, switchCourse } = useApp();
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setIsScrolled(window.scrollY > 24);
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const scrollToSection = (id: string) => {
    setMobileMenuOpen(false);
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  const handleExplorePath = (courseId: string) => {
    switchCourse(courseId);
    navigateTo('/app/learn');
  };

  return (
    <div className="mkt-page">
      {/* SECTION A — NAVIGATION */}
      <header className={`mkt-header ${isScrolled ? 'scrolled' : ''}`}>
        <div
          className="mkt-container"
          style={{ height: '100%', display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: '16px' }}
        >
          <BrandLogo
            size="md"
            showSubtitle={false}
            textColor="#F1EEE7"
            onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
          />

          <nav className="mkt-nav-links" aria-label="Primary">
            <button type="button" className="mkt-nav-link" onClick={() => scrollToSection('product')}>Product</button>
            <button type="button" className="mkt-nav-link" onClick={() => scrollToSection('paths')}>Learning paths</button>
            <button type="button" className="mkt-nav-link" onClick={() => scrollToSection('progress')}>Features</button>
            <button type="button" className="mkt-nav-link" onClick={() => scrollToSection('philosophy')}>About</button>
          </nav>

          <div className="mkt-header-actions" style={{ display: 'flex', alignItems: 'center', gap: '14px' }}>
            <button type="button" className="mkt-nav-link" onClick={() => navigateTo('/app/dashboard')}>
              Dashboard
            </button>
            <Button variant="primary" size="sm" onClick={() => navigateTo('/app/learn')}>
              Open Workspace
            </Button>
          </div>

          <button
            type="button"
            className="mkt-mobile-toggle"
            aria-label={mobileMenuOpen ? 'Close menu' : 'Open menu'}
            aria-expanded={mobileMenuOpen}
            onClick={() => setMobileMenuOpen((prev) => !prev)}
          >
            <Icon name={mobileMenuOpen ? 'x' : 'menu-2'} size={20} />
          </button>
        </div>
      </header>

      {mobileMenuOpen && (
        <div className="mkt-mobile-drawer" role="dialog" aria-label="Mobile Navigation">
          <button type="button" className="mkt-nav-link" style={{ textAlign: 'left', padding: '10px 4px' }} onClick={() => scrollToSection('product')}>Product</button>
          <button type="button" className="mkt-nav-link" style={{ textAlign: 'left', padding: '10px 4px' }} onClick={() => scrollToSection('paths')}>Learning paths</button>
          <button type="button" className="mkt-nav-link" style={{ textAlign: 'left', padding: '10px 4px' }} onClick={() => scrollToSection('progress')}>Features</button>
          <button type="button" className="mkt-nav-link" style={{ textAlign: 'left', padding: '10px 4px' }} onClick={() => scrollToSection('philosophy')}>About</button>
          <div style={{ height: '1px', backgroundColor: '#22283A', margin: '6px 0' }} />
          <div style={{ display: 'flex', gap: '10px' }}>
            <Button variant="secondary" size="sm" fullWidth onClick={() => navigateTo('/app/dashboard')}>
              Dashboard
            </Button>
            <Button variant="primary" size="sm" fullWidth onClick={() => navigateTo('/app/learn')}>
              Open Workspace
            </Button>
          </div>
        </div>
      )}

      <main>
        {/* SECTION B — ASYMMETRIC EDITORIAL HERO */}
        <section className="mkt-hero">
          <div className="mkt-hero-aurora" aria-hidden="true" />
          <div className="mkt-container" style={{ position: 'relative', zIndex: 1 }}>
            <div className="mkt-hero-split">
              <div style={{ textAlign: 'left' }}>
                <h1 className="mkt-hero-title" style={{ margin: '0 0 20px', fontSize: 'clamp(2.35rem, 4.2vw, 3.6rem)' }}>
                  <BlurText as="span" text="Learn programming by tracing, fixing, and writing real code." delayMs={25} />
                </h1>

                <p className="mkt-hero-sub" style={{ margin: '0 0 32px', maxWidth: '540px' }}>
                  VYNTAX pairs structured multi-language tracks with an in-browser Monaco editor, test assertions, and diagnostic feedback so concepts stick before you move on.
                </p>

                <div className="mkt-cta-row" style={{ display: 'flex', alignItems: 'center', gap: '14px', flexWrap: 'wrap' }}>
                  <Button
                    variant="primary"
                    size="lg"
                    onClick={() => navigateTo('/app/learn')}
                    icon={<Icon name="player-play" size={18} fill="#10131C" />}
                    iconPosition="left"
                  >
                    Start Python Track
                  </Button>
                  <Button
                    variant="secondary"
                    size="lg"
                    onClick={() => scrollToSection('paths')}
                  >
                    Browse 5 Tracks
                  </Button>
                </div>

                <div style={{ marginTop: '28px', paddingTop: '20px', borderTop: '1px solid #1E2538', display: 'flex', gap: '24px', flexWrap: 'wrap', fontSize: '0.84rem', color: '#9BA3B8' }}>
                  <span>Python · JS/Web · TypeScript · Java · C++</span>
                  <span>Pyodide &amp; V8 in-browser execution</span>
                </div>
              </div>

              <div className="mkt-showcase-frame" style={{ transform: 'none' }}>
                <div className="mkt-window-bar">
                  <span style={{ fontFamily: 'var(--font-mono)', fontSize: '0.72rem', color: '#9BA3B8' }}>
                    Lesson 1.1 — Explain → Predict → Fill → Fix → Write
                  </span>
                  <span style={{ fontFamily: 'var(--font-mono)', fontSize: '0.7rem', color: '#8EA8FF' }}>
                    UNIT 1
                  </span>
                </div>
                <img
                  src="/screenshots/lesson-interface.png"
                  alt="VYNTAX Lesson Interface displaying concept explanation, mental model guidance, and five-step progression"
                  className="mkt-shot-img"
                />
              </div>
            </div>
          </div>
        </section>

        {/* SECTION C — RULED COMPARISON */}
        <section id="product" className="mkt-section" style={{ borderTop: '1px solid #1C2233' }}>
          <div className="mkt-container">
            <FadeContent>
              <div style={{ maxWidth: '680px', marginBottom: '40px' }}>
                <h2 className="mkt-h2">Active verification instead of passive video playback.</h2>
                <p className="mkt-lead">
                  Most learners stall when a tutorial ends and an empty editor opens. VYNTAX structures every topic around active recall and runtime verification.
                </p>
              </div>
            </FadeContent>

            <div style={{ borderTop: '1px solid #22283A', borderBottom: '1px solid #22283A' }}>
              {[
                {
                  aspect: 'Concept introduction',
                  passive: 'Long video lectures without checking whether the runtime model is understood.',
                  vyntax: 'Concise written explanations paired with a mental model rule and immediate output prediction.'
                },
                {
                  aspect: 'Syntax recall',
                  passive: 'Copying boilerplate line by line while watching someone else type.',
                  vyntax: 'Scaffolded fill-in-the-blank, code ordering, and debugging exercises before blank-editor tasks.'
                },
                {
                  aspect: 'Error diagnosis',
                  passive: 'Generic stack traces with no explanation of the underlying misconception.',
                  vyntax: 'Misconception-specific feedback and targeted follow-up drills in the Fix-It Lab.'
                },
                {
                  aspect: 'Code execution',
                  passive: 'Switching between browser tabs, local setups, and disconnected quizzes.',
                  vyntax: 'Integrated Monaco editor with Pyodide, V8, and TypeScript compilation plus unit test assertions.'
                }
              ].map((row, idx) => (
                <div
                  key={row.aspect}
                  style={{
                    display: 'grid',
                    gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))',
                    gap: '24px',
                    padding: '22px 0',
                    borderTop: idx === 0 ? 'none' : '1px solid #1C2233'
                  }}
                >
                  <div style={{ fontFamily: 'var(--font-display)', fontWeight: 600, color: '#F1EEE7', fontSize: '1rem' }}>
                    {row.aspect}
                  </div>
                  <div style={{ fontSize: '0.9rem', color: '#6E778F', lineHeight: 1.55 }}>
                    {row.passive}
                  </div>
                  <div style={{ fontSize: '0.9rem', color: '#CBD5E1', lineHeight: 1.55 }}>
                    {row.vyntax}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* SECTION D — THE LEARNING LOOP */}
        <LearningLoopSection />

        {/* SECTION E — THE INTERACTIVE PLAYGROUND */}
        <section id="playground" className="mkt-section" style={{ borderTop: '1px solid #1C2233' }}>
          <div className="mkt-container">
            <FadeContent>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', flexWrap: 'wrap', gap: '24px', marginBottom: '40px' }}>
                <div style={{ maxWidth: '640px' }}>
                  <h2 className="mkt-h2">Monaco editor with in-browser execution and run history.</h2>
                  <p className="mkt-lead">
                    Switch between Python, JavaScript, TypeScript, Web HTML/CSS/JS, Java, and C++, inspect terminal output, and track recent runs without leaving the browser.
                  </p>
                </div>
                <Button variant="primary" size="md" onClick={() => navigateTo('/app/practice')} icon={<Icon name="terminal" size={16} />} iconPosition="left">
                  Open Coding Playground
                </Button>
              </div>
            </FadeContent>

            <div
              style={{
                backgroundColor: '#151926',
                border: '1px solid #22283A',
                borderRadius: '16px',
                overflow: 'hidden',
                boxShadow: '0 24px 60px rgba(0, 0, 0, 0.5)'
              }}
            >
              <img
                src="/screenshots/coding-playground.png"
                alt="VYNTAX Monaco code editor, Run button, and output terminal"
                loading="lazy"
                decoding="async"
                className="mkt-shot-img"
              />
              <div
                className="mkt-grid-3"
                style={{ padding: '22px 24px', borderTop: '1px solid #22283A', backgroundColor: '#121621' }}
              >
                <div>
                  <div style={{ fontFamily: 'var(--font-mono)', fontSize: '0.72rem', fontWeight: 700, color: '#8EA8FF', marginBottom: '4px' }}>
                    MONACO EDITOR
                  </div>
                  <div style={{ fontSize: '0.88rem', color: '#9BA3B8', lineHeight: 1.5 }}>
                    Syntax highlighting, theme switching, and <code style={{ fontFamily: 'var(--font-mono)', color: '#F1EEE7' }}>Ctrl+Enter</code> execution.
                  </div>
                </div>
                <div>
                  <div style={{ fontFamily: 'var(--font-mono)', fontSize: '0.72rem', fontWeight: 700, color: '#34D399', marginBottom: '4px' }}>
                    OUTPUT TERMINAL & HISTORY
                  </div>
                  <div style={{ fontSize: '0.88rem', color: '#9BA3B8', lineHeight: 1.5 }}>
                    Resizable console showing stdout, runtime errors, and recent execution history.
                  </div>
                </div>
                <div>
                  <div style={{ fontFamily: 'var(--font-mono)', fontSize: '0.72rem', fontWeight: 700, color: '#F1EEE7', marginBottom: '4px' }}>
                    CHALLENGES & PROJECTS
                  </div>
                  <div style={{ fontSize: '0.88rem', color: '#9BA3B8', lineHeight: 1.5 }}>
                    Switch seamlessly between freeform sandbox, drills, and guided builds.
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* SECTION F — CURRICULUM INDEX */}
        <section id="paths" className="mkt-section" style={{ borderTop: '1px solid #1C2233' }}>
          <div className="mkt-container">
            <FadeContent>
              <div style={{ maxWidth: '660px', marginBottom: '40px' }}>
                <h2 className="mkt-h2">Five structured tracks from fundamentals to systems.</h2>
                <p className="mkt-lead">
                  Each track pairs step-by-step concept lessons with exercises, debugging drills, and guided projects.
                </p>
              </div>
            </FadeContent>

            <div style={{ borderTop: '1px solid #22283A', borderBottom: '1px solid #22283A' }}>
              {LEARNING_PATHS.map((path, idx) => (
                <div
                  key={path.id}
                  style={{
                    display: 'grid',
                    gridTemplateColumns: 'minmax(200px, 1.2fr) minmax(180px, 0.9fr) minmax(260px, 2fr) auto',
                    gap: '20px',
                    alignItems: 'center',
                    padding: '22px 0',
                    borderTop: idx === 0 ? 'none' : '1px solid #1C2233'
                  }}
                  className="mkt-curriculum-row"
                >
                  <div>
                    <div style={{ fontFamily: 'var(--font-display)', fontSize: '1.15rem', fontWeight: 700, color: '#F1EEE7' }}>
                      {path.title}
                    </div>
                    <div style={{ fontSize: '0.82rem', color: '#8EA8FF', marginTop: '2px' }}>
                      {path.category}
                    </div>
                  </div>

                  <div style={{ fontFamily: 'var(--font-mono)', fontSize: '0.78rem', color: '#9BA3B8' }}>
                    <div>{path.unitsAndLessons}</div>
                    <div style={{ color: '#6E778F', marginTop: '2px' }}>{path.level}</div>
                  </div>

                  <p style={{ fontSize: '0.9rem', lineHeight: 1.55, color: '#9BA3B8', margin: 0 }}>
                    {path.description}
                  </p>

                  <div>
                    <Button variant="secondary" size="sm" onClick={() => handleExplorePath(path.id)}>
                      Open Track
                    </Button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* SECTION G — MEASURABLE PROGRESS */}
        <section id="progress" className="mkt-section" style={{ borderTop: '1px solid #1C2233' }}>
          <div className="mkt-container">
            <div className="mkt-grid-2" style={{ alignItems: 'center', gap: '48px' }}>
              <div
                style={{
                  backgroundColor: '#151926',
                  border: '1px solid #22283A',
                  borderRadius: '12px',
                  overflow: 'hidden'
                }}
              >
                <img
                  src="/screenshots/dashboard.png"
                  alt="VYNTAX Dashboard showing daily XP goal, 30-day practice activity, and recommended next lesson"
                  loading="lazy"
                  decoding="async"
                  className="mkt-shot-img"
                />
              </div>

              <div>
                <h2 className="mkt-h2">Track what you completed and what needs review.</h2>
                <p className="mkt-lead" style={{ marginBottom: '28px' }}>
                  Your dashboard surfaces your next lesson, daily XP target, 30-day practice history, and unresolved mistakes in one place.
                </p>

                <div style={{ borderTop: '1px solid #22283A' }}>
                  {[
                    { title: 'Structured prerequisites', desc: 'Units unlock sequentially so every new concept builds on verified fundamentals.' },
                    { title: 'Daily XP & 30-day activity', desc: 'Track daily lesson targets and multi-week consistency without fabricated metrics.' },
                    { title: 'Fix-It Lab mistake bank', desc: 'Failed exercises are logged by misconception type for targeted 4-step repair drills.' },
                    { title: 'Persistent workspace state', desc: 'Lesson completion, playground code, and editor preferences persist across sessions.' }
                  ].map((item) => (
                    <div key={item.title} style={{ padding: '16px 0', borderBottom: '1px solid #1C2233' }}>
                      <h3 style={{ fontFamily: 'var(--font-display)', fontSize: '1rem', fontWeight: 600, color: '#F1EEE7', margin: '0 0 4px' }}>
                        {item.title}
                      </h3>
                      <p style={{ fontSize: '0.88rem', lineHeight: 1.55, color: '#9BA3B8', margin: 0 }}>
                        {item.desc}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* SECTION H — PRODUCT GALLERY */}
        <ProductGallerySection />

        {/* SECTION I — EDITORIAL PRINCIPLES */}
        <section id="philosophy" className="mkt-section" style={{ borderTop: '1px solid #1C2233' }}>
          <div className="mkt-container">
            <FadeContent>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', flexWrap: 'wrap', gap: '24px', marginBottom: '40px' }}>
                <div style={{ maxWidth: '640px' }}>
                  <h2 className="mkt-h2">Built around how programming fluency actually forms.</h2>
                  <p className="mkt-lead">
                    Fluency comes from predicting execution, diagnosing real errors, and writing code without crutches.
                  </p>
                </div>

                <div
                  className="desktop-only"
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: '12px',
                    padding: '6px 12px',
                    borderRadius: '10px',
                    backgroundColor: '#151926',
                    border: '1px solid #22283A'
                  }}
                >
                  <div style={{ width: '44px', height: '44px' }}>
                    <ModelViewerFrame
                      url="/models/vyntax-companion.glb"
                      width={44}
                      height={44}
                      alt="VYNTAX Companion"
                      environment="studio"
                      autoRotateSpeed={0.4}
                      showBadge={false}
                    />
                  </div>
                  <span style={{ fontSize: '0.78rem', color: '#9BA3B8' }}>
                    VYNTAX Learning System
                  </span>
                </div>
              </div>
            </FadeContent>

            <div className="mkt-grid-2" style={{ gap: '0 48px', borderTop: '1px solid #22283A' }}>
              {PHILOSOPHY_PRINCIPLES.map((p) => (
                <div
                  key={p.title}
                  style={{
                    padding: '22px 0',
                    borderBottom: '1px solid #1C2233'
                  }}
                >
                  <h3 style={{ fontFamily: 'var(--font-display)', fontSize: '1.05rem', fontWeight: 600, color: '#F1EEE7', margin: '0 0 6px' }}>
                    {p.title}
                  </h3>
                  <p style={{ fontSize: '0.9rem', lineHeight: 1.6, color: '#9BA3B8', margin: 0 }}>
                    {p.body}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* SECTION J — FINAL CALL TO ACTION */}
        <section
          className="mkt-section"
          style={{
            borderTop: '1px solid #1C2233',
            backgroundColor: '#121621'
          }}
        >
          <div className="mkt-container" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '24px' }}>
            <div style={{ maxWidth: '580px' }}>
              <h2 className="mkt-h2" style={{ margin: '0 0 10px' }}>
                Open a track and write your first program.
              </h2>
              <p className="mkt-lead">
                Start with Python Lesson 1.1 or jump straight into the multi-language Coding Playground.
              </p>
            </div>

            <div className="mkt-cta-row" style={{ display: 'flex', alignItems: 'center', gap: '12px', flexWrap: 'wrap' }}>
              <Button variant="primary" size="lg" onClick={() => navigateTo('/app/learn')}>
                Start Python Track
              </Button>
              <Button variant="secondary" size="lg" onClick={() => navigateTo('/app/practice')}>
                Open Coding Playground
              </Button>
            </div>
          </div>
        </section>
      </main>

      {/* SECTION K — FOOTER */}
      <footer style={{ borderTop: '1px solid #22283A', backgroundColor: '#0D1018', padding: '56px 0 40px' }}>
        <div className="mkt-container">
          <div className="mkt-footer-grid" style={{ marginBottom: '40px' }}>
            <div>
              <BrandLogo size="md" showSubtitle={false} textColor="#F1EEE7" onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })} />
              <p style={{ fontSize: '0.9rem', color: '#9BA3B8', lineHeight: 1.6, marginTop: '14px', maxWidth: '280px' }}>
                Learn to code. Practice with purpose. Become a developer.
              </p>
            </div>

            <div>
              <div style={{ fontFamily: 'var(--font-mono)', fontSize: '0.72rem', fontWeight: 700, color: '#F1EEE7', marginBottom: '14px', letterSpacing: '0.06em' }}>
                PRODUCT
              </div>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '10px', alignItems: 'flex-start' }}>
                <button type="button" className="mkt-nav-link" style={{ padding: 0 }} onClick={() => navigateTo('/app/dashboard')}>Dashboard</button>
                <button type="button" className="mkt-nav-link" style={{ padding: 0 }} onClick={() => navigateTo('/app/learn')}>Learning Path</button>
                <button type="button" className="mkt-nav-link" style={{ padding: 0 }} onClick={() => navigateTo('/app/practice')}>Coding Playground</button>
                <button type="button" className="mkt-nav-link" style={{ padding: 0 }} onClick={() => navigateTo('/app/review')}>Fix-It Lab</button>
              </div>
            </div>

            <div>
              <div style={{ fontFamily: 'var(--font-mono)', fontSize: '0.72rem', fontWeight: 700, color: '#F1EEE7', marginBottom: '14px', letterSpacing: '0.06em' }}>
                LEARNING PATHS
              </div>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '10px', alignItems: 'flex-start' }}>
                {LEARNING_PATHS.map((p) => (
                  <button
                    key={p.id}
                    type="button"
                    className="mkt-nav-link"
                    style={{ padding: 0 }}
                    onClick={() => handleExplorePath(p.id)}
                  >
                    {p.title}
                  </button>
                ))}
              </div>
            </div>

            <div>
              <div style={{ fontFamily: 'var(--font-mono)', fontSize: '0.72rem', fontWeight: 700, color: '#F1EEE7', marginBottom: '14px', letterSpacing: '0.06em' }}>
                ABOUT & LEGAL
              </div>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '10px', alignItems: 'flex-start' }}>
                <button type="button" className="mkt-nav-link" style={{ padding: 0 }} onClick={() => scrollToSection('philosophy')}>Philosophy</button>
                <button type="button" className="mkt-nav-link" style={{ padding: 0 }} onClick={() => navigateTo('/changelog')}>Changelog</button>
                <button type="button" className="mkt-nav-link" style={{ padding: 0 }} onClick={() => navigateTo('/privacy')}>Privacy Policy</button>
                <button type="button" className="mkt-nav-link" style={{ padding: 0 }} onClick={() => navigateTo('/terms')}>Terms of Service</button>
              </div>
            </div>
          </div>

          <div
            style={{
              paddingTop: '24px',
              borderTop: '1px solid #1C2233',
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'center',
              flexWrap: 'wrap',
              gap: '12px',
              fontSize: '0.82rem',
              color: '#6E778F'
            }}
          >
            <span>© {new Date().getFullYear()} VYNTAX. All rights reserved.</span>
            <span style={{ fontFamily: 'var(--font-mono)', fontSize: '0.74rem' }}>
              LEARN TO CODE. PRACTICE WITH PURPOSE. BECOME A DEVELOPER.
            </span>
          </div>
        </div>
      </footer>
    </div>
  );
};
