import { useState } from 'react';
import { BookOpen } from 'lucide-react';
import { BookItem } from '../types';

interface BookCoverProps {
  book: BookItem;
  className?: string;
}

export function BookCover({ book, className = 'w-full h-36' }: BookCoverProps) {
  const [imageFailed, setImageFailed] = useState(false);

  if (book.coverUrl && !imageFailed) {
    return (
      <img
        src={book.coverUrl}
        alt={book.coverAlt}
        referrerPolicy="no-referrer"
        onError={() => setImageFailed(true)}
        className={`${className} object-cover rounded-sm border border-outline bg-surface-container`}
      />
    );
  }

  return (
    <div
      className={`${className} rounded-sm border border-outline flex flex-col justify-between p-3 select-none`}
      style={{ backgroundColor: book.coverBg }}
      role="img"
      aria-label={book.coverAlt}
    >
      <div className="flex items-center justify-between gap-2">
        <span
          className="font-mono text-[10px] tracking-wider uppercase truncate"
          style={{ color: book.coverAccent }}
        >
          {book.coverEdition}
        </span>
        <BookOpen className="w-3.5 h-3.5 shrink-0" style={{ color: book.coverAccent }} />
      </div>
      <div className="border-t pt-2" style={{ borderColor: `${book.coverAccent}33` }}>
        <p
          className="font-headline text-sm leading-tight font-semibold line-clamp-2"
          style={{ color: '#161D19' }}
        >
          {book.title}
        </p>
        <p className="font-mono text-[10px] mt-1 tabular-nums text-on-surface-variant">
          {book.editionYear}
        </p>
      </div>
    </div>
  );
}
