import { useEffect, useState } from 'react';
import { PersistedStudyState } from '../types';

const STORAGE_KEY = 'bharatprep_study_state_v1';

const DEFAULT_STATE: PersistedStudyState = {
  streakDays: 14,
  lastCompletedDate: null,
  targetTrack: 'all',
  defaultLanguage: 'en',
  bookmarkedIds: ['dp-4'],
  downloadedBookIds: ['indian-polity'],
  attempts: [],
  activeSession: null,
};

function readInitialState(): PersistedStudyState {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return DEFAULT_STATE;
    const parsed = JSON.parse(raw) as Partial<PersistedStudyState>;
    return {
      ...DEFAULT_STATE,
      ...parsed,
      bookmarkedIds: Array.isArray(parsed.bookmarkedIds)
        ? parsed.bookmarkedIds
        : DEFAULT_STATE.bookmarkedIds,
      downloadedBookIds: Array.isArray(parsed.downloadedBookIds)
        ? parsed.downloadedBookIds
        : DEFAULT_STATE.downloadedBookIds,
      attempts: Array.isArray(parsed.attempts) ? parsed.attempts : [],
      activeSession: parsed.activeSession ?? null,
    };
  } catch {
    return DEFAULT_STATE;
  }
}

export function usePersistentStudyState() {
  const [state, setState] = useState<PersistedStudyState>(() => readInitialState());

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch {
      // Ignore quota or private-browsing storage errors gracefully
    }
  }, [state]);

  return [state, setState] as const;
}
