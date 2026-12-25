import { useState } from 'react';
import { Check, Clock, Download, X } from 'lucide-react';
import { BookItem } from '../types';
import { BookCover } from './BookCover';

interface BookReaderModalProps {
  book: BookItem;
  isDownloaded: boolean;
  onToggleDownload: (bookId: string) => void;
  onClose: () => void;
}

export function BookReaderModal({
  book,
  isDownloaded,
  onToggleDownload,
  onClose,
}: BookReaderModalProps) {
  const [chapterIdx, setChapterIdx] = useState(0);
  const activeChapter = book.chapters[chapterIdx] ?? book.chapters[0];

  return (
    <div
      className="fixed inset-0 z-50 bg-on-surface/45 flex items-end sm:items-center justify-center p-0 sm:p-4"
      role="dialog"
      aria-modal="true"
      aria-labelledby="book-reader-title"
      onClick={onClose}
    >
      <div
        className="w-full sm:max-w-2xl max-h-[90vh] bg-surface-card border border-outline rounded-t-lg sm:rounded-md flex flex-col overflow-hidden"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Reader Header */}
        <div className="bg-surface-paper border-b border-outline px-gutter-md lg:px-6 py-4 flex items-start justify-between gap-4">
          <div className="flex items-start gap-3 min-w-0">
            <BookCover book={book} className="w-16 h-20 shrink-0" />
            <div className="min-w-0">
              <span className="font-mono text-mono-sm text-secondary uppercase">
                {book.categoryLabel}
              </span>
              <h2
                id="book-reader-title"
                className="font-headline text-headline-md text-on-surface leading-snug"
              >
                {book.title}
              </h2>
              <p className="font-body text-body-sm text-on-surface-variant">{book.authorLine}</p>
            </div>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="Close reader"
            className="shrink-0 w-9 h-9 rounded-full bg-surface-card border border-outline inline-flex items-center justify-center text-on-surface hover:border-outline-strong"
          >
            <X className="w-4 h-4" aria-hidden="true" />
          </button>
        </div>

        {/* Scrollable Chapter Body */}
        <div className="flex-1 overflow-y-auto px-gutter-md lg:px-6 py-5 flex flex-col gap-5">
          <p className="font-body text-body-md text-on-surface-variant leading-relaxed">
            {book.description}
          </p>

          {/* Chapter Selector */}
          <div className="flex items-center gap-2 overflow-x-auto no-scrollbar pb-1">
            {book.chapters.map((ch, idx) => {
              const isActive = idx === chapterIdx;
              return (
                <button
                  key={ch.number}
                  type="button"
                  onClick={() => setChapterIdx(idx)}
                  className={`shrink-0 whitespace-nowrap rounded-full px-3.5 py-1.5 font-label text-label-sm border transition-colors ${
                    isActive
                      ? 'bg-primary text-on-primary border-primary'
                      : 'bg-surface border-outline text-on-surface hover:border-outline-strong'
                  }`}
                >
                  Ch. {ch.number}
                </button>
              );
            })}
          </div>

          {/* Active Chapter Revision Notes */}
          {activeChapter && (
            <article className="rounded-md bg-surface-paper border border-outline p-gutter-md flex flex-col gap-4">
              <div className="flex flex-wrap items-baseline justify-between gap-2 border-b border-outline pb-2">
                <h3 className="font-headline text-headline-md text-on-surface">
                  Chapter {activeChapter.number}: {activeChapter.title}
                </h3>
                <span className="inline-flex items-center gap-1 font-mono text-mono-sm text-on-surface-variant tabular-nums">
                  <Clock className="w-3.5 h-3.5" aria-hidden="true" />
                  {activeChapter.readMinutes} min read
                </span>
              </div>

              <p className="font-body text-body-md text-on-surface leading-relaxed">
                {activeChapter.summary}
              </p>

              <div className="flex flex-col gap-2">
                <h4 className="font-mono text-mono-sm text-secondary uppercase">
                  High-Yield Exam Takeaways
                </h4>
                <ul className="flex flex-col gap-2 pl-5 list-disc font-body text-body-md text-on-surface">
                  {activeChapter.keyPoints.map((pt, idx) => (
                    <li key={idx} className="leading-relaxed">
                      {pt}
                    </li>
                  ))}
                </ul>
              </div>
            </article>
          )}
        </div>

        {/* Footer Action Bar */}
        <div className="bg-surface-card border-t border-outline px-gutter-md lg:px-6 py-3 flex items-center justify-between gap-3">
          <button
            type="button"
            onClick={() => onToggleDownload(book.id)}
            className={`inline-flex items-center gap-2 rounded-full px-4 py-2 font-label text-label-md border transition-colors ${
              isDownloaded
                ? 'bg-primary-container text-on-primary-container border-outline-strong'
                : 'bg-surface-card text-primary border-outline-strong hover:bg-primary-container'
            }`}
          >
            {isDownloaded ? (
              <>
                <Check className="w-4 h-4" aria-hidden="true" />
                Saved Offline
              </>
            ) : (
              <>
                <Download className="w-4 h-4" aria-hidden="true" />
                Save for Offline
              </>
            )}
          </button>

          <button
            type="button"
            onClick={onClose}
            className="rounded-full bg-primary text-on-primary px-5 py-2 font-label text-label-md hover:opacity-90"
          >
            Done Reading
          </button>
        </div>
      </div>
    </div>
  );
}
