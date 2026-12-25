import { useEffect, useRef, useState } from 'react';
import {
  ArrowLeft,
  Bookmark,
  ChevronLeft,
  ChevronRight,
  Languages,
  LayoutGrid,
  X,
} from 'lucide-react';
import { MockTest, OptionKey, QuizLanguage, QuizSessionState } from '../types';

interface LiveQuizProps {
  mock: MockTest;
  session: QuizSessionState;
  language: QuizLanguage;
  bookmarkedIds: string[];
  onToggleLanguage: () => void;
  onToggleBookmark: (questionId: string) => void;
  onUpdateSession: (next: QuizSessionState) => void;
  onTickSecond: () => void;
  onSubmitQuiz: (finalSession: QuizSessionState) => void;
  onSaveAndExit: (currentSession: QuizSessionState) => void;
  onDiscardAndExit: () => void;
}

const OPTION_KEYS: OptionKey[] = ['A', 'B', 'C', 'D'];

function formatTimer(totalSeconds: number): string {
  const safe = Math.max(0, totalSeconds);
  const hours = Math.floor(safe / 3600);
  const mins = Math.floor((safe % 3600) / 60);
  const secs = safe % 60;
  return [hours, mins, secs].map((n) => String(n).padStart(2, '0')).join(':');
}

export function LiveQuiz({
  mock,
  session,
  language,
  bookmarkedIds,
  onToggleLanguage,
  onToggleBookmark,
  onUpdateSession,
  onTickSecond,
  onSubmitQuiz,
  onSaveAndExit,
  onDiscardAndExit,
}: LiveQuizProps) {
  const [paletteOpen, setPaletteOpen] = useState(false);
  const [exitSheetOpen, setExitSheetOpen] = useState(false);
  const [submitConfirmOpen, setSubmitConfirmOpen] = useState(false);
  const autoSubmittedRef = useRef(false);

  const totalQuestions = mock.questions.length;
  const currentQuestion = mock.questions[session.currentIndex] ?? mock.questions[0];
  const content = language === 'hi' ? currentQuestion.hi : currentQuestion.en;

  const selectedOption = session.answers[currentQuestion.id] ?? null;
  const isMarked = session.markedIds.includes(currentQuestion.id);
  const isBookmarked = bookmarkedIds.includes(currentQuestion.id);
  const isLastQuestion = session.currentIndex === totalQuestions - 1;

  // Countdown timer ticking every second without drifting on option clicks
  useEffect(() => {
    const id = window.setInterval(onTickSecond, 1000);
    return () => window.clearInterval(id);
  }, [onTickSecond]);

  // Auto-submit once when timer hits zero
  useEffect(() => {
    if (session.secondsRemaining === 0 && !autoSubmittedRef.current) {
      autoSubmittedRef.current = true;
      onSubmitQuiz(session);
    }
  }, [session, onSubmitQuiz]);

  const markVisited = (idx: number, base: QuizSessionState): QuizSessionState => {
    const qId = mock.questions[idx]?.id;
    if (!qId || base.visitedIds.includes(qId)) return base;
    return { ...base, visitedIds: [...base.visitedIds, qId] };
  };

  const handleSelectOption = (key: OptionKey) => {
    onUpdateSession({
      ...session,
      answers: {
        ...session.answers,
        [currentQuestion.id]: key,
      },
      visitedIds: session.visitedIds.includes(currentQuestion.id)
        ? session.visitedIds
        : [...session.visitedIds, currentQuestion.id],
    });
  };

  const handleClearSelection = () => {
    if (!selectedOption) return;
    const nextAnswers = { ...session.answers };
    delete nextAnswers[currentQuestion.id];
    onUpdateSession({
      ...session,
      answers: nextAnswers,
    });
  };

  const handleToggleMarkReview = () => {
    const nextMarked = isMarked
      ? session.markedIds.filter((id) => id !== currentQuestion.id)
      : [...session.markedIds, currentQuestion.id];
    onUpdateSession({
      ...session,
      markedIds: nextMarked,
    });
  };

  const goToIndex = (targetIdx: number) => {
    if (targetIdx < 0 || targetIdx >= totalQuestions) return;
    const next = markVisited(targetIdx, {
      ...session,
      currentIndex: targetIdx,
    });
    onUpdateSession(next);
    setPaletteOpen(false);
  };

  const answeredCount = Object.keys(session.answers).length;
  const markedCount = session.markedIds.length;
  const unvisitedCount = Math.max(
    0,
    totalQuestions - new Set([...session.visitedIds, ...Object.keys(session.answers)]).size
  );
  const progressPercent = ((session.currentIndex + 1) / totalQuestions) * 100;
  const isLowTime = session.secondsRemaining <= 60;

  const renderPaletteGrid = () => (
    <div className="flex flex-col gap-gutter-md">
      <div className="flex flex-wrap items-center gap-x-4 gap-y-2 font-body text-body-sm text-on-surface-variant">
        <span className="inline-flex items-center gap-1.5">
          <span className="w-3 h-3 rounded-sm bg-primary inline-block" aria-hidden="true" />
          Answered ({answeredCount})
        </span>
        <span className="inline-flex items-center gap-1.5">
          <span className="w-3 h-3 rounded-sm bg-secondary inline-block" aria-hidden="true" />
          Marked ({markedCount})
        </span>
        <span className="inline-flex items-center gap-1.5">
          <span
            className="w-3 h-3 rounded-sm bg-surface border border-outline inline-block"
            aria-hidden="true"
          />
          Unvisited ({unvisitedCount})
        </span>
      </div>

      <div className="grid grid-cols-5 gap-gutter-sm">
        {mock.questions.map((q, idx) => {
          const isCurrent = idx === session.currentIndex;
          const qAnswered = Boolean(session.answers[q.id]);
          const qMarked = session.markedIds.includes(q.id);

          let cellClass = 'bg-surface border border-outline text-on-surface hover:border-outline-strong';
          if (isCurrent) {
            cellClass = 'bg-primary-container text-on-primary-container border border-outline-strong';
          } else if (qMarked) {
            cellClass = 'bg-secondary text-on-secondary border border-secondary';
          } else if (qAnswered) {
            cellClass = 'bg-primary text-on-primary border border-primary';
          }

          return (
            <button
              key={q.id}
              type="button"
              onClick={() => goToIndex(idx)}
              aria-label={`Jump to question ${idx + 1}${qMarked ? ', marked for review' : qAnswered ? ', answered' : ''}`}
              aria-current={isCurrent ? 'step' : undefined}
              className={`h-10 rounded font-mono text-mono-sm tabular-nums transition-colors duration-100 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary ${cellClass}`}
            >
              {String(idx + 1).padStart(2, '0')}
            </button>
          );
        })}
      </div>

      <button
        type="button"
        onClick={() => {
          setPaletteOpen(false);
          setSubmitConfirmOpen(true);
        }}
        className="w-full rounded-full bg-primary text-on-primary py-2.5 px-4 font-label text-label-md transition-opacity duration-100 hover:opacity-90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
      >
        Submit Test
      </button>
    </div>
  );

  return (
    <div className="min-h-screen flex flex-col bg-surface graph-paper-bg-subtle">
      {/* Focused Distraction-Free Contextual Header */}
      <header className="sticky top-0 z-30 bg-surface-card border-b border-outline">
        <div className="max-w-2xl lg:max-w-5xl mx-auto px-page-margin lg:px-8 py-3 flex items-center justify-between gap-gutter-sm">
          <div className="flex items-center gap-gutter-sm min-w-0">
            <button
              type="button"
              onClick={() => setExitSheetOpen(true)}
              aria-label="Exit quiz to Home Hub"
              className="shrink-0 inline-flex items-center justify-center w-9 h-9 rounded-full bg-surface-card text-on-surface border border-outline transition-colors duration-100 hover:border-outline-strong focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
            >
              <ArrowLeft className="w-[18px] h-[18px]" aria-hidden="true" />
            </button>
            <div className="flex flex-col min-w-0">
              <span className="font-label text-label-md text-on-surface truncate">
                {mock.shortTitle}
              </span>
              <span className="font-mono text-mono-sm text-on-surface-variant truncate">
                {mock.examLabel}
              </span>
            </div>
          </div>

          <div className="flex items-center gap-gutter-sm shrink-0">
            <span
              className={`font-mono text-mono-md px-2.5 py-1 rounded-full tabular-nums ${
                isLowTime
                  ? 'bg-error text-on-error'
                  : 'bg-secondary-container text-on-secondary-container'
              }`}
              aria-live="off"
              aria-label={`Time remaining ${formatTimer(session.secondsRemaining)}`}
            >
              {formatTimer(session.secondsRemaining)}
            </span>
            <button
              type="button"
              onClick={() => setPaletteOpen(true)}
              aria-label="Open question palette"
              className="lg:hidden inline-flex items-center justify-center w-9 h-9 rounded-full bg-surface-card text-on-surface border border-outline transition-colors duration-100 hover:border-outline-strong focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
            >
              <LayoutGrid className="w-[18px] h-[18px]" aria-hidden="true" />
            </button>
          </div>
        </div>
      </header>

      {/* Progress & Bilingual Controls Strip */}
      <div className="bg-surface-paper border-b border-outline">
        <div className="max-w-2xl lg:max-w-5xl mx-auto px-page-margin lg:px-8 py-2.5 flex items-center justify-between gap-gutter-sm">
          <div className="flex items-center gap-gutter-sm">
            <span className="font-mono text-mono-sm text-on-surface tabular-nums">
              Q {String(session.currentIndex + 1).padStart(2, '0')} /{' '}
              {String(totalQuestions).padStart(2, '0')}
            </span>
            <span className="font-mono text-mono-sm text-on-surface-variant tabular-nums">
              +{mock.positiveMarks.toFixed(1)} / -{mock.negativeMarks}
            </span>
          </div>

          <div className="flex items-center gap-gutter-sm">
            <button
              type="button"
              onClick={onToggleLanguage}
              className="inline-flex items-center gap-1 rounded-full bg-surface-card border border-outline px-2.5 py-1 font-mono text-mono-sm text-on-surface whitespace-nowrap transition-colors duration-100 hover:border-outline-strong focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
            >
              <Languages className="w-3.5 h-3.5" aria-hidden="true" />
              <span>{language === 'en' ? 'EN → हिंदी' : 'हिंदी → EN'}</span>
            </button>
            <button
              type="button"
              onClick={() => onToggleBookmark(currentQuestion.id)}
              aria-label={isBookmarked ? 'Remove question bookmark' : 'Bookmark question'}
              aria-pressed={isBookmarked}
              className={`inline-flex items-center justify-center w-8 h-8 rounded-full bg-surface-card border border-outline transition-colors duration-100 hover:border-outline-strong focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary ${
                isBookmarked ? 'text-primary' : 'text-on-surface-variant hover:text-primary'
              }`}
            >
              <Bookmark
                className="w-4 h-4"
                fill={isBookmarked ? 'currentColor' : 'none'}
                aria-hidden="true"
              />
            </button>
          </div>
        </div>
      </div>

      {/* Thin Progress Track */}
      <div className="w-full h-1 bg-outline">
        <div
          className="h-1 bg-primary transition-all duration-200 ease-out"
          style={{ width: `${progressPercent}%` }}
        />
      </div>

      {/* Main Content Area (Single Column on Mobile, Question + Sticky Palette on Desktop) */}
      <main className="flex-1 w-full max-w-2xl lg:max-w-5xl mx-auto px-page-margin lg:px-8 py-gutter-lg pb-28 lg:pb-24 lg:grid lg:grid-cols-12 lg:gap-8 lg:items-start">
        <div className="lg:col-span-8 flex flex-col gap-gutter-lg">
          {/* Question Stem */}
          <section className="flex flex-col gap-gutter-md">
            <div className="flex flex-wrap items-center justify-between gap-gutter-sm">
              <span className="font-mono text-mono-sm text-on-secondary-container bg-secondary-container px-2 py-0.5 rounded-sm uppercase">
                {currentQuestion.subjectTag}
              </span>
              {isMarked && (
                <span className="rounded-full bg-secondary-container text-on-secondary-container px-2.5 py-0.5 font-label text-label-sm">
                  Marked for Review
                </span>
              )}
            </div>

            <div className="flex flex-col gap-gutter-sm">
              <p className="font-body text-body-lg lg:text-lg leading-relaxed text-on-surface text-pretty">
                {content.intro}
              </p>

              {content.statements && content.statements.length > 0 && (
                <ol className="flex flex-col gap-gutter-xs pl-5 list-decimal font-body text-body-md lg:text-body-lg text-on-surface">
                  {content.statements.map((stmt, idx) => (
                    <li key={idx} className="text-pretty leading-relaxed">
                      {stmt}
                    </li>
                  ))}
                </ol>
              )}

              {content.ask && (
                <p className="font-title text-title-md text-on-surface pt-1">
                  {content.ask}
                </p>
              )}
            </div>
          </section>

          {/* Answer Options (A / B / C / D) */}
          <section aria-label="Answer options" className="flex flex-col gap-gutter-sm">
            {OPTION_KEYS.map((key) => {
              const isSelected = selectedOption === key;
              return (
                <button
                  key={key}
                  type="button"
                  onClick={() => handleSelectOption(key)}
                  aria-pressed={isSelected}
                  className={`w-full text-left rounded p-gutter-md flex items-center gap-gutter-md transition-colors duration-100 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary ${
                    isSelected
                      ? 'bg-primary-container border border-outline-strong'
                      : 'bg-surface-card border border-outline hover:border-outline-strong'
                  }`}
                >
                  <span
                    className={`shrink-0 w-8 h-8 rounded-full flex items-center justify-center font-mono text-mono-md border transition-colors duration-100 ${
                      isSelected
                        ? 'bg-primary text-on-primary border-outline-strong'
                        : 'bg-surface text-on-surface border-outline'
                    }`}
                  >
                    {key}
                  </span>
                  <span className="font-body text-body-md lg:text-body-lg text-on-surface">
                    {content.options[key]}
                  </span>
                </button>
              );
            })}
          </section>

          {/* Clear Response Utility */}
          <div className="flex items-center justify-between">
            <button
              type="button"
              onClick={handleClearSelection}
              disabled={!selectedOption}
              className="font-label text-label-md text-on-surface-variant hover:text-on-surface disabled:opacity-40 disabled:cursor-not-allowed focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary rounded-sm"
            >
              Clear selection
            </button>
            <span className="font-mono text-mono-sm text-on-surface-variant tabular-nums">
              Avg time: {currentQuestion.avgTimeSec}s
            </span>
          </div>
        </div>

        {/* Desktop Sticky Question Palette Panel */}
        <aside className="hidden lg:flex lg:col-span-4 sticky top-28 flex-col gap-gutter-md bg-surface-card border border-outline rounded-md p-gutter-lg">
          <div className="border-b border-outline pb-gutter-sm">
            <h2 className="font-headline text-headline-md text-on-surface">Question Palette</h2>
          </div>
          {renderPaletteGrid()}
        </aside>
      </main>

      {/* Fixed Bottom Quiz Action Dock */}
      <footer className="fixed bottom-0 inset-x-0 z-30 bg-surface-card border-t border-outline">
        <div className="max-w-2xl lg:max-w-5xl mx-auto px-page-margin lg:px-8 py-3 flex items-center justify-between gap-gutter-sm">
          <button
            type="button"
            onClick={() => goToIndex(session.currentIndex - 1)}
            disabled={session.currentIndex === 0}
            aria-label="Previous question"
            className="inline-flex items-center justify-center w-11 h-11 rounded-full bg-surface text-on-surface border border-outline transition-colors duration-100 hover:border-outline-strong disabled:opacity-40 disabled:cursor-not-allowed focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
          >
            <ChevronLeft className="w-5 h-5" aria-hidden="true" />
          </button>

          <button
            type="button"
            onClick={handleToggleMarkReview}
            aria-pressed={isMarked}
            className={`flex-1 lg:flex-none lg:min-w-[190px] inline-flex items-center justify-center rounded-full px-gutter-sm py-2.5 font-label text-label-md border transition-colors duration-100 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary ${
              isMarked
                ? 'bg-secondary-container text-on-secondary-container border-secondary'
                : 'bg-surface-card text-primary border-outline-strong hover:bg-primary-container'
            }`}
          >
            <span>{isMarked ? 'Unmark Review' : 'Mark for Review'}</span>
          </button>

          {isLastQuestion ? (
            <button
              type="button"
              onClick={() => setSubmitConfirmOpen(true)}
              className="flex-1 lg:flex-none lg:min-w-[190px] inline-flex items-center justify-center gap-1 rounded-full bg-primary text-on-primary px-gutter-sm py-2.5 font-label text-label-md transition-opacity duration-100 hover:opacity-90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
            >
              <span>Submit Test</span>
              <ChevronRight className="w-4 h-4" aria-hidden="true" />
            </button>
          ) : (
            <button
              type="button"
              onClick={() => goToIndex(session.currentIndex + 1)}
              className="flex-1 lg:flex-none lg:min-w-[190px] inline-flex items-center justify-center gap-1 rounded-full bg-primary text-on-primary px-gutter-sm py-2.5 font-label text-label-md transition-opacity duration-100 hover:opacity-90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
            >
              <span>Save &amp; Next</span>
              <ChevronRight className="w-4 h-4" aria-hidden="true" />
            </button>
          )}
        </div>
      </footer>

      {/* Mobile Question Palette Drawer */}
      {paletteOpen && (
        <div
          className="lg:hidden fixed inset-0 z-40 bg-on-surface/40 flex flex-col justify-end"
          role="dialog"
          aria-modal="true"
          aria-labelledby="palette-title"
          onClick={() => setPaletteOpen(false)}
        >
          <div
            className="bg-surface-card border-t border-outline rounded-t-lg p-gutter-lg flex flex-col gap-gutter-md max-h-[80vh] overflow-y-auto"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between border-b border-outline pb-gutter-sm">
              <h2 id="palette-title" className="font-headline text-headline-md text-on-surface">
                Question Palette
              </h2>
              <button
                type="button"
                onClick={() => setPaletteOpen(false)}
                aria-label="Close question palette"
                className="w-8 h-8 rounded-full border border-outline flex items-center justify-center text-on-surface hover:border-outline-strong"
              >
                <X className="w-4 h-4" aria-hidden="true" />
              </button>
            </div>
            {renderPaletteGrid()}
          </div>
        </div>
      )}

      {/* Exit Confirmation Drawer */}
      {exitSheetOpen && (
        <div
          className="fixed inset-0 z-50 bg-on-surface/40 flex items-end sm:items-center justify-center p-0 sm:p-4"
          role="dialog"
          aria-modal="true"
          aria-labelledby="exit-title"
          onClick={() => setExitSheetOpen(false)}
        >
          <div
            className="w-full sm:max-w-sm bg-surface-card border border-outline rounded-t-lg sm:rounded-md p-6 flex flex-col gap-4"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex flex-col gap-1">
              <h2 id="exit-title" className="font-headline text-headline-md text-on-surface">
                Pause this mock test?
              </h2>
              <p className="font-body text-body-md text-on-surface-variant">
                You have answered {answeredCount} of {totalQuestions} questions. Save your progress
                to resume anytime.
              </p>
            </div>
            <div className="flex flex-col gap-2">
              <button
                type="button"
                onClick={() => onSaveAndExit(session)}
                className="w-full rounded-full bg-primary text-on-primary py-2.5 px-4 font-label text-label-md hover:opacity-90"
              >
                Save &amp; Exit
              </button>
              <button
                type="button"
                onClick={() => {
                  setExitSheetOpen(false);
                  setSubmitConfirmOpen(true);
                }}
                className="w-full rounded-full bg-surface-card text-primary border border-outline-strong py-2.5 px-4 font-label text-label-md hover:bg-primary-container"
              >
                Submit Test Now
              </button>
              <button
                type="button"
                onClick={onDiscardAndExit}
                className="w-full rounded-full py-2 px-4 font-label text-label-md text-error hover:bg-surface"
              >
                Discard Attempt
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Submit Confirmation Drawer */}
      {submitConfirmOpen && (
        <div
          className="fixed inset-0 z-50 bg-on-surface/40 flex items-end sm:items-center justify-center p-0 sm:p-4"
          role="dialog"
          aria-modal="true"
          aria-labelledby="submit-title"
          onClick={() => setSubmitConfirmOpen(false)}
        >
          <div
            className="w-full sm:max-w-sm bg-surface-card border border-outline rounded-t-lg sm:rounded-md p-6 flex flex-col gap-4"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex flex-col gap-1">
              <h2 id="submit-title" className="font-headline text-headline-md text-on-surface">
                Submit mock test?
              </h2>
              <p className="font-body text-body-md text-on-surface-variant tabular-nums">
                Answered: {answeredCount} · Marked: {markedCount} · Remaining:{' '}
                {Math.max(0, totalQuestions - answeredCount)}
              </p>
            </div>
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => setSubmitConfirmOpen(false)}
                className="flex-1 rounded-full bg-surface-card text-on-surface border border-outline py-2.5 px-4 font-label text-label-md hover:border-outline-strong"
              >
                Keep Solving
              </button>
              <button
                type="button"
                onClick={() => onSubmitQuiz(session)}
                className="flex-1 rounded-full bg-primary text-on-primary py-2.5 px-4 font-label text-label-md hover:opacity-90"
              >
                Confirm Submit
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
