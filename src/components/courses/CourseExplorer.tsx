import React, { useState, useMemo } from 'react';
import { useApp } from '../../context/AppContext';
import { courseService } from '../../services/courseService';
import { Icon } from '../ui/Icon';
import { Badge } from '../common/Badge';
import { Button } from '../common/Button';
import { ProgressBar } from '../common/ProgressBar';
import { Input, Select } from '../common/Input';
import { EmptyState } from '../common/EmptyState';
import { SpotlightCard, FadeContent } from '../reactbits';

type ExplorerCategory = 'all' | 'languages' | 'web' | 'dsa';
type ExplorerDifficulty = 'all' | 'Beginner' | 'Intermediate' | 'Advanced';

interface TrackCatalogItem {
  id: string;
  title: string;
  category: 'languages' | 'web' | 'dsa';
  categoryLabel: string;
  difficulty: 'Beginner' | 'Intermediate' | 'Advanced';
  description: string;
  icon: string;
  highlights: string[];
}

const TRACK_CATALOG: TrackCatalogItem[] = [
  {
    id: 'python',
    title: 'Python Career Track',
    category: 'languages',
    categoryLabel: 'Programming Languages',
    difficulty: 'Beginner',
    description: 'From syntax, data structures, and OOP to FastAPI, SQLAlchemy, Data Science, PyTorch, and algorithmic problem solving.',
    icon: 'terminal',
    highlights: ['50 Units', 'Data & AI', 'Backend APIs'],
  },
  {
    id: 'javascript-web',
    title: 'JavaScript & Web Development',
    category: 'web',
    categoryLabel: 'Web Development',
    difficulty: 'Beginner',
    description: 'Integrated full-stack web engineering: ES6+, HTML5, modern CSS Grid/Flexbox, DOM, React, Next.js, Node.js, and PostgreSQL.',
    icon: 'globe',
    highlights: ['20 Stages', 'Web Preview Lab', '36 Projects'],
  },
  {
    id: 'typescript',
    title: 'TypeScript Engineering Track',
    category: 'languages',
    categoryLabel: 'Programming Languages',
    difficulty: 'Intermediate',
    description: 'Strict static typing, generics, conditional/mapped types, discriminated unions, React/Next.js TS, Prisma, and monorepos.',
    icon: 'code',
    highlights: ['tsc --strict', 'Type Manipulation', '24 Projects'],
  },
  {
    id: 'java',
    title: 'Java Engineering Track',
    category: 'dsa',
    categoryLabel: 'DSA & Backend',
    difficulty: 'Beginner',
    description: 'JDK/JVM internals, OOP, Collections, Streams, Virtual Threads, dedicated Java DSA interview prep, Spring Boot, and Kafka.',
    icon: 'coffee',
    highlights: ['Java DSA Prep', 'Spring Boot', '26 Projects'],
  },
  {
    id: 'cpp',
    title: 'C++ Systems & Competitive Programming',
    category: 'dsa',
    categoryLabel: 'Systems & Competitive Prog',
    difficulty: 'Intermediate',
    description: 'Pointers, stack/heap, RAII, smart pointers, templates, STL, Modern C++20/23, concurrency, and a full Competitive Programming track.',
    icon: 'cpu',
    highlights: ['RAII & Memory', 'C++20 / STL', 'CP Track'],
  },
];

export const CourseExplorer: React.FC = () => {
  const { course, userProgress, switchCourse, navigateTo } = useApp();
  const [category, setCategory] = useState<ExplorerCategory>('all');
  const [difficulty, setDifficulty] = useState<ExplorerDifficulty>('all');
  const [query, setQuery] = useState('');

  const enrichedTracks = useMemo(() => {
    return TRACK_CATALOG.map((item) => {
      const lc = courseService.getCourse(item.id);
      const lessonIds = lc.units.flatMap((u) => u.skills.flatMap((s) => s.lessons.map((l) => l.id)));
      const completed = lessonIds.filter((id) => userProgress.completedLessonIds.includes(id)).length;
      const pct = lessonIds.length > 0 ? Math.round((completed / lessonIds.length) * 100) : 0;
      return {
        ...item,
        unitCount: lc.units.length,
        lessonCount: lessonIds.length,
        completedCount: completed,
        progressPct: pct,
      };
    });
  }, [userProgress.completedLessonIds]);

  const filtered = enrichedTracks.filter((t) => {
    const matchesCat = category === 'all' || t.category === category;
    const matchesDiff = difficulty === 'all' || t.difficulty === difficulty;
    const q = query.trim().toLowerCase();
    const matchesQ =
      !q ||
      t.title.toLowerCase().includes(q) ||
      t.description.toLowerCase().includes(q) ||
      t.highlights.some((h) => h.toLowerCase().includes(q));
    return matchesCat && matchesDiff && matchesQ;
  });

  return (
    <section aria-label="Course Explorer" style={{ marginTop: '32px' }}>
      <div
        style={{
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'flex-end',
          flexWrap: 'wrap',
          gap: '16px',
          marginBottom: '20px',
        }}
      >
        <div>
          <span
            style={{
              fontFamily: 'var(--font-mono)',
              fontSize: '11px',
              fontWeight: 700,
              letterSpacing: '0.08em',
              textTransform: 'uppercase',
              color: 'var(--brand-primary)',
            }}
          >
            CURRICULUM CATALOG
          </span>
          <h2
            style={{
              fontFamily: 'var(--font-display)',
              fontSize: '1.35rem',
              fontWeight: 700,
              color: 'var(--text-primary)',
              margin: '4px 0 0',
            }}
          >
            Explore Learning Tracks
          </h2>
        </div>

        <div style={{ display: 'flex', alignItems: 'center', gap: '8px', flexWrap: 'wrap' }}>
          <div style={{ minWidth: '210px', flex: '1 1 210px' }}>
            <Input
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Filter tracks..."
              aria-label="Filter learning tracks"
              leftIcon={<Icon name="search" size={14} />}
              style={{ paddingTop: '7px', paddingBottom: '7px', fontSize: '0.8125rem' }}
            />
          </div>

          <div style={{ minWidth: '140px' }}>
            <Select
              aria-label="Filter by difficulty"
              value={difficulty}
              onChange={(e) => setDifficulty(e.target.value as ExplorerDifficulty)}
              options={[
                { value: 'all', label: 'All Levels' },
                { value: 'Beginner', label: 'Beginner' },
                { value: 'Intermediate', label: 'Intermediate' },
                { value: 'Advanced', label: 'Advanced' },
              ]}
              style={{ paddingTop: '7px', paddingBottom: '7px', fontSize: '0.8125rem' }}
            />
          </div>

          {([
            { id: 'all', label: 'All' },
            { id: 'languages', label: 'Languages' },
            { id: 'web', label: 'Web Dev' },
            { id: 'dsa', label: 'DSA & Systems' },
          ] as const).map((tab) => {
            const active = category === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                onClick={() => setCategory(tab.id)}
                style={{
                  padding: '6px 12px',
                  borderRadius: 'var(--radius-md)',
                  fontSize: '0.78rem',
                  fontWeight: 600,
                  cursor: 'pointer',
                  border: active ? '1px solid var(--brand-border)' : '1px solid var(--border-default)',
                  backgroundColor: active ? 'var(--brand-light)' : 'var(--bg-surface)',
                  color: active ? 'var(--brand-primary)' : 'var(--text-secondary)',
                }}
              >
                {tab.label}
              </button>
            );
          })}
        </div>
      </div>

      {filtered.length === 0 ? (
        <EmptyState
          icon="search"
          title="No matching learning tracks"
          description="Try clearing your search query or switching the category and difficulty filters."
          actionLabel="Reset Filters"
          onAction={() => {
            setCategory('all');
            setDifficulty('all');
            setQuery('');
          }}
        />
      ) : (
      <div
        style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fill, minmax(min(100%, 290px), 1fr))',
          gap: '16px',
        }}
      >
        {filtered.map((t, idx) => {
          const isActive = course.id === t.id;
          return (
            <FadeContent key={t.id} delayMs={idx * 40}>
              <SpotlightCard
                style={{
                  padding: '20px',
                  height: '100%',
                  borderColor: isActive ? 'var(--brand-border)' : 'var(--border-default)',
                }}
              >
                <div style={{ display: 'flex', flexDirection: 'column', gap: '12px', height: '100%' }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', gap: '10px' }}>
                    <div
                      style={{
                        width: '38px',
                        height: '38px',
                        borderRadius: 'var(--radius-lg)',
                        backgroundColor: 'var(--brand-light)',
                        border: '1px solid var(--brand-border)',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        color: 'var(--brand-primary)',
                      }}
                    >
                      <Icon name={t.icon} size={18} />
                    </div>
                    <div style={{ display: 'flex', gap: '6px', flexWrap: 'wrap', justifyContent: 'flex-end' }}>
                      <Badge variant={isActive ? 'brand' : 'neutral'} size="sm">
                        {isActive ? 'Active Track' : t.difficulty}
                      </Badge>
                    </div>
                  </div>

                  <div>
                    <div style={{ fontSize: '11px', fontFamily: 'var(--font-mono)', color: 'var(--text-muted)', marginBottom: '2px' }}>
                      {t.categoryLabel} • {t.unitCount} Units • {t.lessonCount} Lessons
                    </div>
                    <h3
                      style={{
                        fontFamily: 'var(--font-display)',
                        fontSize: '1.05rem',
                        fontWeight: 700,
                        color: 'var(--text-primary)',
                        margin: '0 0 6px',
                      }}
                    >
                      {t.title}
                    </h3>
                    <p style={{ fontSize: '0.825rem', color: 'var(--text-secondary)', lineHeight: 1.5, margin: 0 }}>
                      {t.description}
                    </p>
                  </div>

                  <div style={{ display: 'flex', gap: '6px', flexWrap: 'wrap' }}>
                    {t.highlights.map((h) => (
                      <span
                        key={h}
                        style={{
                          fontSize: '11px',
                          fontFamily: 'var(--font-mono)',
                          color: 'var(--text-secondary)',
                          backgroundColor: 'var(--bg-surface-elevated)',
                          border: '1px solid var(--border-subtle)',
                          padding: '2px 8px',
                          borderRadius: 'var(--radius-sm)',
                        }}
                      >
                        {h}
                      </span>
                    ))}
                  </div>

                  <div style={{ marginTop: 'auto', paddingTop: '8px' }}>
                    <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '11px', fontFamily: 'var(--font-mono)', color: 'var(--text-muted)', marginBottom: '6px' }}>
                      <span>{t.completedCount} / {t.lessonCount} lessons</span>
                      <span style={{ color: 'var(--brand-primary)', fontWeight: 700 }}>{t.progressPct}%</span>
                    </div>
                    <ProgressBar progress={t.progressPct} height={6} />
                    <div style={{ marginTop: '12px' }}>
                      <Button
                        variant={isActive ? 'primary' : 'secondary'}
                        size="sm"
                        style={{ width: '100%' }}
                        onClick={() => {
                          switchCourse(t.id);
                          navigateTo('/app/learn');
                        }}
                      >
                        {isActive ? 'Continue Track' : t.completedCount > 0 ? 'Resume Track' : 'Start Track'}
                      </Button>
                    </div>
                  </div>
                </div>
              </SpotlightCard>
            </FadeContent>
          );
        })}
      </div>
      )}
    </section>
  );
};
