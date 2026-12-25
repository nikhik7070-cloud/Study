import { useMemo, useState } from 'react';
import { BookOpen, Check, Download, Search, X } from 'lucide-react';
import { EXAM_TRACKS } from '../data/mockTests';
import { BookItem, ExamTrack } from '../types';
import { BookCover } from './BookCover';

interface LibraryViewProps {
  books: BookItem[];
  downloadedBookIds: string[];
  selectedTrack: ExamTrack;
  onSelectTrack: (track: ExamTrack) => void;
  onToggleDownload: (bookId: string) => void;
  onOpenBook: (book: BookItem) => void;
}

export function LibraryView({
  books,
  downloadedBookIds,
  selectedTrack,
  onSelectTrack,
  onToggleDownload,
  onOpenBook,
}: LibraryViewProps) {
  const [query, setQuery] = useState('');
  const [offlineOnly, setOfflineOnly] = useState(false);

  const filteredBooks = useMemo(() => {
    const q = query.trim().toLowerCase();
    return books.filter((book) => {
      if (offlineOnly && !downloadedBookIds.includes(book.id)) return false;
      const matchTrack = selectedTrack === 'all' || book.exam === selectedTrack;
      if (!matchTrack) return false;
      if (!q) return true;
      return (
        book.title.toLowerCase().includes(q) ||
        book.authorLine.toLowerCase().includes(q) ||
        book.categoryLabel.toLowerCase().includes(q) ||
        book.description.toLowerCase().includes(q)
      );
    });
  }, [books, downloadedBookIds, offlineOnly, selectedTrack, query]);

  return (
    <main className="flex-1 flex flex-col pb-24 lg:pb-12">
      <div className="border-b border-outline">
        <section className="max-w-2xl lg:max-w-6xl mx-auto px-page-margin lg:px-8 pt-gutter-lg pb-gutter-md flex flex-col gap-gutter-md">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3">
            <div>
              <span className="font-mono text-mono-sm text-on-surface-variant uppercase">
                OFFLINE SHELF · {downloadedBookIds.length} SAVED
              </span>
              <h1 className="font-display text-display-lg-mobile lg:text-headline-lg text-on-surface mt-1">
                NCERT &amp; Reference Library
              </h1>
            </div>
            <button
              type="button"
              onClick={() => setOfflineOnly((prev) => !prev)}
              aria-pressed={offlineOnly}
              className={`self-start sm:self-auto whitespace-nowrap rounded-full px-4 py-1.5 font-label text-label-md border transition-colors ${
                offlineOnly
                  ? 'bg-primary text-on-primary border-primary'
                  : 'bg-surface-card text-on-surface border-outline hover:border-outline-strong'
              }`}
            >
              {offlineOnly ? 'Showing Saved Only' : 'Saved Offline'}
            </button>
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
              placeholder="Search NCERT, Polity, Physics, or authors"
              aria-label="Search library books"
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
            aria-label="Book exam track"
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
        <section className="max-w-2xl lg:max-w-6xl mx-auto px-page-margin lg:px-8 py-gutter-lg">
          {filteredBooks.length === 0 ? (
            <div className="rounded-md bg-surface-card border border-outline p-6 text-center">
              <p className="font-body text-body-md text-on-surface-variant">
                No books match your current selection.
              </p>
              <button
                type="button"
                onClick={() => {
                  setQuery('');
                  setOfflineOnly(false);
                  onSelectTrack('all');
                }}
                className="mt-3 font-label text-label-md text-primary hover:underline"
              >
                Reset library filters
              </button>
            </div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
              {filteredBooks.map((book) => {
                const isSaved = downloadedBookIds.includes(book.id);
                return (
                  <article
                    key={book.id}
                    className="rounded-md bg-surface-card border border-outline p-gutter-md flex flex-col justify-between gap-4"
                  >
                    <div className="flex gap-3.5">
                      <BookCover book={book} className="w-24 h-32 shrink-0" />
                      <div className="flex flex-col justify-between min-w-0">
                        <div>
                          <span className="font-mono text-mono-sm text-secondary uppercase">
                            {book.categoryLabel}
                          </span>
                          <h2 className="font-title text-title-md text-on-surface leading-snug mt-0.5">
                            {book.title}
                          </h2>
                          <p className="font-body text-body-sm text-on-surface-variant mt-0.5">
                            {book.authorLine}
                          </p>
                        </div>
                        <span className="font-mono text-mono-sm text-on-surface-variant tabular-nums">
                          {book.chapters.length} summary units
                        </span>
                      </div>
                    </div>

                    <div className="flex items-center gap-2">
                      <button
                        type="button"
                        onClick={() => onOpenBook(book)}
                        className="flex-1 inline-flex items-center justify-center gap-1.5 rounded-full bg-primary text-on-primary py-2 px-4 font-label text-label-sm hover:opacity-90"
                      >
                        <BookOpen className="w-3.5 h-3.5" aria-hidden="true" />
                        Read Notes
                      </button>
                      <button
                        type="button"
                        onClick={() => onToggleDownload(book.id)}
                        aria-label={isSaved ? `Remove ${book.title} from offline` : `Save ${book.title} offline`}
                        aria-pressed={isSaved}
                        className={`inline-flex items-center justify-center gap-1 rounded-full py-2 px-3.5 font-label text-label-sm border transition-colors ${
                          isSaved
                            ? 'bg-primary-container text-on-primary-container border-outline-strong'
                            : 'bg-surface-card text-on-surface border-outline hover:border-outline-strong'
                        }`}
                      >
                        {isSaved ? (
                          <>
                            <Check className="w-3.5 h-3.5" aria-hidden="true" />
                            Saved
                          </>
                        ) : (
                          <>
                            <Download className="w-3.5 h-3.5" aria-hidden="true" />
                            Save
                          </>
                        )}
                      </button>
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
