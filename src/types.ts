export type ExamTrack = 'all' | 'upsc' | 'ssc' | 'jee' | 'state';

export type QuizLanguage = 'en' | 'hi';

export type AppTab = 'explore' | 'mocks' | 'library' | 'profile';

export type OptionKey = 'A' | 'B' | 'C' | 'D';

export interface BilingualQuestionCopy {
  intro: string;
  statements?: string[];
  ask?: string;
  options: Record<OptionKey, string>;
  explanation: string;
}

export interface QuizQuestion {
  id: string;
  subjectTag: string;
  exam: Exclude<ExamTrack, 'all'>;
  avgTimeSec: number;
  correctOption: OptionKey;
  en: BilingualQuestionCopy;
  hi: BilingualQuestionCopy;
}

export interface MockTest {
  id: string;
  title: string;
  shortTitle: string;
  exam: Exclude<ExamTrack, 'all'>;
  examLabel: string;
  badgeLabel: string;
  description: string;
  totalQuestionsLabel: number;
  durationMinutes: number;
  positiveMarks: number;
  negativeMarks: number;
  markingLabel: string;
  languageLabel: string;
  featured?: boolean;
  startIndex?: number;
  questions: QuizQuestion[];
}

export interface BookChapter {
  number: number;
  title: string;
  summary: string;
  keyPoints: string[];
  readMinutes: number;
}

export interface BookItem {
  id: string;
  title: string;
  authorLine: string;
  categoryLabel: string;
  metaLine: string;
  exam: Exclude<ExamTrack, 'all'>;
  coverUrl?: string;
  coverAlt: string;
  coverAccent: string;
  coverBg: string;
  coverEdition: string;
  editionYear: string;
  description: string;
  chapters: BookChapter[];
}

export interface QuizSessionState {
  mockId: string;
  currentIndex: number;
  answers: Record<string, OptionKey>;
  markedIds: string[];
  visitedIds: string[];
  secondsRemaining: number;
  startedAt: number;
}

export interface QuizAttempt {
  id: string;
  mockId: string;
  mockTitle: string;
  examLabel: string;
  completedAt: string;
  totalQuestions: number;
  answeredCount: number;
  correctCount: number;
  incorrectCount: number;
  unansweredCount: number;
  positiveMarks: number;
  negativeMarks: number;
  score: number;
  maxScore: number;
  accuracy: number;
  timeTakenSec: number;
  answers: Record<string, OptionKey>;
  markedIds: string[];
}

export interface PersistedStudyState {
  streakDays: number;
  lastCompletedDate: string | null;
  targetTrack: ExamTrack;
  defaultLanguage: QuizLanguage;
  bookmarkedIds: string[];
  downloadedBookIds: string[];
  attempts: QuizAttempt[];
  activeSession: QuizSessionState | null;
}
