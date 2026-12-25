import { useState } from 'react';
import {
  ArrowLeft,
  Bookmark,
  CheckCircle2,
  Languages,
  MinusCircle,
  RotateCcw,
  XCircle,
} from 'lucide-react';
import { MockTest, OptionKey, QuizAttempt, QuizLanguage } from '../types';

interface QuizResultsProps {
  mock: MockTest;
  attempt: QuizAttempt;
  language: QuizLanguage;
  bookmarkedIds: string[];
  onToggleLanguage: () => void;
  onToggleBookmark: (questionId: string) => void;
  onRetake: (mock: MockTest) => void;
  onBackHome: () => void;
}

type ReviewFilter = 'all' | 'correct' | 'incorrect' | 'unanswered' | 'marked';

const OPTION_KEYS: OptionKey[] = ['A', 'B', 'C', 'D'];

function formatDuration(sec: number): string {
  const m = Math.floor(sec / 60);
  const s = sec % 60;
  return `${m}m ${String(s).padStart(2, '0')}s`;
}

export function QuizResults({
  mock,
  attempt,
  language,
  bookmarkedIds,
  onToggleLanguage,
  onToggleBookmark,
  onRetake,
  onBackHome,
}: QuizResultsProps) {
  const [filter, setFilter] = useState<ReviewFilter>('all');

  const filteredQuestions = mock.questions.filter((q) => {
    const userAns = attempt.answers[q.id];
    if (filter === 'correct') return userAns === q.correctOption;
    if (filter === 'incorrect') return Boolean(userAns) && userAns !== q.correctOption;
    if (filter === 'unanswered') return !userAns;
    if (filter === 'marked') return attempt.markedIds.includes(q.id);
    return true;
  });

  const filterOptions: { id: ReviewFilter; label: string; count: number }[] = [
    { id: 'all', label: 'All', count: mock.questions.length },
    { id: 'correct', label: 'Correct', count: attempt.correctCount },
    { id: 'incorrect', label: 'Incorrect', count: attempt.incorrectCount },
    { id: 'unanswered', label: 'Skipped', count: attempt.unansweredCount },
    { id: 'marked', label: 'Marked', count: attempt.markedIds.length },
  ];

  return (
    <div className="min-h-screen flex flex-col bg-surface graph-paper-bg-subtle">
      <header className="sticky top-0 z-30 bg-surface-card border-b border-outline">
        <div className="max-w-2xl lg:max-w-5xl mx-auto px-page-margin lg:px-8 py-3 flex items-center justify-between gap-3">
          <div className="flex items-center gap-3 min-w-0">
            <button
              type="button"
              onClick={onBackHome}
              aria-label="Back to Home Hub"
              className="shrink-0 w-9 h-9 rounded-full bg-surface-card border border-outline inline-flex items-center justify-center text-on-surface hover:border-outline-strong"
            >
              <ArrowLeft className="w-[18px] h-[18px]" aria-hidden="true" />
            </button>
            <div className="min-w-0">
              <h1 className="font-label text-label-md text-on-surface truncate">
                Score Report · {mock.shortTitle}
              </h1>
              <p className="font-mono text-mono-sm text-on-surface-variant truncate">
                {mock.examLabel}
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={onToggleLanguage}
            className="shrink-0 inline-flex items-center gap-1 rounded-full bg-surface-card border border-outline px-2.5 py-1 font-mono text-mono-sm text-on-surface hover:border-outline-strong"
          >
            <Languages className="w-3.5 h-3.5" aria-hidden="true" />
            <span>{language === 'en' ? 'EN → हिंदी' : 'हिंदी → EN'}</span>
          </button>
        </div>
      </header>

      <main className="flex-1 w-full max-w-2xl lg:max-w-5xl mx-auto px-page-margin lg:px-8 py-gutter-lg pb-16 flex flex-col gap-gutter-lg">
        {/* Score Summary Card */}
        <section className="rounded-md bg-surface-card border border-outline-strong p-gutter-md lg:p-6 flex flex-col gap-gutter-md">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 border-b border-outline pb-4">
            <div>
              <span className="font-mono text-mono-sm text-secondary uppercase">
                TEST COMPLETED · {mock.markingLabel}
              </span>
              <h2 className="font-display text-display-lg-mobile lg:text-headline-lg text-on-surface mt-1">
                {attempt.score.toFixed(2)}{' '}
                <span className="text-on-surface-variant text-xl font-normal">
                  / {attempt.maxScore.toFixed(2)} marks
                </span>
              </h2>
            </div>

            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => onRetake(mock)}
                className="inline-flex items-center gap-1.5 rounded-full bg-surface-card text-primary border border-outline-strong px-4 py-2 font-label text-label-md hover:bg-primary-container"
              >
                <RotateCcw className="w-4 h-4" aria-hidden="true" />
                Retake
              </button>
              <button
                type="button"
                onClick={onBackHome}
                className="inline-flex items-center gap-1.5 rounded-full bg-primary text-on-primary px-4 py-2 font-label text-label-md hover:opacity-90"
              >
                Home Hub
              </button>
            </div>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-4 gap-gutter-sm">
            <div className="rounded bg-surface border border-outline p-3">
              <p className="font-mono text-mono-sm text-on-surface-variant">ACCURACY</p>
              <p className="font-headline text-headline-md text-on-surface tabular-nums mt-0.5">
                {attempt.accuracy}%
              </p>
            </div>
            <div className="rounded bg-surface border border-outline p-3">
              <p className="font-mono text-mono-sm text-success">CORRECT</p>
              <p className="font-headline text-headline-md text-on-surface tabular-nums mt-0.5">
                {attempt.correctCount}
              </p>
            </div>
            <div className="rounded bg-surface border border-outline p-3">
              <p className="font-mono text-mono-sm text-error">INCORRECT</p>
              <p className="font-headline text-headline-md text-on-surface tabular-nums mt-0.5">
                {attempt.incorrectCount}
              </p>
            </div>
            <div className="rounded bg-surface border border-outline p-3">
              <p className="font-mono text-mono-sm text-on-surface-variant">TIME TAKEN</p>
              <p className="font-headline text-headline-md text-on-surface tabular-nums mt-0.5">
                {formatDuration(attempt.timeTakenSec)}
              </p>
            </div>
          </div>
        </section>

        {/* Detailed Bilingual Answer Review */}
        <section className="flex flex-col gap-gutter-md">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <h2 className="font-headline text-headline-md text-on-surface">
              Answer Key &amp; Explanations
            </h2>

            <div className="flex items-center gap-2 overflow-x-auto no-scrollbar">
              {filterOptions.map((opt) => {
                const isActive = filter === opt.id;
                return (
                  <button
                    key={opt.id}
                    type="button"
                    onClick={() => setFilter(opt.id)}
                    className={`shrink-0 whitespace-nowrap rounded-full px-3 py-1 font-label text-label-sm border transition-colors ${
                      isActive
                        ? 'bg-primary text-on-primary border-primary'
                        : 'bg-surface-card text-on-surface border-outline hover:border-outline-strong'
                    }`}
                  >
                    {opt.label} ({opt.count})
                  </button>
                );
              })}
            </div>
          </div>

          {filteredQuestions.length === 0 ? (
            <div className="rounded-md bg-surface-card border border-outline p-6 text-center">
              <p className="font-body text-body-md text-on-surface-variant">
                No questions in this filter category.
              </p>
            </div>
          ) : (
            <div className="flex flex-col gap-gutter-md">
              {filteredQuestions.map((q) => {
                const qNumber = mock.questions.findIndex((item) => item.id === q.id) + 1;
                const copy = language === 'hi' ? q.hi : q.en;
                const userAns = attempt.answers[q.id];
                const isCorrect = userAns === q.correctOption;
                const isBookmarked = bookmarkedIds.includes(q.id);

                return (
                  <article
                    key={q.id}
                    className="rounded-md bg-surface-card border border-outline p-gutter-md flex flex-col gap-3"
                  >
                    <div className="flex items-start justify-between gap-3">
                      <div className="flex flex-wrap items-center gap-2">
                        <span className="font-mono text-mono-sm text-on-surface tabular-nums">
                          Q {String(qNumber).padStart(2, '0')}
                        </span>
                        <span className="font-mono text-mono-sm text-secondary uppercase">
                          {q.subjectTag}
                        </span>
                        {userAns ? (
                          isCorrect ? (
                            <span className="inline-flex items-center gap-1 font-label text-label-sm text-success">
                              <CheckCircle2 className="w-3.5 h-3.5" aria-hidden="true" />
                              +{mock.positiveMarks.toFixed(1)}
                            </span>
                          ) : (
                            <span className="inline-flex items-center gap-1 font-label text-label-sm text-error">
                              <XCircle className="w-3.5 h-3.5" aria-hidden="true" />
                              -{mock.negativeMarks}
                            </span>
                          )
                        ) : (
                          <span className="inline-flex items-center gap-1 font-label text-label-sm text-on-surface-variant">
                            <MinusCircle className="w-3.5 h-3.5" aria-hidden="true" />
                            Skipped
                          </span>
                        )}
                      </div>

                      <button
                        type="button"
                        onClick={() => onToggleBookmark(q.id)}
                        aria-label={isBookmarked ? 'Remove bookmark' : 'Bookmark question'}
                        aria-pressed={isBookmarked}
                        className={`shrink-0 w-8 h-8 rounded-full border border-outline inline-flex items-center justify-center ${
                          isBookmarked ? 'text-primary bg-primary-container' : 'text-on-surface-variant'
                        }`}
                      >
                        <Bookmark
                          className="w-4 h-4"
                          fill={isBookmarked ? 'currentColor' : 'none'}
                          aria-hidden="true"
                        />
                      </button>
                    </div>

                    <p className="font-body text-body-md text-on-surface font-medium">
                      {copy.intro}
                    </p>
                    {copy.statements && (
                      <ol className="pl-5 list-decimal flex flex-col gap-1 font-body text-body-sm text-on-surface">
                        {copy.statements.map((s, idx) => (
                          <li key={idx}>{s}</li>
                        ))}
                      </ol>
                    )}
                    {copy.ask && (
                      <p className="font-title text-body-md font-bold text-on-surface">{copy.ask}</p>
                    )}

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                      {OPTION_KEYS.map((key) => {
                        const chosen = userAns === key;
                        const right = q.correctOption === key;
                        let style = 'bg-surface border-outline text-on-surface';
                        if (right) style = 'bg-primary-container border-outline-strong text-on-primary-container';
                        else if (chosen && !right) style = 'bg-secondary-container border-error text-on-surface';

                        return (
                          <div
                            key={key}
                            className={`rounded border px-3 py-2 flex items-center gap-2 text-body-sm ${style}`}
                          >
                            <span className="font-mono text-mono-sm font-medium shrink-0">{key}.</span>
                            <span>{copy.options[key]}</span>
                          </div>
                        );
                      })}
                    </div>

                    <div className="rounded bg-surface-paper border border-outline p-3">
                      <p className="font-mono text-mono-sm text-on-surface-variant uppercase mb-1">
                        {language === 'hi' ? 'व्याख्या' : 'EXPLANATION'}
                      </p>
                      <p className="font-body text-body-md text-on-surface leading-relaxed">
                        {copy.explanation}
                      </p>
                    </div>
                  </article>
                );
              })}
            </div>
          )}
        </section>
      </main>
    </div>
  );
}
