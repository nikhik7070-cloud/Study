import { useCallback, useEffect, useState } from 'react';
import { BottomNav } from './components/BottomNav';
import { BookReaderModal } from './components/BookReaderModal';
import { Header } from './components/Header';
import { HomeHub } from './components/HomeHub';
import { LibraryView } from './components/LibraryView';
import { LiveQuiz } from './components/LiveQuiz';
import { MockTestsView } from './components/MockTestsView';
import { ProfileView } from './components/ProfileView';
import { QuizResults } from './components/QuizResults';
import { BOOKS } from './data/books';
import { MOCK_TESTS } from './data/mockTests';
import { usePersistentStudyState } from './hooks/usePersistentState';
import {
  AppTab,
  BookItem,
  ExamTrack,
  MockTest,
  QuizAttempt,
  QuizLanguage,
  QuizSessionState,
} from './types';

function todayIsoDate(): string {
  const now = new Date();
  return `${now.getFullYear()}-${String(now.getMonth() + 1).padStart(2, '0')}-${String(
    now.getDate()
  ).padStart(2, '0')}`;
}

export default function App() {
  const [studyState, setStudyState] = usePersistentStudyState();
  const [activeTab, setActiveTab] = useState<AppTab>('explore');
  const [selectedTrack, setSelectedTrack] = useState<ExamTrack>(studyState.targetTrack);
  const [language, setLanguage] = useState<QuizLanguage>(studyState.defaultLanguage);
  const [liveSession, setLiveSession] = useState<QuizSessionState | null>(null);
  const [reviewAttempt, setReviewAttempt] = useState<QuizAttempt | null>(null);
  const [openBook, setOpenBook] = useState<BookItem | null>(null);
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  const showToast = useCallback((message: string) => {
    setToastMessage(message);
  }, []);

  useEffect(() => {
    if (!toastMessage) return;
    const timer = window.setTimeout(() => setToastMessage(null), 2600);
    return () => window.clearTimeout(timer);
  }, [toastMessage]);

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'auto' });
  }, [activeTab, liveSession?.mockId, reviewAttempt?.id]);

  const handleSelectTab = (tab: AppTab) => {
    setLiveSession(null);
    setReviewAttempt(null);
    setActiveTab(tab);
  };

  const handleStartQuiz = (mock: MockTest, useStartIndex = false) => {
    const startIdx = useStartIndex && mock.startIndex ? mock.startIndex : 0;
    const safeIdx = Math.min(startIdx, mock.questions.length - 1);
    const initialVisited = [mock.questions[safeIdx].id];

    const session: QuizSessionState = {
      mockId: mock.id,
      currentIndex: safeIdx,
      answers: {},
      markedIds: [],
      visitedIds: initialVisited,
      secondsRemaining: mock.durationMinutes * 60,
      startedAt: Date.now(),
    };

    setReviewAttempt(null);
    setLiveSession(session);
  };

  const handleResumeSession = () => {
    if (!studyState.activeSession) return;
    setReviewAttempt(null);
    setLiveSession(studyState.activeSession);
  };

  const handleUpdateSession = useCallback((next: QuizSessionState) => {
    setLiveSession(next);
  }, []);

  const handleTickSecond = useCallback(() => {
    setLiveSession((prev) => {
      if (!prev) return null;
      return {
        ...prev,
        secondsRemaining: Math.max(0, prev.secondsRemaining - 1),
      };
    });
  }, []);

  const handleSaveAndExit = (currentSession: QuizSessionState) => {
    setStudyState((prev) => ({
      ...prev,
      activeSession: currentSession,
    }));
    setLiveSession(null);
    showToast('Progress saved — resume anytime from Home Hub.');
  };

  const handleDiscardAndExit = () => {
    setStudyState((prev) => ({
      ...prev,
      activeSession: null,
    }));
    setLiveSession(null);
  };

  const handleSubmitQuiz = useCallback(
    (finalSession: QuizSessionState) => {
      const mock = MOCK_TESTS.find((m) => m.id === finalSession.mockId);
      if (!mock) return;

      let correctCount = 0;
      let incorrectCount = 0;
      for (const q of mock.questions) {
        const chosen = finalSession.answers[q.id];
        if (!chosen) continue;
        if (chosen === q.correctOption) correctCount += 1;
        else incorrectCount += 1;
      }

      const answeredCount = correctCount + incorrectCount;
      const unansweredCount = mock.questions.length - answeredCount;
      const rawScore = correctCount * mock.positiveMarks - incorrectCount * mock.negativeMarks;
      const maxScore = mock.questions.length * mock.positiveMarks;
      const accuracy = answeredCount > 0 ? Math.round((correctCount / answeredCount) * 100) : 0;
      const timeTakenSec = Math.max(
        1,
        mock.durationMinutes * 60 - finalSession.secondsRemaining
      );

      const attempt: QuizAttempt = {
        id: `att-${Date.now()}`,
        mockId: mock.id,
        mockTitle: mock.title,
        examLabel: mock.examLabel,
        completedAt: new Date().toISOString(),
        totalQuestions: mock.questions.length,
        answeredCount,
        correctCount,
        incorrectCount,
        unansweredCount,
        positiveMarks: mock.positiveMarks,
        negativeMarks: mock.negativeMarks,
        score: Number(rawScore.toFixed(2)),
        maxScore: Number(maxScore.toFixed(2)),
        accuracy,
        timeTakenSec,
        answers: { ...finalSession.answers },
        markedIds: [...finalSession.markedIds],
      };

      const today = todayIsoDate();
      setStudyState((prev) => ({
        ...prev,
        streakDays:
          prev.lastCompletedDate === today ? prev.streakDays : prev.streakDays + 1,
        lastCompletedDate: today,
        attempts: [attempt, ...prev.attempts].slice(0, 25),
        activeSession:
          prev.activeSession?.mockId === mock.id ? null : prev.activeSession,
      }));

      setLiveSession(null);
      setReviewAttempt(attempt);
    },
    [setStudyState]
  );

  const handleToggleLanguage = () => {
    setLanguage((prev) => (prev === 'en' ? 'hi' : 'en'));
  };

  const handleSetDefaultLanguage = (lang: QuizLanguage) => {
    setLanguage(lang);
    setStudyState((prev) => ({ ...prev, defaultLanguage: lang }));
    showToast(lang === 'hi' ? 'Default language set to हिंदी' : 'Default language set to English');
  };

  const handleSetTargetTrack = (track: ExamTrack) => {
    setSelectedTrack(track);
    setStudyState((prev) => ({ ...prev, targetTrack: track }));
  };

  const handleToggleBookmark = (questionId: string) => {
    setStudyState((prev) => {
      const exists = prev.bookmarkedIds.includes(questionId);
      const next = exists
        ? prev.bookmarkedIds.filter((id) => id !== questionId)
        : [questionId, ...prev.bookmarkedIds];
      return { ...prev, bookmarkedIds: next };
    });
  };

  const handleToggleDownload = (bookId: string) => {
    setStudyState((prev) => {
      const exists = prev.downloadedBookIds.includes(bookId);
      const next = exists
        ? prev.downloadedBookIds.filter((id) => id !== bookId)
        : [...prev.downloadedBookIds, bookId];
      showToast(exists ? 'Removed from offline shelf.' : 'Saved to offline shelf.');
      return { ...prev, downloadedBookIds: next };
    });
  };

  // Active Full-Screen Live Quiz
  if (liveSession) {
    const activeMock =
      MOCK_TESTS.find((m) => m.id === liveSession.mockId) ?? MOCK_TESTS[0];
    return (
      <>
        <LiveQuiz
          mock={activeMock}
          session={liveSession}
          language={language}
          bookmarkedIds={studyState.bookmarkedIds}
          onToggleLanguage={handleToggleLanguage}
          onToggleBookmark={handleToggleBookmark}
          onUpdateSession={handleUpdateSession}
          onTickSecond={handleTickSecond}
          onSubmitQuiz={handleSubmitQuiz}
          onSaveAndExit={handleSaveAndExit}
          onDiscardAndExit={handleDiscardAndExit}
        />
        {toastMessage && (
          <div className="fixed bottom-20 inset-x-0 z-50 flex justify-center px-4 pointer-events-none">
            <div className="rounded-full bg-on-surface text-surface-card px-4 py-2 font-label text-label-sm">
              {toastMessage}
            </div>
          </div>
        )}
      </>
    );
  }

  // Score Report & Bilingual Answer Review
  if (reviewAttempt) {
    const attemptMock =
      MOCK_TESTS.find((m) => m.id === reviewAttempt.mockId) ?? MOCK_TESTS[0];
    return (
      <QuizResults
        mock={attemptMock}
        attempt={reviewAttempt}
        language={language}
        bookmarkedIds={studyState.bookmarkedIds}
        onToggleLanguage={handleToggleLanguage}
        onToggleBookmark={handleToggleBookmark}
        onRetake={(mock) => handleStartQuiz(mock, false)}
        onBackHome={() => {
          setReviewAttempt(null);
          setActiveTab('explore');
        }}
      />
    );
  }

  // Main Tabbed Study Shell
  return (
    <div className="min-h-screen flex flex-col bg-surface graph-paper-bg relative">
      <Header
        activeTab={activeTab}
        streakDays={studyState.streakDays}
        onSelectTab={handleSelectTab}
        onOpenStreak={() => handleSelectTab('profile')}
      />

      {activeTab === 'explore' && (
        <HomeHub
          books={BOOKS}
          mockTests={MOCK_TESTS}
          selectedTrack={selectedTrack}
          activeSession={studyState.activeSession}
          downloadedBookIds={studyState.downloadedBookIds}
          onSelectTrack={setSelectedTrack}
          onStartQuiz={handleStartQuiz}
          onResumeSession={handleResumeSession}
          onOpenAllBooks={() => handleSelectTab('library')}
          onOpenBook={setOpenBook}
        />
      )}

      {activeTab === 'mocks' && (
        <MockTestsView
          mockTests={MOCK_TESTS}
          attempts={studyState.attempts}
          activeSession={studyState.activeSession}
          selectedTrack={selectedTrack}
          onSelectTrack={setSelectedTrack}
          onStartQuiz={handleStartQuiz}
          onResumeSession={handleResumeSession}
          onReviewAttempt={setReviewAttempt}
        />
      )}

      {activeTab === 'library' && (
        <LibraryView
          books={BOOKS}
          downloadedBookIds={studyState.downloadedBookIds}
          selectedTrack={selectedTrack}
          onSelectTrack={setSelectedTrack}
          onToggleDownload={handleToggleDownload}
          onOpenBook={setOpenBook}
        />
      )}

      {activeTab === 'profile' && (
        <ProfileView
          streakDays={studyState.streakDays}
          targetTrack={studyState.targetTrack}
          defaultLanguage={studyState.defaultLanguage}
          attempts={studyState.attempts}
          bookmarkedIds={studyState.bookmarkedIds}
          mockTests={MOCK_TESTS}
          onChangeTargetTrack={handleSetTargetTrack}
          onChangeLanguage={handleSetDefaultLanguage}
          onRemoveBookmark={handleToggleBookmark}
          onReviewAttempt={setReviewAttempt}
          onClearHistory={() => {
            setStudyState((prev) => ({ ...prev, attempts: [] }));
            showToast('Test history cleared.');
          }}
        />
      )}

      <BottomNav activeTab={activeTab} onSelectTab={handleSelectTab} />

      {openBook && (
        <BookReaderModal
          book={openBook}
          isDownloaded={studyState.downloadedBookIds.includes(openBook.id)}
          onToggleDownload={handleToggleDownload}
          onClose={() => setOpenBook(null)}
        />
      )}

      {toastMessage && (
        <div
          className="fixed bottom-20 lg:bottom-6 inset-x-0 z-50 flex justify-center px-4 pointer-events-none"
          role="status"
          aria-live="polite"
        >
          <div className="rounded-full bg-on-surface text-surface-card px-4 py-2 font-label text-label-sm">
            {toastMessage}
          </div>
        </div>
      )}
    </div>
  );
}
