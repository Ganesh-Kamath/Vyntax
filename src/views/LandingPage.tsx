import React, { useState, useEffect } from 'react';
import { useApp } from '../context/AppContext';
import { Icon } from '../components/ui/Icon';
import { Button } from '../components/common/Button';
import { BrandLogo } from '../components/common/BrandLogo';
import { ModelViewerFrame } from '../components/common/ModelViewerFrame';
import { BlurText, FadeContent, ShinyText, SpotlightCard } from '../components/reactbits';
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
            onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
          />

          <nav className="mkt-nav-links" aria-label="Primary">
            <button type="button" className="mkt-nav-link" onClick={() => scrollToSection('product')}>Product</button>
            <button type="button" className="mkt-nav-link" onClick={() => scrollToSection('paths')}>Learning paths</button>
            <button type="button" className="mkt-nav-link" onClick={() => scrollToSection('progress')}>Features</button>
            <button type="button" className="mkt-nav-link" onClick={() => scrollToSection('philosophy')}>About</button>
          </nav>

          <div className="mkt-header-actions" style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
            <Button variant="ghost" size="sm" onClick={() => navigateTo('/app/dashboard')}>
              Sign in
            </Button>
            <Button variant="primary" size="sm" onClick={() => navigateTo('/app/learn')}>
              Get started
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
              Sign in
            </Button>
            <Button variant="primary" size="sm" fullWidth onClick={() => navigateTo('/app/learn')}>
              Get started
            </Button>
          </div>
        </div>
      )}

      <main>
        {/* SECTION B — HERO */}
        <section className="mkt-hero">
          <div className="mkt-hero-aurora" aria-hidden="true" />
          <div className="mkt-container" style={{ position: 'relative', zIndex: 1, textAlign: 'center' }}>
            <div style={{ marginBottom: '20px' }}>
              <span
                style={{
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: '8px',
                  padding: '6px 14px',
                  borderRadius: '999px',
                  backgroundColor: 'rgba(142, 168, 255, 0.08)',
                  border: '1px solid rgba(142, 168, 255, 0.25)',
                  fontFamily: 'var(--font-mono)',
                  fontSize: '0.72rem',
                  fontWeight: 600,
                  letterSpacing: '0.06em',
                  color: '#8EA8FF'
                }}
              >
                <span style={{ width: '6px', height: '6px', borderRadius: '50%', backgroundColor: '#8EA8FF' }} />
                <ShinyText text="INTERACTIVE PROGRAMMING WORKSPACE" />
              </span>
            </div>

            <h1 className="mkt-hero-title">
              <BlurText as="span" text="Learn to code." delayMs={35} />
              <br />
              <span style={{ color: '#8EA8FF' }}>Build what matters.</span>
            </h1>

            <p className="mkt-hero-sub">
              A better way to learn programming. Master the fundamentals, practice with purpose, and turn what you learn into real skills.
            </p>

            <div className="mkt-cta-row" style={{ display: 'inline-flex', alignItems: 'center', justifyContent: 'center', gap: '14px', flexWrap: 'wrap' }}>
              <Button
                variant="primary"
                size="lg"
                onClick={() => navigateTo('/app/learn')}
                icon={<Icon name="player-play" size={18} fill="#10131C" />}
                iconPosition="left"
              >
                Start Learning
              </Button>
              <Button
                variant="secondary"
                size="lg"
                onClick={() => scrollToSection('gallery')}
              >
                Explore the Platform
              </Button>
            </div>

            {/* Dominant Product Showcase */}
            <div className="mkt-showcase-stage">
              <div className="mkt-showcase-frame">
                <div className="mkt-window-bar">
                  <div style={{ display: 'flex', alignItems: 'center', gap: '7px' }}>
                    <span style={{ width: '10px', height: '10px', borderRadius: '50%', backgroundColor: '#2E364F' }} />
                    <span style={{ width: '10px', height: '10px', borderRadius: '50%', backgroundColor: '#2E364F' }} />
                    <span style={{ width: '10px', height: '10px', borderRadius: '50%', backgroundColor: '#8EA8FF' }} />
                  </div>
                  <span style={{ fontFamily: 'var(--font-mono)', fontSize: '0.72rem', color: '#6E778F' }}>
                    vyntax // workspace — monaco + runtime
                  </span>
                  <span style={{ fontFamily: 'var(--font-mono)', fontSize: '0.7rem', color: '#34D399' }}>
                    READY
                  </span>
                </div>
                <img
                  src="/screenshots/coding-playground.png"
                  alt="VYNTAX Coding Playground with Monaco code editor, syntax highlighting, and terminal output"
                  className="mkt-shot-img"
                />
              </div>

              {/* Layered UI Detail Panels (Desktop) */}
              <div className="mkt-float-badge" style={{ bottom: '28px', left: '-16px', textAlign: 'left', maxWidth: '280px' }}>
                <div style={{ fontFamily: 'var(--font-mono)', fontSize: '0.68rem', color: '#8EA8FF', fontWeight: 700, marginBottom: '4px' }}>
                  LEARNING LOOP // ACTIVE
                </div>
                <div style={{ fontSize: '0.85rem', fontWeight: 600, color: '#F1EEE7' }}>
                  Explain → Predict → Fill → Fix → Write
                </div>
              </div>

              <div className="mkt-float-badge" style={{ top: '64px', right: '-16px', textAlign: 'left', maxWidth: '260px' }}>
                <div style={{ fontFamily: 'var(--font-mono)', fontSize: '0.68rem', color: '#34D399', fontWeight: 700, marginBottom: '4px' }}>
                  5 COMPLETE TRACKS
                </div>
                <div style={{ fontSize: '0.84rem', color: '#9BA3B8' }}>
                  Python, JavaScript & Web, TypeScript, Java, and C++
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* SECTION C — PRODUCT INTRODUCTION */}
        <section id="product" className="mkt-section" style={{ borderTop: '1px solid #1C2233' }}>
          <div className="mkt-container">
            <FadeContent>
              <div style={{ maxWidth: '680px', marginBottom: '48px' }}>
                <span className="mkt-eyebrow">WHY VYNTAX</span>
                <h2 className="mkt-h2">Not another place to watch tutorials.</h2>
                <p className="mkt-lead">
                  VYNTAX is built around active learning. Understand concepts, solve problems, debug mistakes and write code yourself.
                </p>
              </div>
            </FadeContent>

            <div className="mkt-grid-2">
              <div
                style={{
                  backgroundColor: '#121621',
                  border: '1px solid #1E2538',
                  borderRadius: '16px',
                  padding: '28px'
                }}
              >
                <div style={{ fontFamily: 'var(--font-mono)', fontSize: '0.72rem', fontWeight: 700, color: '#6E778F', letterSpacing: '0.08em', marginBottom: '12px' }}>
                  PASSIVE TUTORIALS
                </div>
                <h3 style={{ fontFamily: 'var(--font-display)', fontSize: '1.25rem', fontWeight: 600, color: '#9BA3B8', margin: '0 0 18px' }}>
                  Watching without retention
                </h3>
                <ul style={{ margin: 0, paddingLeft: '18px', display: 'flex', flexDirection: 'column', gap: '12px', color: '#6E778F', lineHeight: 1.55 }}>
                  <li>Hours of video playback with little hands-on verification.</li>
                  <li>Copy-pasting boilerplate without understanding execution order.</li>
                  <li>Blank-editor freeze as soon as the video stops.</li>
                  <li>No feedback loop when a subtle bug breaks your logic.</li>
                </ul>
              </div>

              <div
                style={{
                  backgroundColor: '#151926',
                  border: '1px solid rgba(142, 168, 255, 0.35)',
                  borderRadius: '16px',
                  padding: '28px',
                  boxShadow: '0 0 36px rgba(142, 168, 255, 0.08)'
                }}
              >
                <div style={{ fontFamily: 'var(--font-mono)', fontSize: '0.72rem', fontWeight: 700, color: '#8EA8FF', letterSpacing: '0.08em', marginBottom: '12px' }}>
                  VYNTAX ACTIVE PRACTICE
                </div>
                <h3 style={{ fontFamily: 'var(--font-display)', fontSize: '1.25rem', fontWeight: 600, color: '#F1EEE7', margin: '0 0 18px' }}>
                  Deliberate engineering muscle memory
                </h3>
                <ul style={{ margin: 0, paddingLeft: '18px', display: 'flex', flexDirection: 'column', gap: '12px', color: '#CBD5E1', lineHeight: 1.55 }}>
                  <li>Mental models first, followed immediately by output prediction.</li>
                  <li>Progressive exercises: complete, debug, and write from scratch.</li>
                  <li>Misconception-aware feedback that explains why code failed.</li>
                  <li>Integrated Monaco editor with real test assertions and projects.</li>
                </ul>
              </div>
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
                  <span className="mkt-eyebrow">CODE ENGINE & PLAYGROUND</span>
                  <h2 className="mkt-h2">Your ideas deserve a place to run.</h2>
                  <p className="mkt-lead">
                    Write code in a real Monaco editor with syntax highlighting, keyboard shortcuts, an integrated output terminal, and immediate diagnostic feedback.
                  </p>
                </div>
                <Button variant="primary" size="md" onClick={() => navigateTo('/app/practice')} icon={<Icon name="terminal" size={16} />} iconPosition="left">
                  Open Live Playground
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

        {/* SECTION F — LEARNING PATHS */}
        <section id="paths" className="mkt-section" style={{ borderTop: '1px solid #1C2233' }}>
          <div className="mkt-container">
            <FadeContent>
              <div style={{ maxWidth: '660px', marginBottom: '48px' }}>
                <span className="mkt-eyebrow">LEARNING PATHS</span>
                <h2 className="mkt-h2">One starting point. Many possibilities.</h2>
                <p className="mkt-lead">
                  Choose a structured curriculum track. Every path combines concept lessons, interactive exercises, and practical software projects.
                </p>
              </div>
            </FadeContent>

            <div className="mkt-grid-3">
              {LEARNING_PATHS.map((path) => (
                <SpotlightCard
                  key={path.id}
                  style={{
                    padding: '24px',
                    display: 'flex',
                    flexDirection: 'column',
                    justifyContent: 'space-between',
                    gap: '18px'
                  }}
                >
                  <div>
                    <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '16px' }}>
                      <div
                        style={{
                          width: '40px',
                          height: '40px',
                          borderRadius: '10px',
                          backgroundColor: 'rgba(142, 168, 255, 0.12)',
                          border: '1px solid rgba(142, 168, 255, 0.28)',
                          display: 'flex',
                          alignItems: 'center',
                          justifyContent: 'center',
                          color: '#8EA8FF'
                        }}
                      >
                        <Icon name={path.icon} size={20} />
                      </div>
                      <span style={{ fontFamily: 'var(--font-mono)', fontSize: '0.7rem', color: '#9BA3B8', backgroundColor: '#1B2030', padding: '4px 8px', borderRadius: '6px' }}>
                        {path.level}
                      </span>
                    </div>

                    <div style={{ fontFamily: 'var(--font-mono)', fontSize: '0.7rem', color: '#8EA8FF', marginBottom: '6px', letterSpacing: '0.04em' }}>
                      {path.category}
                    </div>
                    <h3 style={{ fontFamily: 'var(--font-display)', fontSize: '1.2rem', fontWeight: 700, color: '#F1EEE7', margin: '0 0 8px' }}>
                      {path.title}
                    </h3>
                    <p style={{ fontSize: '0.9rem', lineHeight: 1.6, color: '#9BA3B8', margin: 0 }}>
                      {path.description}
                    </p>
                  </div>

                  <div style={{ paddingTop: '14px', borderTop: '1px solid #22283A', display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: '12px' }}>
                    <span style={{ fontFamily: 'var(--font-mono)', fontSize: '0.72rem', color: '#6E778F' }}>
                      {path.unitsAndLessons}
                    </span>
                    <button
                      type="button"
                      onClick={() => handleExplorePath(path.id)}
                      style={{
                        background: 'none',
                        border: 'none',
                        color: '#8EA8FF',
                        fontSize: '0.85rem',
                        fontWeight: 600,
                        cursor: 'pointer',
                        display: 'inline-flex',
                        alignItems: 'center',
                        gap: '4px',
                        padding: 0
                      }}
                    >
                      <span>Explore</span>
                      <Icon name="arrow-right" size={15} />
                    </button>
                  </div>
                </SpotlightCard>
              ))}
            </div>
          </div>
        </section>

        {/* SECTION G — BUILT FOR REAL PROGRESS */}
        <section id="progress" className="mkt-section" style={{ borderTop: '1px solid #1C2233' }}>
          <div className="mkt-container">
            <FadeContent>
              <div style={{ maxWidth: '660px', marginBottom: '48px' }}>
                <span className="mkt-eyebrow">BUILT FOR REAL PROGRESS</span>
                <h2 className="mkt-h2">Progress you can actually measure.</h2>
                <p className="mkt-lead">
                  Your dashboard tracks completed lessons, daily practice targets, active streaks, and recurring misconceptions so you always know what to focus on next.
                </p>
              </div>
            </FadeContent>

            <div className="mkt-grid-2" style={{ alignItems: 'center' }}>
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, minmax(0, 1fr))', gap: '14px' }}>
                {[
                  { title: 'Structured courses', desc: 'Stage-by-stage units with clear prerequisites.' },
                  { title: 'Progressive exercises', desc: 'Scaffolded from prediction to full code authoring.' },
                  { title: 'Lesson completion', desc: 'Persistent progress across every learning track.' },
                  { title: 'Learning progress', desc: 'Daily XP goals and 30-day activity visibility.' },
                  { title: 'Practical challenges', desc: 'Targeted drills sorted by topic and difficulty.' },
                  { title: 'Coding practice', desc: 'Fix-It Lab turns past mistakes into mastery.' }
                ].map((item) => (
                  <div
                    key={item.title}
                    style={{
                      backgroundColor: '#151926',
                      border: '1px solid #22283A',
                      borderRadius: '12px',
                      padding: '18px'
                    }}
                  >
                    <h3 style={{ fontFamily: 'var(--font-display)', fontSize: '0.98rem', fontWeight: 600, color: '#F1EEE7', margin: '0 0 6px' }}>
                      {item.title}
                    </h3>
                    <p style={{ fontSize: '0.84rem', lineHeight: 1.5, color: '#9BA3B8', margin: 0 }}>
                      {item.desc}
                    </p>
                  </div>
                ))}
              </div>

              <div
                style={{
                  backgroundColor: '#151926',
                  border: '1px solid #22283A',
                  borderRadius: '16px',
                  overflow: 'hidden',
                  boxShadow: '0 20px 50px rgba(0, 0, 0, 0.45)'
                }}
              >
                <img
                  src="/screenshots/dashboard.png"
                  alt="VYNTAX Dashboard showing daily goal, streak calendar, and active lesson progress"
                  loading="lazy"
                  decoding="async"
                  className="mkt-shot-img"
                />
              </div>
            </div>
          </div>
        </section>

        {/* SECTION H — PRODUCT GALLERY */}
        <ProductGallerySection />

        {/* SECTION I — BRAND PHILOSOPHY */}
        <section id="philosophy" className="mkt-section" style={{ borderTop: '1px solid #1C2233' }}>
          <div className="mkt-container">
            <FadeContent>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', flexWrap: 'wrap', gap: '24px', marginBottom: '48px' }}>
                <div style={{ maxWidth: '640px' }}>
                  <span className="mkt-eyebrow">PHILOSOPHY</span>
                  <h2 className="mkt-h2">Learning should lead somewhere.</h2>
                  <p className="mkt-lead">
                    Real engineering fluency comes from understanding systems, making mistakes safely, and building things that work.
                  </p>
                </div>

                {/* Subtle selective VYNTAX companion accent */}
                <div
                  className="desktop-only"
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: '12px',
                    padding: '8px 14px',
                    borderRadius: '12px',
                    backgroundColor: '#151926',
                    border: '1px solid #22283A'
                  }}
                >
                  <div style={{ width: '48px', height: '48px' }}>
                    <ModelViewerFrame
                      url="/models/vyntax-companion.glb"
                      width={48}
                      height={48}
                      alt="VYNTAX Companion"
                      environment="studio"
                      autoRotateSpeed={0.5}
                      showBadge={false}
                    />
                  </div>
                  <div style={{ fontFamily: 'var(--font-mono)', fontSize: '0.72rem', color: '#9BA3B8' }}>
                    VYNTAX // CRAFT OVER HYPE
                  </div>
                </div>
              </div>
            </FadeContent>

            <div className="mkt-grid-3">
              {PHILOSOPHY_PRINCIPLES.map((p, idx) => (
                <div
                  key={p.title}
                  style={{
                    backgroundColor: '#121621',
                    border: '1px solid #1E2538',
                    borderRadius: '14px',
                    padding: '24px'
                  }}
                >
                  <div style={{ fontFamily: 'var(--font-mono)', fontSize: '0.72rem', color: '#8EA8FF', fontWeight: 700, marginBottom: '10px' }}>
                    0{idx + 1}
                  </div>
                  <h3 style={{ fontFamily: 'var(--font-display)', fontSize: '1.08rem', fontWeight: 600, color: '#F1EEE7', margin: '0 0 8px' }}>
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
            background: 'radial-gradient(ellipse 70% 60% at 50% 100%, rgba(142, 168, 255, 0.12), transparent 70%)'
          }}
        >
          <div className="mkt-container" style={{ textAlign: 'center' }}>
            <FadeContent>
              <span className="mkt-eyebrow">START NOW</span>
              <h2 className="mkt-h2" style={{ maxWidth: '640px', margin: '0 auto 16px' }}>
                Your next line of code starts here.
              </h2>
              <p className="mkt-lead" style={{ margin: '0 auto 36px' }}>
                Start learning. Keep building. Become a developer.
              </p>

              <div className="mkt-cta-row" style={{ display: 'inline-flex', alignItems: 'center', justifyContent: 'center', gap: '14px', flexWrap: 'wrap' }}>
                <Button variant="primary" size="lg" onClick={() => navigateTo('/app/learn')}>
                  Get Started with VYNTAX
                </Button>
                <Button variant="secondary" size="lg" onClick={() => navigateTo('/app/dashboard')}>
                  Explore Courses
                </Button>
              </div>
            </FadeContent>
          </div>
        </section>
      </main>

      {/* SECTION K — FOOTER */}
      <footer style={{ borderTop: '1px solid #22283A', backgroundColor: '#0D1018', padding: '56px 0 40px' }}>
        <div className="mkt-container">
          <div className="mkt-footer-grid" style={{ marginBottom: '40px' }}>
            <div>
              <BrandLogo size="md" showSubtitle={false} onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })} />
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
              MIDNIGHT INK // ELECTRIC PERIWINKLE // PORCELAIN
            </span>
          </div>
        </div>
      </footer>
    </div>
  );
};
