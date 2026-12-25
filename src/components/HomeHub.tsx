import { useMemo, useState } from 'react';
import { ArrowRight, Play, Search, X } from 'lucide-react';
import { EXAM_TRACKS } from '../data/mockTests';
import { BookItem, ExamTrack, MockTest, QuizSessionState } from '../types';
import { BookCover } from './BookCover';

interface HomeHubProps {
  books: BookItem[];
  mockTests: MockTest[];
  selectedTrack: ExamTrack;
  activeSession: QuizSessionState | null;
  downloadedBookIds: string[];
  onSelectTrack: (track: ExamTrack) => void;
  onStartQuiz: (mock: MockTest, useStartIndex?: boolean) => void;
  onResumeSession: () => void;
  onOpenAllBooks: () => void;
  onOpenBook: (book: BookItem) => void;
}

function getStudyDeskDay(): string {
  try {
    return new Intl.DateTimeFormat('en-IN', { weekday: 'long' })
      .format(new Date())
      .toUpperCase();
  } catch {
    return 'TODAY';
  }
}

export function HomeHub({
  books,
  mockTests,
  selectedTrack,
  activeSession,
  downloadedBookIds,
  onSelectTrack,
  onStartQuiz,
  onResumeSession,
  onOpenAllBooks,
  onOpenBook,
}: HomeHubProps) {
  const [searchQuery, setSearchQuery] = useState('');

  const featuredMock = mockTests.find((m) => m.featured) ?? mockTests[0];
  const shelfMocks = useMemo(() => mockTests.filter((m) => !m.featured), [mockTests]);

  const normalizedQuery = searchQuery.trim().toLowerCase();

  const filteredMocks = useMemo(() => {
    return shelfMocks.filter((mock) => {
      const matchesTrack = selectedTrack === 'all' || mock.exam === selectedTrack;
      if (!matchesTrack) return false;
      if (!normalizedQuery) return true;
      return (
        mock.title.toLowerCase().includes(normalizedQuery) ||
        mock.examLabel.toLowerCase().includes(normalizedQuery) ||
        mock.description.toLowerCase().includes(normalizedQuery)
      );
    });
  }, [shelfMocks, selectedTrack, normalizedQuery]);

  const filteredBooks = useMemo(() => {
    return books.filter((book) => {
      const matchesTrack = selectedTrack === 'all' || book.exam === selectedTrack;
      if (!matchesTrack) return false;
      if (!normalizedQuery) return true;
      return (
        book.title.toLowerCase().includes(normalizedQuery) ||
        book.authorLine.toLowerCase().includes(normalizedQuery) ||
        book.categoryLabel.toLowerCase().includes(normalizedQuery)
      );
    });
  }, [books, selectedTrack, normalizedQuery]);

  const resumedMock = activeSession
    ? mockTests.find((m) => m.id === activeSession.mockId)
    : undefined;

  const dayLabel = getStudyDeskDay();

  return (
    <main className="flex-1 flex flex-col pb-24 lg:pb-12">
      {/* Upper Graph-Paper Band: Hero, Search, Track Filter Pills & Live Mock Banner */}
      <div className="border-b border-outline">
        <div className="max-w-2xl lg:max-w-6xl mx-auto lg:px-8 lg:py-10 lg:grid lg:grid-cols-12 lg:gap-10 lg:items-stretch">
          {/* Hero & Search Column */}
          <section className="lg:col-span-7 px-page-margin lg:px-0 pt-gutter-lg lg:pt-0 pb-gutter-md lg:pb-0 flex flex-col justify-center gap-gutter-md border-b border-outline lg:border-b-0">
            <div className="flex flex-col gap-gutter-xs">
              <span className="font-mono text-mono-sm text-on-surface-variant uppercase">
                {dayLabel} · STUDY DESK
              </span>
              <h1 className="font-display text-display-lg-mobile lg:text-display-lg font-medium text-on-surface text-balance">
                Master every{' '}
                <span className="relative inline-block whitespace-nowrap">
                  <span className="relative z-10">All-India</span>
                  <svg
                    className="absolute -bottom-1 left-0 w-full h-2.5 text-secondary pointer-events-none"
                    viewBox="0 0 120 12"
                    fill="none"
                    preserveAspectRatio="none"
                    aria-hidden="true"
                  >
                    <path
                      d="M2 8.5C32 3.5 88 2.5 118 7.5"
                      stroke="currentColor"
                      strokeWidth="2.6"
                      strokeLinecap="round"
                    />
                  </svg>
                </span>{' '}
                exam, one session at a time.
              </h1>
            </div>

            {/* Search-first bar */}
            <label className="relative flex items-center w-full max-w-xl">
              <Search
                className="w-4 h-4 text-on-surface-variant absolute left-3.5 pointer-events-none"
                aria-hidden="true"
              />
              <input
                type="search"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search UPSC, SSC, JEE, NEET, or NCERT books"
                aria-label="Search exams, quizzes, and books"
                className="w-full rounded-full bg-surface-card border border-outline pl-10 pr-10 py-2.5 font-body text-body-md text-on-surface placeholder:text-on-surface-variant focus:outline-none focus:border-outline-strong focus:ring-1 focus:ring-primary"
              />
              {searchQuery && (
                <button
                  type="button"
                  onClick={() => setSearchQuery('')}
                  aria-label="Clear search"
                  className="absolute right-2.5 w-7 h-7 inline-flex items-center justify-center rounded-full text-on-surface-variant hover:text-on-surface hover:bg-surface"
                >
                  <X className="w-4 h-4" aria-hidden="true" />
                </button>
              )}
            </label>

            {/* Exam Track Filter Pills */}
            <div
              className="flex items-center gap-gutter-sm overflow-x-auto no-scrollbar py-0.5"
              role="tablist"
              aria-label="Exam tracks"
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
                    className={`shrink-0 whitespace-nowrap inline-flex items-center justify-center rounded-full px-gutter-md py-1.5 font-label text-label-md transition-colors duration-100 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary ${
                      isActive
                        ? 'bg-primary text-on-primary border border-primary'
                        : 'bg-surface-card text-on-surface border border-outline hover:border-outline-strong'
                    }`}
                  >
                    {track.label}
                  </button>
                );
              })}
            </div>
          </section>

          {/* Featured Daily Live Mock Banner Column */}
          <section className="lg:col-span-5 px-page-margin lg:px-0 py-gutter-lg lg:py-0 flex flex-col justify-center gap-3">
            {resumedMock && activeSession && (
              <button
                type="button"
                onClick={onResumeSession}
                className="w-full rounded-md bg-secondary-container border border-secondary/30 px-4 py-3 flex items-center justify-between gap-3 text-left transition-opacity duration-100 hover:opacity-95 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
              >
                <div className="min-w-0">
                  <p className="font-mono text-mono-sm text-on-secondary-container uppercase">
                    Session in Progress · Q{String(activeSession.currentIndex + 1).padStart(2, '0')}
                  </p>
                  <p className="font-title text-body-md font-bold text-on-secondary-container truncate">
                    Resume {resumedMock.shortTitle}
                  </p>
                </div>
                <Play className="w-4 h-4 text-on-secondary-container fill-current shrink-0" aria-hidden="true" />
              </button>
            )}

            <article className="w-full h-full rounded-md bg-surface-card border border-outline-strong p-gutter-md lg:p-6 flex flex-col justify-between gap-gutter-md">
              <div className="flex flex-col gap-gutter-md">
                <header className="flex flex-col gap-gutter-xs">
                  <div className="flex items-center justify-between gap-gutter-sm">
                    <span className="font-mono text-mono-sm text-secondary uppercase">
                      {featuredMock.badgeLabel}
                    </span>
                    <span className="font-mono text-mono-sm text-on-surface-variant tabular-nums">
                      {featuredMock.languageLabel}
                    </span>
                  </div>
                  <h2 className="font-headline text-headline-md lg:text-2xl text-on-surface">
                    {featuredMock.title}
                  </h2>
                  <p className="font-mono text-mono-sm text-on-surface-variant tabular-nums">
                    {featuredMock.questions.length} Qs · {featuredMock.durationMinutes} mins ·{' '}
                    {featuredMock.markingLabel}
                  </p>
                </header>
                <p className="font-body text-body-md text-on-surface text-pretty">
                  {featuredMock.description}
                </p>
              </div>
              <footer>
                <button
                  type="button"
                  onClick={() => onStartQuiz(featuredMock, true)}
                  className="w-full inline-flex items-center justify-center gap-gutter-sm rounded-full bg-primary text-on-primary px-gutter-lg py-3 font-label text-label-lg transition-opacity duration-100 hover:opacity-90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2"
                >
                  <span>Start Daily Quiz</span>
                  <ArrowRight className="w-[18px] h-[18px]" aria-hidden="true" />
                </button>
              </footer>
            </article>
          </section>
        </div>
      </div>

      {/* Warm Paper Lower Band: Books & Exam Mock Tests */}
      <div className="bg-surface-paper flex-1 flex flex-col">
        <div className="max-w-2xl lg:max-w-6xl w-full mx-auto flex flex-col">
          {/* Categorized NCERT & Reference Books Shelf */}
          <section className="py-gutter-lg border-b border-outline flex flex-col gap-gutter-md lg:px-8">
            <div className="px-page-margin lg:px-0 flex items-baseline justify-between gap-gutter-sm">
              <h2 className="font-headline text-headline-md lg:text-2xl text-on-surface">
                NCERT &amp; Books
              </h2>
              <button
                type="button"
                onClick={onOpenAllBooks}
                className="shrink-0 font-label text-label-md text-primary hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary rounded-sm"
              >
                All 140+
              </button>
            </div>

            {filteredBooks.length === 0 ? (
              <div className="px-page-margin lg:px-0">
                <div className="rounded-md bg-surface-card border border-outline p-6 text-center">
                  <p className="font-body text-body-md text-on-surface-variant">
                    No books match “{searchQuery}” in this exam track.
                  </p>
                  <button
                    type="button"
                    onClick={() => {
                      setSearchQuery('');
                      onSelectTrack('all');
                    }}
                    className="mt-3 font-label text-label-md text-primary hover:underline"
                  >
                    Reset filters
                  </button>
                </div>
              </div>
            ) : (
              <div className="flex lg:grid lg:grid-cols-3 xl:grid-cols-6 items-stretch gap-gutter-md overflow-x-auto no-scrollbar px-page-margin lg:px-0">
                {filteredBooks.slice(0, 6).map((book) => {
                  const isSaved = downloadedBookIds.includes(book.id);
                  return (
                    <article
                      key={book.id}
                      className="shrink-0 w-48 lg:w-auto rounded-md bg-surface-card border border-outline p-gutter-sm flex flex-col gap-gutter-sm transition-colors duration-100 hover:border-outline-strong"
                    >
                      <button
                        type="button"
                        onClick={() => onOpenBook(book)}
                        className="text-left flex flex-col gap-gutter-sm flex-1 justify-between focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary rounded-sm"
                      >
                        <BookCover book={book} className="w-full h-36" />
                        <div className="flex flex-col gap-gutter-xs flex-1 justify-between w-full">
                          <div className="flex flex-col gap-0.5">
                            <span className="font-mono text-mono-sm text-secondary uppercase">
                              {book.categoryLabel}
                            </span>
                            <h3 className="font-title text-title-md text-on-surface leading-snug">
                              {book.title}
                            </h3>
                            <p className="font-body text-body-sm text-on-surface-variant">
                              {book.authorLine}
                            </p>
                          </div>
                          <span className="font-mono text-mono-sm text-on-surface-variant tabular-nums">
                            {isSaved ? book.metaLine.replace('PDF', 'Offline').replace('Notes', 'Offline') : book.metaLine}
                          </span>
                        </div>
                      </button>
                    </article>
                  );
                })}
              </div>
            )}
          </section>

          {/* Mock Tests & PYQ Bank */}
          <section className="px-page-margin lg:px-8 py-gutter-lg flex flex-col gap-gutter-md">
            <div className="flex items-baseline justify-between gap-gutter-sm">
              <h2 className="font-headline text-headline-md lg:text-2xl text-on-surface">
                Exam Mock Tests &amp; PYQs
              </h2>
              <span className="font-mono text-mono-sm text-on-surface-variant tabular-nums uppercase">
                {filteredMocks.length} READY
              </span>
            </div>

            {filteredMocks.length === 0 ? (
              <div className="rounded-md bg-surface-card border border-outline p-6 text-center">
                <p className="font-body text-body-md text-on-surface-variant">
                  No mock tests match your current search and track filter.
                </p>
                <button
                  type="button"
                  onClick={() => {
                    setSearchQuery('');
                    onSelectTrack('all');
                  }}
                  className="mt-3 font-label text-label-md text-primary hover:underline"
                >
                  Show all exams
                </button>
              </div>
            ) : (
              <div className="flex flex-col lg:grid lg:grid-cols-2 gap-gutter-sm lg:gap-4">
                {filteredMocks.map((mock) => (
                  <button
                    key={mock.id}
                    type="button"
                    onClick={() => onStartQuiz(mock, false)}
                    className="w-full text-left rounded bg-surface-card border border-outline p-gutter-md flex flex-col gap-gutter-xs transition-colors duration-100 hover:border-outline-strong focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
                  >
                    <div className="flex items-center justify-between gap-gutter-sm">
                      <h3 className="font-title text-title-md text-on-surface">
                        {mock.title}
                      </h3>
                      <ArrowRight
                        className="w-4 h-4 text-on-surface-variant shrink-0"
                        aria-hidden="true"
                      />
                    </div>
                    <p className="font-mono text-mono-sm text-on-surface-variant tabular-nums">
                      {mock.questions.length} Qs · {mock.durationMinutes} mins · {mock.languageLabel}
                    </p>
                  </button>
                ))}
              </div>
            )}
          </section>
        </div>
      </div>
    </main>
  );
}
