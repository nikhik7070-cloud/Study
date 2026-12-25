import { useMemo } from 'react';
import { Bookmark, ChevronRight, Flame, Languages, Trash2 } from 'lucide-react';
import { EXAM_TRACKS } from '../data/mockTests';
import { ExamTrack, MockTest, QuizAttempt, QuizLanguage, QuizQuestion } from '../types';

interface ProfileViewProps {
  streakDays: number;
  targetTrack: ExamTrack;
  defaultLanguage: QuizLanguage;
  attempts: QuizAttempt[];
  bookmarkedIds: string[];
  mockTests: MockTest[];
  onChangeTargetTrack: (track: ExamTrack) => void;
  onChangeLanguage: (lang: QuizLanguage) => void;
  onRemoveBookmark: (questionId: string) => void;
  onReviewAttempt: (attempt: QuizAttempt) => void;
  onClearHistory: () => void;
}

const WEEK_DAYS = ['M', 'T', 'W', 'T', 'F', 'S', 'S'];

function formatDate(iso: string): string {
  try {
    return new Intl.DateTimeFormat('en-IN', {
      day: 'numeric',
      month: 'short',
      hour: '2-digit',
      minute: '2-digit',
    }).format(new Date(iso));
  } catch {
    return 'Recent';
  }
}

export function ProfileView({
  streakDays,
  targetTrack,
  defaultLanguage,
  attempts,
  bookmarkedIds,
  mockTests,
  onChangeTargetTrack,
  onChangeLanguage,
  onRemoveBookmark,
  onReviewAttempt,
  onClearHistory,
}: ProfileViewProps) {
  const allQuestionsMap = useMemo(() => {
    const map = new Map<string, { question: QuizQuestion; mockTitle: string }>();
    for (const m of mockTests) {
      for (const q of m.questions) {
        map.set(q.id, { question: q, mockTitle: m.shortTitle });
      }
    }
    return map;
  }, [mockTests]);

  const totalAnswered = attempts.reduce((sum, a) => sum + a.answeredCount, 0);
  const avgAccuracy =
    attempts.length > 0
      ? Math.round(attempts.reduce((sum, a) => sum + a.accuracy, 0) / attempts.length)
      : 0;

  const bookmarkedItems = bookmarkedIds
    .map((id) => allQuestionsMap.get(id))
    .filter((entry): entry is { question: QuizQuestion; mockTitle: string } => Boolean(entry));

  return (
    <main className="flex-1 flex flex-col pb-24 lg:pb-12">
      <div className="border-b border-outline">
        <section className="max-w-2xl lg:max-w-6xl mx-auto px-page-margin lg:px-8 py-gutter-lg flex flex-col gap-gutter-md">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <div>
              <span className="font-mono text-mono-sm text-on-surface-variant uppercase">
                STUDY DESK PROFILE
              </span>
              <h1 className="font-display text-display-lg-mobile lg:text-headline-lg text-on-surface mt-1">
                Your Preparation Summary
              </h1>
            </div>

            <div className="inline-flex items-center gap-2 rounded-full bg-secondary-container text-on-secondary-container px-4 py-2 font-label text-label-md">
              <Flame className="w-4 h-4 fill-current" aria-hidden="true" />
              <span className="tabular-nums">{streakDays} day streak</span>
            </div>
          </div>

          <div className="grid grid-cols-3 gap-3 max-w-2xl">
            <div className="rounded-md bg-surface-card border border-outline p-3.5">
              <p className="font-mono text-mono-sm text-on-surface-variant">TESTS</p>
              <p className="font-headline text-headline-md lg:text-2xl text-on-surface tabular-nums mt-1">
                {attempts.length}
              </p>
            </div>
            <div className="rounded-md bg-surface-card border border-outline p-3.5">
              <p className="font-mono text-mono-sm text-on-surface-variant">SOLVED</p>
              <p className="font-headline text-headline-md lg:text-2xl text-on-surface tabular-nums mt-1">
                {totalAnswered}
              </p>
            </div>
            <div className="rounded-md bg-surface-card border border-outline p-3.5">
              <p className="font-mono text-mono-sm text-on-surface-variant">ACCURACY</p>
              <p className="font-headline text-headline-md lg:text-2xl text-on-surface tabular-nums mt-1">
                {attempts.length > 0 ? `${avgAccuracy}%` : '—'}
              </p>
            </div>
          </div>

          {/* 7-day cadence bar */}
          <div className="rounded-md bg-surface-card border border-outline p-4 max-w-2xl flex items-center justify-between gap-2">
            {WEEK_DAYS.map((day, idx) => (
              <div key={idx} className="flex flex-col items-center gap-1.5 flex-1">
                <div
                  className={`w-8 h-8 rounded-full flex items-center justify-center font-mono text-mono-sm ${
                    idx <= 5
                      ? 'bg-primary text-on-primary'
                      : 'bg-surface border border-outline text-on-surface-variant'
                  }`}
                >
                  {day}
                </div>
              </div>
            ))}
          </div>
        </section>
      </div>

      <div className="bg-surface-paper flex-1">
        <div className="max-w-2xl lg:max-w-6xl mx-auto px-page-margin lg:px-8 py-gutter-lg grid grid-cols-1 lg:grid-cols-12 gap-gutter-lg">
          {/* Preferences + History */}
          <div className="lg:col-span-7 flex flex-col gap-gutter-lg">
            {/* Study Preferences */}
            <section className="rounded-md bg-surface-card border border-outline p-gutter-md flex flex-col gap-4">
              <h2 className="font-headline text-headline-md text-on-surface">
                Study Preferences
              </h2>

              <div className="flex flex-col gap-2">
                <span className="font-mono text-mono-sm text-on-surface-variant uppercase">
                  PRIMARY EXAM TRACK
                </span>
                <div className="flex flex-wrap gap-2">
                  {EXAM_TRACKS.map((track) => {
                    const active = targetTrack === track.id;
                    return (
                      <button
                        key={track.id}
                        type="button"
                        onClick={() => onChangeTargetTrack(track.id)}
                        className={`rounded-full px-3.5 py-1.5 font-label text-label-sm border transition-colors ${
                          active
                            ? 'bg-primary text-on-primary border-primary'
                            : 'bg-surface border-outline text-on-surface hover:border-outline-strong'
                        }`}
                      >
                        {track.label}
                      </button>
                    );
                  })}
                </div>
              </div>

              <div className="flex flex-col gap-2">
                <span className="font-mono text-mono-sm text-on-surface-variant uppercase">
                  DEFAULT QUIZ LANGUAGE
                </span>
                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={() => onChangeLanguage('en')}
                    className={`inline-flex items-center gap-1.5 rounded-full px-4 py-1.5 font-label text-label-sm border ${
                      defaultLanguage === 'en'
                        ? 'bg-primary text-on-primary border-primary'
                        : 'bg-surface border-outline text-on-surface hover:border-outline-strong'
                    }`}
                  >
                    <Languages className="w-3.5 h-3.5" aria-hidden="true" />
                    English
                  </button>
                  <button
                    type="button"
                    onClick={() => onChangeLanguage('hi')}
                    className={`inline-flex items-center gap-1.5 rounded-full px-4 py-1.5 font-label text-label-sm border ${
                      defaultLanguage === 'hi'
                        ? 'bg-primary text-on-primary border-primary'
                        : 'bg-surface border-outline text-on-surface hover:border-outline-strong'
                    }`}
                  >
                    <Languages className="w-3.5 h-3.5" aria-hidden="true" />
                    हिंदी (Hindi)
                  </button>
                </div>
              </div>
            </section>

            {/* Recent Attempts */}
            <section className="flex flex-col gap-3">
              <div className="flex items-center justify-between gap-2">
                <h2 className="font-headline text-headline-md text-on-surface">
                  Recent Test Attempts
                </h2>
                {attempts.length > 0 && (
                  <button
                    type="button"
                    onClick={onClearHistory}
                    className="font-label text-label-sm text-on-surface-variant hover:text-error"
                  >
                    Clear history
                  </button>
                )}
              </div>

              {attempts.length === 0 ? (
                <div className="rounded-md bg-surface-card border border-outline p-6 text-center">
                  <p className="font-body text-body-md text-on-surface-variant">
                    Complete a mock test to track your score, accuracy, and solutions here.
                  </p>
                </div>
              ) : (
                <div className="flex flex-col gap-2">
                  {attempts.map((att) => (
                    <button
                      key={att.id}
                      type="button"
                      onClick={() => onReviewAttempt(att)}
                      className="w-full text-left rounded bg-surface-card border border-outline p-gutter-md flex items-center justify-between gap-3 hover:border-outline-strong"
                    >
                      <div className="min-w-0">
                        <p className="font-title text-title-md text-on-surface truncate">
                          {att.mockTitle}
                        </p>
                        <p className="font-mono text-mono-sm text-on-surface-variant tabular-nums mt-0.5">
                          {att.score.toFixed(1)}/{att.maxScore} marks · {att.accuracy}% ·{' '}
                          {formatDate(att.completedAt)}
                        </p>
                      </div>
                      <ChevronRight
                        className="w-4 h-4 text-on-surface-variant shrink-0"
                        aria-hidden="true"
                      />
                    </button>
                  ))}
                </div>
              )}
            </section>
          </div>

          {/* Bookmarked Questions */}
          <section className="lg:col-span-5 flex flex-col gap-3">
            <div className="flex items-center justify-between">
              <h2 className="font-headline text-headline-md text-on-surface">
                Bookmarked Questions
              </h2>
              <span className="font-mono text-mono-sm text-on-surface-variant tabular-nums">
                {bookmarkedItems.length} SAVED
              </span>
            </div>

            {bookmarkedItems.length === 0 ? (
              <div className="rounded-md bg-surface-card border border-outline p-6 text-center">
                <p className="font-body text-body-md text-on-surface-variant">
                  Tap the bookmark icon during any mock test to save tricky questions here.
                </p>
              </div>
            ) : (
              <div className="flex flex-col gap-3">
                {bookmarkedItems.map(({ question, mockTitle }) => {
                  const copy = defaultLanguage === 'hi' ? question.hi : question.en;
                  return (
                    <article
                      key={question.id}
                      className="rounded-md bg-surface-card border border-outline p-4 flex flex-col gap-2"
                    >
                      <div className="flex items-start justify-between gap-2">
                        <span className="inline-flex items-center gap-1 font-mono text-mono-sm text-secondary uppercase">
                          <Bookmark className="w-3.5 h-3.5 fill-current" aria-hidden="true" />
                          {question.subjectTag}
                        </span>
                        <button
                          type="button"
                          onClick={() => onRemoveBookmark(question.id)}
                          aria-label="Remove bookmark"
                          className="text-on-surface-variant hover:text-error p-1 rounded"
                        >
                          <Trash2 className="w-4 h-4" aria-hidden="true" />
                        </button>
                      </div>
                      <p className="font-body text-body-md text-on-surface leading-snug">
                        {copy.intro}
                      </p>
                      <p className="font-body text-body-sm text-on-surface-variant">
                        <span className="font-bold text-primary">
                          Ans {question.correctOption}:
                        </span>{' '}
                        {copy.options[question.correctOption]}
                      </p>
                      <span className="font-mono text-mono-sm text-on-surface-variant">
                        {mockTitle}
                      </span>
                    </article>
                  );
                })}
              </div>
            )}
          </section>
        </div>
      </div>
    </main>
  );
}
