import { useCallback, useEffect, useState } from 'react';
import { onAuthStateChanged, type User } from 'firebase/auth';
import {
  AlertTriangle,
  BarChart3,
  Brain,
  BrainCircuit,
  CalendarCheck,
  Loader2,
  LogOut,
  RotateCcw,
} from 'lucide-react';
import { AiCoachView } from './components/AiCoachView';
import { BaselineTestModal } from './components/BaselineTestModal';
import { DashboardView } from './components/DashboardView';
import { SpacedReviewView } from './components/SpacedReviewView';
import { TodaySessionView } from './components/TodaySessionView';
import { LogicModule } from './components/modules/LogicModule';
import { MemoryModule } from './components/modules/MemoryModule';
import { ObservationModule } from './components/modules/ObservationModule';
import { PsychologyModule } from './components/modules/PsychologyModule';
import { SpeedModule } from './components/modules/SpeedModule';
import { getMissionForDay } from './data/curriculumCore';
import { getLogicCaseForDay, getPsychologyLessonForDay } from './data/logicAndPsych';
import { getObservationSceneForDay } from './data/observationScenes';
import { auth, logoutUser, signInWithGoogle, testFirestoreConnection } from './lib/firebase';
import {
  enqueueSpacedReviewItem,
  ensureDailySession,
  ensureUserProfile,
  fetchCoachReports,
  fetchDailySessionsHistory,
  fetchSpacedReviewQueue,
  fetchUserAttempts,
  gradeSpacedReviewItem,
  recordModuleAttempt,
  saveBaselineOrRetest,
  saveCoachReport,
  saveNightJournal,
  saveRealLifeMission,
} from './lib/firestoreService';
import {
  type CoachReport,
  type DailySession,
  type SkillKey,
  type SkillRatings,
  type SpacedReviewItem,
  type TrainingAttempt,
  type UserProfile,
  getTodayDateKey,
} from './types/neurocore';

type NavTab = 'today' | 'dashboard' | 'review' | 'coach';
type ActiveModule = 'memory' | 'speed' | 'observation' | 'logic' | 'psychology' | null;

const HERO_IMAGE = '/src/assets/images/hero_neural_crest_1797490165162.jpg';
const EMBLEM_IMAGE = '/src/assets/images/avatar_mentalist_emblem_1797490167045.jpg';

export default function App() {
  const [authReady, setAuthReady] = useState(false);
  const [user, setUser] = useState<User | null>(null);
  const [authError, setAuthError] = useState('');
  const [signingIn, setSigningIn] = useState(false);

  const [loadingData, setLoadingData] = useState(false);
  const [dataError, setDataError] = useState('');
  const [profile, setProfile] = useState<UserProfile | null>(null);
  const [session, setSession] = useState<DailySession | null>(null);
  const [selectedDay, setSelectedDay] = useState<number>(1);
  const [attempts, setAttempts] = useState<TrainingAttempt[]>([]);
  const [sessionsHistory, setSessionsHistory] = useState<DailySession[]>([]);
  const [reviewItems, setReviewItems] = useState<SpacedReviewItem[]>([]);
  const [coachReports, setCoachReports] = useState<CoachReport[]>([]);

  const [activeTab, setActiveTab] = useState<NavTab>('today');
  const [activeModule, setActiveModule] = useState<ActiveModule>(null);
  const [retestModalMode, setRetestModalMode] = useState<'none' | 'baseline' | 'weekly'>('none');
  const [toastMsg, setToastMsg] = useState('');

  useEffect(() => {
    void testFirestoreConnection().then((res) => {
      if (res.offline) {
        setDataError('Firestore client appears offline. Please check network connectivity.');
      }
    });
  }, []);

  const loadUserWorkspace = useCallback(async (firebaseUser: User) => {
    setLoadingData(true);
    setDataError('');
    try {
      const userProfile = await ensureUserProfile(firebaseUser);
      const todayKey = getTodayDateKey();
      const dayNum = Math.min(30, Math.max(1, userProfile.currentDayNumber || 1));
      const mission = getMissionForDay(dayNum);

      const [todaySession, userAttempts, history, queue, reports] = await Promise.all([
        ensureDailySession(firebaseUser.uid, todayKey, dayNum, mission.instruction),
        fetchUserAttempts(firebaseUser.uid),
        fetchDailySessionsHistory(firebaseUser.uid),
        fetchSpacedReviewQueue(firebaseUser.uid),
        fetchCoachReports(firebaseUser.uid),
      ]);

      setProfile(userProfile);
      setSession(todaySession);
      setSelectedDay(todaySession.dayNumber);
      setAttempts(userAttempts);
      setSessionsHistory(history);
      setReviewItems(queue);
      setCoachReports(reports);

      if (!userProfile.baselineCompleted) {
        setRetestModalMode('baseline');
      }
    } catch (err) {
      setDataError(err instanceof Error ? err.message : 'Failed to load profile from Firestore.');
    } finally {
      setLoadingData(false);
    }
  }, []);

  useEffect(() => {
    const unsub = onAuthStateChanged(auth, (u) => {
      setUser(u);
      setAuthReady(true);
      if (u) {
        void loadUserWorkspace(u);
      } else {
        setProfile(null);
        setSession(null);
        setAttempts([]);
        setSessionsHistory([]);
        setReviewItems([]);
        setCoachReports([]);
        setActiveModule(null);
        setRetestModalMode('none');
      }
    });
    return unsub;
  }, [loadUserWorkspace]);

  function showToast(msg: string) {
    setToastMsg(msg);
    window.setTimeout(() => {
      setToastMsg((curr) => (curr === msg ? '' : curr));
    }, 4000);
  }

  async function handleGoogleSignIn() {
    if (signingIn) return;
    setSigningIn(true);
    setAuthError('');
    try {
      await signInWithGoogle();
    } catch (err) {
      setAuthError(err instanceof Error ? err.message : 'Google Sign-In failed. Please try again.');
    } finally {
      setSigningIn(false);
    }
  }

  async function handleSignOut() {
    await logoutUser();
  }

  async function refreshSecondaryLists(uid: string) {
    const [userAttempts, history, queue] = await Promise.all([
      fetchUserAttempts(uid),
      fetchDailySessionsHistory(uid),
      fetchSpacedReviewQueue(uid),
    ]);
    setAttempts(userAttempts);
    setSessionsHistory(history);
    setReviewItems(queue);
  }

  async function handleCoreModuleComplete(
    skill: SkillKey,
    result: {
      score: number;
      correctCount: number;
      totalQuestions: number;
      timeTakenSec: number;
      wrongItemIds: string[];
      details: string;
    },
  ) {
    if (!profile || !session) return;
    const { updatedProfile, updatedSession, streakIncremented } = await recordModuleAttempt({
      profile,
      session,
      skill,
      moduleId: `${skill}_day_${selectedDay}`,
      attemptType: 'daily_module',
      ...result,
    });

    // Queue wrong Observation or Logic questions into Spaced Review automatically
    if (result.wrongItemIds.length > 0 && (skill === 'observation' || skill === 'logic')) {
      const questions =
        skill === 'observation'
          ? getObservationSceneForDay(selectedDay).questions
          : getLogicCaseForDay(selectedDay).questions;

      for (const wrongId of result.wrongItemIds) {
        const matched = questions.find((q) => q.id === wrongId);
        if (matched) {
          await enqueueSpacedReviewItem({
            userId: profile.uid,
            itemId: `wrong_${matched.id}`,
            category: 'wrong_answer',
            title: `${skill === 'observation' ? 'Observation' : 'Logic'} · Day ${selectedDay}`,
            prompt: matched.prompt,
            options: matched.options,
            correctIndex: matched.correctIndex,
            explanation: matched.explanation,
            dueInDays: 1,
          });
        }
      }
    }

    setProfile(updatedProfile);
    setSession(updatedSession);
    await refreshSecondaryLists(profile.uid);

    if (streakIncremented) {
      showToast(`Day complete! Streak increased to ${updatedProfile.streak} days.`);
    }
  }

  async function handlePsychologyComplete(result: {
    score: number;
    correctCount: number;
    totalQuestions: number;
    timeTakenSec: number;
    wrongItemIds: string[];
    details: string;
    lesson: ReturnType<typeof getPsychologyLessonForDay>;
    wasCorrect: boolean;
  }) {
    if (!profile || !session) return;
    const { updatedProfile, updatedSession, streakIncremented } = await recordModuleAttempt({
      profile,
      session,
      skill: 'psychology',
      moduleId: `psychology_day_${selectedDay}`,
      attemptType: 'daily_module',
      score: result.score,
      correctCount: result.correctCount,
      totalQuestions: result.totalQuestions,
      timeTakenSec: result.timeTakenSec,
      wrongItemIds: result.wrongItemIds,
      details: result.details,
    });

    await enqueueSpacedReviewItem({
      userId: profile.uid,
      itemId: `psych_day_${selectedDay}`,
      category: 'psychology_lesson',
      title: `${result.lesson.topic} · ${result.lesson.title}`,
      prompt: result.lesson.scenarioPrompt,
      options: result.lesson.options,
      correctIndex: result.lesson.correctIndex,
      explanation: `${result.lesson.clueNotProofReminder} ${result.lesson.explanation}`,
      dueInDays: result.wasCorrect ? 3 : 1,
    });

    setProfile(updatedProfile);
    setSession(updatedSession);
    await refreshSecondaryLists(profile.uid);

    if (streakIncremented) {
      showToast(`Psychology unlocked & Day complete! Streak: ${updatedProfile.streak} days.`);
    }
  }

  async function handleBaselineComplete(result: {
    skillScores: SkillRatings;
    totalCorrect: number;
    totalQuestions: number;
    timeTakenSec: number;
  }) {
    if (!profile) return;
    const isWeekly = retestModalMode === 'weekly';
    const updated = await saveBaselineOrRetest({
      profile,
      isWeeklyRetest: isWeekly,
      ...result,
    });
    setProfile(updated);
    setRetestModalMode('none');
    await refreshSecondaryLists(profile.uid);
    showToast(isWeekly ? 'Weekly retest saved & levels recalibrated.' : 'Baseline complete! Your adaptive training is ready.');
  }

  async function handleSaveMission(note: string) {
    if (!profile || !session) return;
    const updated = await saveRealLifeMission(profile.uid, session, note);
    setSession(updated);
    await refreshSecondaryLists(profile.uid);
    showToast('Real-life mission saved.');
  }

  async function handleSaveJournal(events: string, detail: string, clarity: number) {
    if (!profile || !session) return;
    const updated = await saveNightJournal(profile.uid, session, events, detail, clarity);
    setSession(updated);
    await refreshSecondaryLists(profile.uid);
    showToast('Night memory recall journal saved.');
  }

  async function handleGradeReview(item: SpacedReviewItem, wasCorrect: boolean) {
    if (!profile || !session) return;
    const updatedItem = await gradeSpacedReviewItem(profile.uid, item, wasCorrect);
    setReviewItems((prev) => prev.map((it) => (it.itemId === updatedItem.itemId ? updatedItem : it)));
    await recordModuleAttempt({
      profile,
      session,
      skill: item.category === 'psychology_lesson' ? 'psychology' : 'logic',
      moduleId: `review_${item.itemId}`,
      attemptType: 'spaced_review',
      score: wasCorrect ? 100 : 30,
      correctCount: wasCorrect ? 1 : 0,
      totalQuestions: 1,
      timeTakenSec: 15,
      wrongItemIds: wasCorrect ? [] : [item.itemId],
      details: `Spaced Review: ${item.title}`,
    });
    await refreshSecondaryLists(profile.uid);
  }

  async function handleSaveCoachReport(report: Omit<CoachReport, 'id' | 'userId' | 'createdAt'>) {
    if (!profile) return;
    const saved = await saveCoachReport(profile.uid, report);
    setCoachReports((prev) => [saved, ...prev]);
    showToast('Weekly AI Coach report saved.');
  }

  if (!authReady) {
    return (
      <div className="min-h-screen bg-[#090C12] flex items-center justify-center p-6">
        <div className="flex items-center gap-3 text-slate-300">
          <Loader2 className="w-5 h-5 animate-spin text-cyan-400" />
          <span className="text-sm font-medium">Loading NeuroCore...</span>
        </div>
      </div>
    );
  }

  if (!user) {
    return (
      <div className="min-h-screen bg-[#090C12] text-slate-100 flex flex-col">
        <header className="w-full max-w-6xl mx-auto px-6 py-5 flex items-center justify-between gap-8 border-b border-slate-800/80">
          <span className="font-display text-xl font-bold tracking-tight text-slate-100 whitespace-nowrap shrink-0">
            NeuroCore
          </span>
          <span className="hidden sm:inline text-xs text-slate-400 whitespace-nowrap shrink-0">
            Cognitive &amp; Observation Training System
          </span>
          <button
            type="button"
            disabled={signingIn}
            onClick={handleGoogleSignIn}
            className="min-h-[44px] px-4 py-2 rounded-xl bg-cyan-500 text-slate-950 font-semibold text-sm hover:bg-cyan-400 disabled:opacity-50 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
          >
            {signingIn ? 'Signing In...' : 'Sign In'}
          </button>
        </header>

        <main className="flex-1 w-full max-w-6xl mx-auto px-6 py-10 lg:py-16 grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
          <div className="lg:col-span-6 flex flex-col justify-center space-y-6">
            <p className="text-xs text-cyan-400 font-semibold">30-Day Hinglish Cognitive Protocol</p>
            <h1 className="text-3xl sm:text-5xl font-bold text-slate-100 leading-tight text-balance">
              Sharpen Memory, Speed, Observation &amp; Human Insight
            </h1>
            <p className="text-base text-slate-300 leading-relaxed max-w-xl">
              Roz 25–30 minute ke structured drills: Memory Palace, Timed Speed Math, 30-second Visual Scene Recall, Logic Deduction Cases, aur compulsory Human Psychology training.
            </p>

            {authError && (
              <div className="p-3.5 rounded-xl bg-rose-500/10 border border-rose-500/40 text-sm text-rose-200">
                {authError}
              </div>
            )}

            <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-4 pt-2">
              <button
                type="button"
                disabled={signingIn}
                onClick={handleGoogleSignIn}
                className="min-h-[50px] px-6 py-3.5 rounded-xl bg-cyan-500 text-slate-950 font-bold text-sm hover:bg-cyan-400 disabled:opacity-50 transition-colors inline-flex items-center justify-center gap-2.5 cursor-pointer"
              >
                <Brain className="w-5 h-5" />
                {signingIn ? 'Connecting Google Account...' : 'Continue with Google'}
              </button>
              <span className="text-xs text-slate-400">
                Private Cloud Firestore sync · Baseline test on first login
              </span>
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-3 gap-3 pt-4 border-t border-slate-800/80 text-xs text-slate-300">
              <div>
                <p className="font-semibold text-slate-100">5 Core Pillars</p>
                <p className="text-slate-400 mt-0.5">Memory · Speed · Observation · Logic · Psychology</p>
              </div>
              <div>
                <p className="font-semibold text-slate-100">Clues, Not Proof</p>
                <p className="text-slate-400 mt-0.5">Grounded behavioral calibration</p>
              </div>
              <div>
                <p className="font-semibold text-slate-100">Gemini AI Coach</p>
                <p className="text-slate-400 mt-0.5">Weekly weak-area focus plan</p>
              </div>
            </div>
          </div>

          <div className="lg:col-span-6 flex">
            <div className="relative w-full min-h-[280px] rounded-2xl overflow-hidden border border-slate-800 bg-[#131924]">
              <img
                src={HERO_IMAGE}
                alt="NeuroCore precision optical prism laboratory render"
                referrerPolicy="no-referrer"
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#090C12] via-transparent to-transparent" />
              <div className="absolute bottom-5 left-5 right-5 flex items-center gap-3.5 bg-[#090C12]/85 backdrop-blur-md border border-slate-800 rounded-xl p-3.5">
                <img
                  src={EMBLEM_IMAGE}
                  alt="NeuroCore Mentalist Emblem"
                  referrerPolicy="no-referrer"
                  className="w-11 h-11 rounded-lg object-cover shrink-0"
                />
                <div className="min-w-0">
                  <p className="text-sm font-semibold text-slate-100 truncate">Beginner to Mentalist Progression</p>
                  <p className="text-xs text-slate-400 truncate">
                    30 seeded days · Adaptive difficulty · Night recall journal
                  </p>
                </div>
              </div>
            </div>
          </div>
        </main>
      </div>
    );
  }

  const dueCount = reviewItems.filter((it) => it.nextReviewDate <= getTodayDateKey()).length;

  return (
    <div className="min-h-screen bg-[#090C12] text-slate-100 pb-24 md:pb-12">
      {/* Top Bar Contract: 3 zones */}
      <header className="sticky top-0 z-30 bg-[#090C12]/90 backdrop-blur-md border-b border-slate-800/80">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 h-14 flex items-center justify-between gap-8">
          <button
            type="button"
            onClick={() => {
              setActiveModule(null);
              setActiveTab('today');
            }}
            className="font-display text-lg font-bold tracking-tight text-slate-100 whitespace-nowrap shrink-0 cursor-pointer"
          >
            NeuroCore
          </button>

          <nav className="hidden md:flex items-center gap-6 text-sm font-medium">
            {(
              [
                { id: 'today', label: 'Today' },
                { id: 'dashboard', label: 'Dashboard' },
                { id: 'review', label: `Review${dueCount > 0 ? ` (${dueCount})` : ''}` },
                { id: 'coach', label: 'AI Coach' },
              ] as const
            ).map((nav) => (
              <button
                key={nav.id}
                type="button"
                onClick={() => {
                  setActiveModule(null);
                  setActiveTab(nav.id);
                }}
                className={`whitespace-nowrap shrink-0 py-1 transition-colors cursor-pointer ${
                  activeTab === nav.id
                    ? 'text-cyan-300 border-b-2 border-cyan-400'
                    : 'text-slate-400 hover:text-slate-100'
                }`}
              >
                {nav.label}
              </button>
            ))}
          </nav>

          <div className="flex items-center gap-3 shrink-0">
            <button
              type="button"
              onClick={handleSignOut}
              className="min-h-[40px] px-3.5 py-1.5 rounded-xl bg-[#131924] border border-slate-800 hover:border-slate-700 text-xs font-medium text-slate-200 inline-flex items-center gap-2 whitespace-nowrap shrink-0 cursor-pointer"
            >
              <LogOut className="w-3.5 h-3.5" />
              <span>Sign Out</span>
            </button>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-6xl mx-auto px-4 sm:px-6 py-6 sm:py-8 space-y-6">
        {toastMsg && (
          <div className="bg-emerald-500/15 border border-emerald-500/40 text-emerald-200 text-sm px-4 py-3 rounded-xl">
            {toastMsg}
          </div>
        )}

        {dataError && (
          <div className="bg-rose-500/10 border border-rose-500/40 text-rose-200 text-sm px-4 py-3 rounded-xl flex items-start gap-2.5">
            <AlertTriangle className="w-5 h-5 text-rose-400 shrink-0 mt-0.5" />
            <span>{dataError}</span>
          </div>
        )}

        {loadingData || !profile || !session ? (
          <div className="space-y-4 py-12">
            <div className="h-32 rounded-2xl bg-[#131924] border border-slate-800 animate-pulse" />
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div className="h-44 rounded-2xl bg-[#131924] border border-slate-800 animate-pulse" />
              <div className="h-44 rounded-2xl bg-[#131924] border border-slate-800 animate-pulse" />
              <div className="h-44 rounded-2xl bg-[#131924] border border-slate-800 animate-pulse" />
            </div>
          </div>
        ) : activeModule === 'memory' ? (
          <MemoryModule
            dayNumber={selectedDay}
            difficulty={profile.difficultyLevels.memory}
            onComplete={(res) => handleCoreModuleComplete('memory', res)}
            onCancel={() => setActiveModule(null)}
          />
        ) : activeModule === 'speed' ? (
          <SpeedModule
            dayNumber={selectedDay}
            difficulty={profile.difficultyLevels.speed}
            onComplete={(res) => handleCoreModuleComplete('speed', res)}
            onCancel={() => setActiveModule(null)}
          />
        ) : activeModule === 'observation' ? (
          <ObservationModule
            dayNumber={selectedDay}
            onComplete={(res) => handleCoreModuleComplete('observation', res)}
            onCancel={() => setActiveModule(null)}
          />
        ) : activeModule === 'logic' ? (
          <LogicModule
            dayNumber={selectedDay}
            onComplete={(res) => handleCoreModuleComplete('logic', res)}
            onCancel={() => setActiveModule(null)}
          />
        ) : activeModule === 'psychology' ? (
          <PsychologyModule
            dayNumber={selectedDay}
            onComplete={handlePsychologyComplete}
            onCancel={() => setActiveModule(null)}
          />
        ) : activeTab === 'today' ? (
          <TodaySessionView
            profile={profile}
            session={session}
            selectedDay={selectedDay}
            onChangeDay={setSelectedDay}
            onLaunchModule={(m) => setActiveModule(m)}
            onSaveMission={handleSaveMission}
            onSaveJournal={handleSaveJournal}
          />
        ) : activeTab === 'dashboard' ? (
          <DashboardView
            profile={profile}
            attempts={attempts}
            sessionsHistory={sessionsHistory}
            onStartWeeklyRetest={() => setRetestModalMode('weekly')}
          />
        ) : activeTab === 'review' ? (
          <SpacedReviewView items={reviewItems} onGradeItem={handleGradeReview} />
        ) : (
          <AiCoachView
            profile={profile}
            attempts={attempts}
            sessionsHistory={sessionsHistory}
            reports={coachReports}
            onSaveReport={handleSaveCoachReport}
          />
        )}
      </main>

      {/* Mobile Bottom Navigation (4 destinations, 44px+ hitboxes, <= 15% aggregate height) */}
      <nav className="md:hidden fixed bottom-0 inset-x-0 z-40 h-16 bg-[#090C12]/95 backdrop-blur-md border-t border-slate-800 grid grid-cols-4 items-center">
        {(
          [
            { id: 'today', label: 'Today', icon: CalendarCheck },
            { id: 'dashboard', label: 'Stats', icon: BarChart3 },
            { id: 'review', label: 'Review', icon: RotateCcw },
            { id: 'coach', label: 'Coach', icon: BrainCircuit },
          ] as const
        ).map((tab) => {
          const Icon = tab.icon;
          const active = activeTab === tab.id && !activeModule;
          return (
            <button
              key={tab.id}
              type="button"
              onClick={() => {
                setActiveModule(null);
                setActiveTab(tab.id);
              }}
              className={`min-h-[44px] flex flex-col items-center justify-center gap-1 text-[11px] font-medium cursor-pointer ${
                active ? 'text-cyan-300' : 'text-slate-400'
              }`}
            >
              <Icon className="w-5 h-5" />
              <span>{tab.label}</span>
            </button>
          );
        })}
      </nav>

      {retestModalMode !== 'none' && (
        <BaselineTestModal
          isWeeklyRetest={retestModalMode === 'weekly'}
          canDismiss={retestModalMode === 'weekly' || Boolean(profile?.baselineCompleted)}
          onClose={() => setRetestModalMode('none')}
          onComplete={handleBaselineComplete}
        />
      )}
    </div>
  );
}
