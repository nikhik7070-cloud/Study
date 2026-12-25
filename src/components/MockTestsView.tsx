import { useMemo, useState } from 'react';
import { ArrowRight, CheckCircle2, Play, Search, X } from 'lucide-react';
import { EXAM_TRACKS } from '../data/mockTests';
import { ExamTrack, MockTest, QuizAttempt, QuizSessionState } from '../types';

interface MockTestsViewProps {
  mockTests: MockTest[];
  attempts: QuizAttempt[];
  activeSession: QuizSessionState | null;
  selectedTrack: ExamTrack;
  onSelectTrack: (track: ExamTrack) => void;
  onStartQuiz: (mock: MockTest, useStartIndex?: boolean) => void;
  onResumeSession: () => void;
  onReviewAttempt: (attempt: QuizAttempt) => void;
}

export function MockTestsView({
  mockTests,
  attempts,
  activeSession,
  selectedTrack,
  onSelectTrack,
  onStartQuiz,
  onResumeSession,
  onReviewAttempt,
}: MockTestsViewProps) {
  const [query, setQuery] = useState('');

  const filteredMocks = useMemo(() => {
    const q = query.trim().toLowerCase();
    return mockTests.filter((m) => {
      const matchTrack = selectedTrack === 'all' || m.exam === selectedTrack;
      if (!matchTrack) return false;
      if (!q) return true;
      return (
        m.title.toLowerCase().includes(q) ||
        m.description.toLowerCase().includes(q) ||
        m.examLabel.toLowerCase().includes(q)
      );
    });
  }, [mockTests, selectedTrack, query]);

  const latestAttemptByMock = useMemo(() => {
    const map = new Map<string, QuizAttempt>();
    for (const att of attempts) {
      if (!map.has(att.mockId)) {
        map.set(att.mockId, att);
      }
    }
    return map;
  }, [attempts]);

  return (
    <main className="flex-1 flex flex-col pb-24 lg:pb-12">
      <div className="border-b border-outline">
        <section className="max-w-2xl lg:max-w-6xl mx-auto px-page-margin lg:px-8 pt-gutter-lg pb-gutter-md flex flex-col gap-gutter-md">
          <div>
            <span className="font-mono text-mono-sm text-on-surface-variant uppercase">
              TEST SERIES &amp; PYQS
            </span>
            <h1 className="font-display text-display-lg-mobile lg:text-headline-lg text-on-surface mt-1">
              Live Mock Tests
            </h1>
            <p className="font-body text-body-md text-on-surface-variant mt-1 max-w-xl">
              Full bilingual test papers with real exam timers, negative marking, and detailed Hindi
              &amp; English solutions.
            </p>
          </div>

          <label className="relative flex items-center w-full max-w-lg">
            <Search
              className="w-4 h-4 text-on-surface-variant absolute left-3.5 pointer-events-none"
              aria-hidden="true"
            />
            <input
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Filter mock tests by exam or topic"
              aria-label="Filter mock tests"
              className="w-full rounded-full bg-surface-card border border-outline pl-10 pr-10 py-2.5 font-body text-body-md text-on-surface placeholder:text-on-surface-variant focus:outline-none focus:border-outline-strong focus:ring-1 focus:ring-primary"
            />
            {query && (
              <button
                type="button"
                onClick={() => setQuery('')}
                aria-label="Clear search"
                className="absolute right-2.5 w-7 h-7 inline-flex items-center justify-center rounded-full text-on-surface-variant hover:text-on-surface"
              >
                <X className="w-4 h-4" aria-hidden="true" />
              </button>
            )}
          </label>

          <div
            className="flex items-center gap-gutter-sm overflow-x-auto no-scrollbar py-0.5"
            role="tablist"
            aria-label="Exam track filter"
          >
            {EXAM_TRACKS.map((track) => {
              const isActive = selectedTrack === track.id;
              return (
                <button
                  key={track.id}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => onSelectTrack(track.id)}
                  className={`shrink-0 whitespace-nowrap rounded-full px-gutter-md py-1.5 font-label text-label-md border transition-colors ${
                    isActive
                      ? 'bg-primary text-on-primary border-primary'
                      : 'bg-surface-card text-on-surface border-outline hover:border-outline-strong'
                  }`}
                >
                  {track.label}
                </button>
              );
            })}
          </div>
        </section>
      </div>

      <div className="bg-surface-paper flex-1">
        <section className="max-w-2xl lg:max-w-6xl mx-auto px-page-margin lg:px-8 py-gutter-lg flex flex-col gap-gutter-md">
          <div className="flex items-baseline justify-between">
            <h2 className="font-headline text-headline-md text-on-surface">Available Papers</h2>
            <span className="font-mono text-mono-sm text-on-surface-variant tabular-nums">
              {filteredMocks.length} READY
            </span>
          </div>

          {filteredMocks.length === 0 ? (
            <div className="rounded-md bg-surface-card border border-outline p-6 text-center">
              <p className="font-body text-body-md text-on-surface-variant">
                No mock tests match your current filters.
              </p>
            </div>
          ) : (
            <div className="flex flex-col lg:grid lg:grid-cols-2 gap-4">
              {filteredMocks.map((mock) => {
                const isPaused = activeSession?.mockId === mock.id;
                const latest = latestAttemptByMock.get(mock.id);

                return (
                  <article
                    key={mock.id}
                    className={`rounded-md bg-surface-card p-gutter-md flex flex-col justify-between gap-4 border ${
                      mock.featured ? 'border-outline-strong' : 'border-outline'
                    }`}
                  >
                    <div className="flex flex-col gap-2">
                      <div className="flex items-center justify-between gap-2">
                        <span className="font-mono text-mono-sm text-secondary uppercase">
                          {mock.badgeLabel}
                        </span>
                        <span className="font-mono text-mono-sm text-on-surface-variant">
                          {mock.languageLabel}
                        </span>
                      </div>
                      <h3 className="font-headline text-headline-md text-on-surface">
                        {mock.title}
                      </h3>
                      <p className="font-mono text-mono-sm text-on-surface-variant tabular-nums">
                        {mock.questions.length} Qs · {mock.durationMinutes} mins ·{' '}
                        {mock.markingLabel}
                      </p>
                      <p className="font-body text-body-md text-on-surface-variant">
                        {mock.description}
                      </p>
                    </div>

                    <div className="flex flex-wrap items-center gap-2 pt-1">
                      {isPaused ? (
                        <button
                          type="button"
                          onClick={onResumeSession}
                          className="inline-flex items-center justify-center gap-1.5 rounded-full bg-secondary text-on-secondary px-5 py-2.5 font-label text-label-md hover:opacity-90"
                        >
                          <Play className="w-4 h-4 fill-current" aria-hidden="true" />
                          Resume Test
                        </button>
                      ) : (
                        <button
                          type="button"
                          onClick={() => onStartQuiz(mock, mock.featured)}
                          className="inline-flex items-center justify-center gap-1.5 rounded-full bg-primary text-on-primary px-5 py-2.5 font-label text-label-md hover:opacity-90"
                        >
                          <span>{latest ? 'Retake Test' : 'Start Test'}</span>
                          <ArrowRight className="w-4 h-4" aria-hidden="true" />
                        </button>
                      )}

                      {latest && (
                        <button
                          type="button"
                          onClick={() => onReviewAttempt(latest)}
                          className="inline-flex items-center gap-1.5 rounded-full bg-surface border border-outline px-4 py-2 font-label text-label-sm text-on-surface hover:border-outline-strong"
                        >
                          <CheckCircle2 className="w-3.5 h-3.5 text-success" aria-hidden="true" />
                          <span className="tabular-nums">
                            Last: {latest.score.toFixed(1)}/{latest.maxScore}
                          </span>
                        </button>
                      )}
                    </div>
                  </article>
                );
              })}
            </div>
          )}
        </section>
      </div>
    </main>
  );
}
