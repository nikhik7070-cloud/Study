import { BookOpen, Flame } from 'lucide-react';
import { AppTab } from '../types';

interface HeaderProps {
  activeTab: AppTab;
  streakDays: number;
  onSelectTab: (tab: AppTab) => void;
  onOpenStreak: () => void;
}

const NAV_ITEMS: { id: AppTab; label: string }[] = [
  { id: 'explore', label: 'Explore' },
  { id: 'mocks', label: 'Mock Tests' },
  { id: 'library', label: 'Library' },
  { id: 'profile', label: 'Profile' },
];

export function Header({ activeTab, streakDays, onSelectTab, onOpenStreak }: HeaderProps) {
  return (
    <header className="sticky top-0 z-30 bg-surface border-b border-outline">
      {/* Mobile / Tablet: Exact 3-slot crest header from Stitch Home Hub */}
      <div className="lg:hidden max-w-2xl mx-auto px-page-margin py-3 grid grid-cols-3 items-center">
        <div className="flex items-center justify-start">
          <button
            type="button"
            onClick={() => onSelectTab('profile')}
            aria-label="Open study profile"
            className="inline-flex items-center justify-center w-9 h-9 rounded-full bg-surface-card text-on-surface border border-outline transition-colors duration-100 hover:border-outline-strong focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
          >
            <BookOpen className="w-[18px] h-[18px]" strokeWidth={1.9} aria-hidden="true" />
          </button>
        </div>

        <button
          type="button"
          onClick={() => onSelectTab('explore')}
          className="flex items-center justify-center focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary rounded-sm"
        >
          <span className="font-headline text-headline-md text-primary tracking-tight whitespace-nowrap shrink-0">
            BharatPrep
          </span>
        </button>

        <div className="flex items-center justify-end">
          <button
            type="button"
            onClick={onOpenStreak}
            aria-label={`${streakDays} day study streak`}
            className="inline-flex items-center gap-1 rounded-full bg-secondary-container text-on-secondary-container px-2.5 py-1 font-label text-label-sm transition-opacity duration-100 hover:opacity-90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
          >
            <Flame className="w-3.5 h-3.5 fill-current" aria-hidden="true" />
            <span className="tabular-nums">{streakDays}d</span>
          </button>
        </div>
      </div>

      {/* Desktop: Clean 3-zone top bar expanding the BharatPrep aesthetic */}
      <div className="hidden lg:flex max-w-6xl mx-auto px-8 py-4 items-center justify-between gap-8">
        <button
          type="button"
          onClick={() => onSelectTab('explore')}
          className="font-headline text-2xl font-semibold text-primary tracking-tight whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary rounded-sm"
        >
          BharatPrep
        </button>

        <nav aria-label="Primary navigation" className="flex items-center gap-7">
          {NAV_ITEMS.map((item) => {
            const isActive = activeTab === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => onSelectTab(item.id)}
                aria-current={isActive ? 'page' : undefined}
                className={`font-label text-label-lg whitespace-nowrap shrink-0 py-1 border-b-2 transition-colors duration-100 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary ${
                  isActive
                    ? 'text-primary border-primary'
                    : 'text-on-surface-variant border-transparent hover:text-on-surface hover:border-outline'
                }`}
              >
                {item.label}
              </button>
            );
          })}
        </nav>

        <button
          type="button"
          onClick={onOpenStreak}
          aria-label={`${streakDays} day study streak`}
          className="inline-flex items-center gap-1.5 rounded-full bg-secondary-container text-on-secondary-container px-3.5 py-1.5 font-label text-label-md whitespace-nowrap shrink-0 transition-opacity duration-100 hover:opacity-90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
        >
          <Flame className="w-4 h-4 fill-current" aria-hidden="true" />
          <span className="tabular-nums">{streakDays}d streak</span>
        </button>
      </div>
    </header>
  );
}
