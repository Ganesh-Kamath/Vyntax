import React, { useState } from 'react';
import { Icon } from '../ui/Icon';
import { FadeContent } from '../reactbits';

interface LoopStep {
  id: string;
  number: string;
  title: string;
  subtitle: string;
  description: string;
  badge: string;
  codeTitle: string;
  codeLines: string[];
  interactionLabel: string;
  interactionDetail: string;
}

const LOOP_STEPS: LoopStep[] = [
  {
    id: 'understand',
    number: '01',
    title: 'Understand',
    subtitle: 'Clear mental models before syntax',
    description:
      'Every lesson opens with a concise explanation and a mental model card so you know how the runtime actually executes your code.',
    badge: 'CONCEPT & MENTAL MODEL',
    codeTitle: 'Mental Model — Execution Order',
    codeLines: [
      'total = 100',
      'discount = 15',
      'final_price = total - discount',
      'print(final_price)  # 85'
    ],
    interactionLabel: 'Runtime Rule',
    interactionDetail: 'Statements execute strictly top-to-bottom; variables hold the latest bound value.'
  },
  {
    id: 'predict',
    number: '02',
    title: 'Predict',
    subtitle: 'Trace output before running',
    description:
      'Stop guessing. Predict what a snippet prints or returns before the engine runs it, building accurate mental simulation.',
    badge: 'OUTPUT PREDICTION',
    codeTitle: 'predict_output.py',
    codeLines: [
      'nums = [2, 4, 6]',
      'nums.append(nums[0] + nums[-1])',
      'print(nums[-1])'
    ],
    interactionLabel: 'Expected Output',
    interactionDetail: '8  —  nums[0] (2) + nums[-1] (6) is appended to the tail.'
  },
  {
    id: 'complete',
    number: '03',
    title: 'Complete',
    subtitle: 'Recall syntax in context',
    description:
      'Fill in missing expressions, reorder logic blocks, and match constructs to reinforce syntax without blank-page overwhelm.',
    badge: 'FILL IN THE BLANK',
    codeTitle: 'complete_slice.ts',
    codeLines: [
      'function firstThree<T>(items: T[]): T[] {',
      '  return items.___(0, 3);',
      '}'
    ],
    interactionLabel: 'Completion Check',
    interactionDetail: 'slice  —  returns a shallow copy of the first three elements.'
  },
  {
    id: 'debug',
    number: '04',
    title: 'Debug',
    subtitle: 'Diagnose and repair broken code',
    description:
      'Inspect failing logic, identify off-by-one or type errors, and fix real bugs with progressive hints and misconception feedback.',
    badge: 'DEBUG & REPAIR',
    codeTitle: 'fix_bounds.py',
    codeLines: [
      'def last_item(items: list[str]) -> str:',
      '    # Bug: index len(items) raises IndexError',
      '    return items[len(items) - 1]'
    ],
    interactionLabel: 'Misconception Repaired',
    interactionDetail: 'Zero-based indexing means the final element is at len(items) - 1.'
  },
  {
    id: 'build',
    number: '05',
    title: 'Build',
    subtitle: 'Write from scratch and verify',
    description:
      'Author complete solutions in the Monaco editor and validate them against real test assertions in the browser.',
    badge: 'WRITE & VERIFY',
    codeTitle: 'lru_cache.py',
    codeLines: [
      'def normalize_tags(tags: list[str]) -> list[str]:',
      '    return sorted({t.strip().lower() for t in tags if t.strip()})',
      '',
      'assert normalize_tags([" Python ", "python", "JS"]) == ["js", "python"]'
    ],
    interactionLabel: 'Assertion Suite',
    interactionDetail: 'All unit assertions verified against edge cases.'
  }
];

export const LearningLoopSection: React.FC = () => {
  const [activeIndex, setActiveIndex] = useState<number>(0);
  const activeStep = LOOP_STEPS[activeIndex];

  return (
    <section className="mkt-section" style={{ borderTop: '1px solid #1C2233' }}>
      <div className="mkt-container">
        <FadeContent>
          <div style={{ maxWidth: '680px', marginBottom: '48px' }}>
            <span className="mkt-eyebrow">THE LEARNING LOOP</span>
            <h2 className="mkt-h2">Five deliberate steps from concept to code.</h2>
            <p className="mkt-lead">
              Every VYNTAX lesson follows a structured cognitive progression so you understand why code works before you write it from scratch.
            </p>
          </div>
        </FadeContent>

        <div className="mkt-loop-layout">
          {/* Left: Interactive 5-Step Spine */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }} role="tablist" aria-label="VYNTAX Learning Loop">
            {LOOP_STEPS.map((step, idx) => {
              const isActive = idx === activeIndex;
              return (
                <button
                  key={step.id}
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => setActiveIndex(idx)}
                  style={{
                    textAlign: 'left',
                    padding: '16px 18px',
                    borderRadius: '12px',
                    backgroundColor: isActive ? '#171C2B' : '#121621',
                    border: `1px solid ${isActive ? 'rgba(142, 168, 255, 0.45)' : '#1E2538'}`,
                    cursor: 'pointer',
                    display: 'flex',
                    alignItems: 'center',
                    gap: '14px',
                    transition: 'border-color 150ms ease, background-color 150ms ease'
                  }}
                >
                  <span
                    style={{
                      fontFamily: 'var(--font-mono)',
                      fontSize: '0.75rem',
                      fontWeight: 700,
                      width: '30px',
                      height: '30px',
                      borderRadius: '8px',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      flexShrink: 0,
                      backgroundColor: isActive ? '#8EA8FF' : '#1B2030',
                      color: isActive ? '#10131C' : '#9BA3B8'
                    }}
                  >
                    {step.number}
                  </span>
                  <div style={{ minWidth: 0 }}>
                    <div style={{ fontFamily: 'var(--font-display)', fontSize: '1rem', fontWeight: 600, color: '#F1EEE7' }}>
                      {step.title}
                    </div>
                    <div style={{ fontSize: '0.82rem', color: '#9BA3B8', marginTop: '2px' }}>
                      {step.subtitle}
                    </div>
                  </div>
                </button>
              );
            })}
          </div>

          {/* Right: Live Lesson Step Preview */}
          <div
            role="tabpanel"
            style={{
              backgroundColor: '#151926',
              border: '1px solid #22283A',
              borderRadius: '16px',
              padding: '28px',
              display: 'flex',
              flexDirection: 'column',
              justifyContent: 'space-between',
              gap: '24px'
            }}
          >
            <div>
              <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: '12px', flexWrap: 'wrap', marginBottom: '16px' }}>
                <span
                  style={{
                    fontFamily: 'var(--font-mono)',
                    fontSize: '0.7rem',
                    fontWeight: 700,
                    letterSpacing: '0.08em',
                    color: '#8EA8FF',
                    backgroundColor: 'rgba(142, 168, 255, 0.12)',
                    border: '1px solid rgba(142, 168, 255, 0.3)',
                    padding: '4px 10px',
                    borderRadius: '6px'
                  }}
                >
                  STEP {activeStep.number} // {activeStep.badge}
                </span>
                <span style={{ fontFamily: 'var(--font-mono)', fontSize: '0.75rem', color: '#6E778F' }}>
                  {activeStep.codeTitle}
                </span>
              </div>

              <h3 style={{ fontFamily: 'var(--font-display)', fontSize: '1.45rem', fontWeight: 700, color: '#F1EEE7', margin: '0 0 10px' }}>
                {activeStep.title}: {activeStep.subtitle}
              </h3>
              <p style={{ fontSize: '0.96rem', lineHeight: 1.65, color: '#9BA3B8', margin: '0 0 22px' }}>
                {activeStep.description}
              </p>

              {/* Code Surface */}
              <div
                style={{
                  backgroundColor: '#0D1018',
                  border: '1px solid #22283A',
                  borderRadius: '12px',
                  padding: '18px 20px',
                  fontFamily: 'var(--font-mono)',
                  fontSize: '0.88rem',
                  lineHeight: 1.65,
                  color: '#F1EEE7',
                  overflowX: 'auto'
                }}
              >
                {activeStep.codeLines.map((line, i) => (
                  <div key={i} style={{ display: 'flex', gap: '16px' }}>
                    <span style={{ color: '#4B556D', userSelect: 'none', minWidth: '18px', textAlign: 'right' }}>{i + 1}</span>
                    <span style={{ whiteSpace: 'pre' }}>{line || ' '}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Verification / Feedback Strip */}
            <div
              style={{
                backgroundColor: 'rgba(52, 211, 153, 0.08)',
                border: '1px solid rgba(52, 211, 153, 0.25)',
                borderRadius: '10px',
                padding: '14px 16px',
                display: 'flex',
                alignItems: 'flex-start',
                gap: '12px'
              }}
            >
              <Icon name="check" size={18} style={{ color: '#34D399', flexShrink: 0, marginTop: '2px' }} />
              <div>
                <div style={{ fontFamily: 'var(--font-mono)', fontSize: '0.72rem', fontWeight: 700, color: '#34D399', letterSpacing: '0.06em', textTransform: 'uppercase' }}>
                  {activeStep.interactionLabel}
                </div>
                <div style={{ fontSize: '0.88rem', color: '#E2E8F0', marginTop: '3px', lineHeight: 1.5 }}>
                  {activeStep.interactionDetail}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
