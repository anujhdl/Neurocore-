import { useEffect, useMemo, useState } from 'react';
import {
  BookOpen,
  Brain,
  CheckCircle2,
  Compass,
  Eye,
  Flame,
  Lock,
  Moon,
  Scale,
  UserCheck,
  Zap,
} from 'lucide-react';
import { getMissionForDay, getNightJournalPromptForDay } from '../data/curriculumCore';
import type { DailySession, ModuleKey, UserProfile } from '../types/neurocore';

interface TodaySessionViewProps {
  profile: UserProfile;
  session: DailySession;
  selectedDay: number;
  onChangeDay: (day: number) => void;
  onLaunchModule: (module: 'memory' | 'speed' | 'observation' | 'logic' | 'psychology') => void;
  onSaveMission: (note: string) => Promise<void>;
  onSaveJournal: (events: string, detail: string, clarity: number) => Promise<void>;
}

export function TodaySessionView({
  profile,
  session,
  selectedDay,
  onChangeDay,
  onLaunchModule,
  onSaveMission,
  onSaveJournal,
}: TodaySessionViewProps) {
  const mission = useMemo(() => getMissionForDay(selectedDay), [selectedDay]);
  const journalPrompt = useMemo(() => getNightJournalPromptForDay(selectedDay), [selectedDay]);

  const [missionOpen, setMissionOpen] = useState(false);
  const [missionNote, setMissionNote] = useState(session.missionNote || '');
  const [savingMission, setSavingMission] = useState(false);
  const [missionSavedMsg, setMissionSavedMsg] = useState('');

  const [journalOpen, setJournalOpen] = useState(false);
  const [journalEvents, setJournalEvents] = useState(session.journalRecalledEvents || '');
  const [journalDetail, setJournalDetail] = useState(session.journalObservationDetail || '');
  const [journalClarity, setJournalClarity] = useState(session.journalClarityRating || 3);
  const [savingJournal, setSavingJournal] = useState(false);
  const [journalSavedMsg, setJournalSavedMsg] = useState('');

  useEffect(() => {
    setMissionNote(session.missionNote || '');
    setJournalEvents(session.journalRecalledEvents || '');
    setJournalDetail(session.journalObservationDetail || '');
    setJournalClarity(session.journalClarityRating || 3);
  }, [
    session.dateKey,
    session.missionNote,
    session.journalRecalledEvents,
    session.journalObservationDetail,
    session.journalClarityRating,
  ]);

  const completed = new Set<ModuleKey>(session.completedModules);
  const coreDoneCount = (['memory', 'speed', 'observation', 'logic', 'psychology'] as const).filter((k) =>
    completed.has(k),
  ).length;

  const coreCards: Array<{
    key: 'memory' | 'speed' | 'observation' | 'logic' | 'psychology';
    title: string;
    subtitle: string;
    duration: string;
    level: number;
    icon: typeof Brain;
    compulsory?: boolean;
  }> = [
    {
      key: 'memory',
      title: 'Memory Trainer',
      subtitle: 'Memory palace loci, number sequence aur word-pair recall',
      duration: '5 min',
      level: profile.difficultyLevels.memory,
      icon: Brain,
    },
    {
      key: 'speed',
      title: 'Speed & Reflex',
      subtitle: 'Timed mental maths, neural reaction tap aur pattern sequence',
      duration: '5 min',
      level: profile.difficultyLevels.speed,
      icon: Zap,
    },
    {
      key: 'observation',
      title: '30s Visual Observation',
      subtitle: 'Detailed scene 30s scan karo, hide hone par recall karo',
      duration: '5 min',
      level: profile.difficultyLevels.observation,
      icon: Eye,
    },
    {
      key: 'logic',
      title: 'Logic Deduction Case',
      subtitle: 'Clue elimination mysteries aur sharp reasoning puzzles',
      duration: '5 min',
      level: profile.difficultyLevels.logic,
      icon: Scale,
    },
    {
      key: 'psychology',
      title: 'Human Psychology',
      subtitle: 'Biases, body language clues (not proof), listening aur scenario quiz',
      duration: '5 min',
      level: profile.difficultyLevels.psychology,
      icon: UserCheck,
      compulsory: true,
    },
  ];

  async function handleMissionSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!missionNote.trim() || savingMission) return;
    setSavingMission(true);
    setMissionSavedMsg('');
    try {
      await onSaveMission(missionNote);
      setMissionSavedMsg('Mission log Firestore mein save ho gaya.');
      setMissionOpen(false);
    } finally {
      setSavingMission(false);
    }
  }

  async function handleJournalSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!journalEvents.trim() || savingJournal) return;
    setSavingJournal(true);
    setJournalSavedMsg('');
    try {
      await onSaveJournal(journalEvents, journalDetail, journalClarity);
      setJournalSavedMsg('Night Recall Journal save ho gaya.');
      setJournalOpen(false);
    } finally {
      setSavingJournal(false);
    }
  }

  return (
    <div className="space-y-6">
      {/* Hero Summary Row */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-stretch">
        <div className="lg:col-span-8 bg-[#131924] border border-slate-800 rounded-2xl p-5 sm:p-6 flex flex-col justify-between gap-4">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div>
              <p className="text-xs text-cyan-400 font-medium">
                Day {selectedDay} of 30 · 25–30 Min Daily Protocol
              </p>
              <h1 className="text-2xl sm:text-3xl font-bold text-slate-100 mt-1 text-balance">
                Train Perception, Speed &amp; Human Insight
              </h1>
            </div>
            <div className="flex items-center gap-2">
              <label htmlFor="day-selector" className="text-xs text-slate-400">
                Curriculum Day
              </label>
              <select
                id="day-selector"
                value={selectedDay}
                onChange={(e) => onChangeDay(Number(e.target.value))}
                className="min-h-[40px] px-3 py-1.5 rounded-xl bg-[#0D111A] border border-slate-700 text-sm font-mono text-slate-100 focus:outline-none focus:border-cyan-400 cursor-pointer"
              >
                {Array.from({ length: 30 }, (_, i) => i + 1).map((d) => (
                  <option key={d} value={d}>
                    Day {d}
                  </option>
                ))}
              </select>
            </div>
          </div>

          <p className="text-sm text-slate-300 leading-relaxed max-w-2xl">
            Roz ke 5 core drills complete karo. <strong className="text-slate-100">Human Psychology compulsory hai</strong> — bina iske din complete nahi maana jayega aur streak count nahi hogi.
          </p>

          <div className="space-y-2">
            <div className="flex items-center justify-between text-xs text-slate-400">
              <span>Core Session Progress</span>
              <span className="font-mono tabular-nums text-slate-200">{coreDoneCount} / 5 Core Modules</span>
            </div>
            <div className="w-full h-2 rounded-full bg-[#090C12] overflow-hidden border border-slate-800">
              <div
                className="h-full bg-cyan-400 transition-all duration-300"
                style={{ width: `${(coreDoneCount / 5) * 100}%` }}
              />
            </div>
          </div>
        </div>

        {/* Streak & Compulsory Psychology Gate Card */}
        <div className="lg:col-span-4 bg-[#131924] border border-slate-800 rounded-2xl p-5 sm:p-6 flex flex-col justify-between gap-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2.5">
              <Flame className={`w-6 h-6 ${session.dayCompleted ? 'text-amber-400' : 'text-slate-500'}`} />
              <div>
                <p className="text-xs text-slate-400">Active Streak</p>
                <p className="font-mono text-2xl font-bold text-slate-100 tabular-nums">
                  {profile.streak} {profile.streak === 1 ? 'Day' : 'Days'}
                </p>
              </div>
            </div>
            <div className="text-right">
              <p className="text-xs text-slate-400">Rank</p>
              <p className="text-sm font-semibold text-cyan-300">{profile.level}</p>
            </div>
          </div>

          <div className="p-3.5 rounded-xl bg-[#0D111A] border border-slate-800 space-y-1.5">
            <div className="flex items-center gap-2 text-xs font-semibold">
              {session.dayCompleted ? (
                <>
                  <CheckCircle2 className="w-4 h-4 text-emerald-400" />
                  <span className="text-emerald-300">Day Completed · Streak Secured</span>
                </>
              ) : session.psychologyDone ? (
                <>
                  <CheckCircle2 className="w-4 h-4 text-cyan-400" />
                  <span className="text-cyan-300">Psychology Unlocked · Finish Remaining Drills</span>
                </>
              ) : (
                <>
                  <Lock className="w-4 h-4 text-amber-400" />
                  <span className="text-amber-300">Psychology Required to Unlock Streak</span>
                </>
              )}
            </div>
            <p className="text-xs text-slate-400 leading-relaxed">
              {session.dayCompleted
                ? 'Aaj ke sabhi 5 modules aur Psychology check complete ho chuke hain.'
                : 'Aaj ka streak count hone ke liye 5 core modules + Psychology quiz complete karna zaroori hai.'}
            </p>
          </div>
        </div>
      </div>

      {/* 5 Core Training Modules */}
      <div className="space-y-3">
        <div className="flex items-center justify-between">
          <h2 className="text-lg font-bold text-slate-100">01. Core Cognitive Drills</h2>
          <span className="text-xs text-slate-400">Adaptive Difficulty · Auto-saved</span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {coreCards.map((card) => {
            const Icon = card.icon;
            const isDone = completed.has(card.key);
            return (
              <div
                key={card.key}
                className={`bg-[#131924] border rounded-2xl p-5 flex flex-col justify-between gap-4 transition-colors ${
                  card.compulsory && !isDone
                    ? 'border-amber-500/40'
                    : isDone
                      ? 'border-emerald-500/35'
                      : 'border-slate-800'
                }`}
              >
                <div className="space-y-3">
                  <div className="flex items-center justify-between gap-2">
                    <div className="flex items-center gap-2.5">
                      <div className="w-9 h-9 rounded-xl bg-[#0D111A] border border-slate-800 flex items-center justify-center text-cyan-400">
                        <Icon className="w-4 h-4" />
                      </div>
                      <div>
                        <h3 className="text-base font-semibold text-slate-100">{card.title}</h3>
                        <p className="text-xs text-slate-400">
                          {card.duration} · Level {card.level}
                          {card.compulsory ? ' · Compulsory' : ''}
                        </p>
                      </div>
                    </div>
                    {isDone && <CheckCircle2 className="w-5 h-5 text-emerald-400 shrink-0" />}
                  </div>
                  <p className="text-sm text-slate-300 leading-relaxed">{card.subtitle}</p>
                </div>

                <button
                  type="button"
                  onClick={() => onLaunchModule(card.key)}
                  className={`w-full min-h-[44px] px-4 py-2.5 rounded-xl text-sm font-semibold transition-colors cursor-pointer ${
                    isDone
                      ? 'bg-[#0D111A] border border-slate-700 text-slate-200 hover:border-cyan-400'
                      : 'bg-cyan-500 text-slate-950 hover:bg-cyan-400'
                  }`}
                >
                  {isDone ? 'Practice Again' : 'Start Module'}
                </button>
              </div>
            );
          })}
        </div>
      </div>

      {/* Real-Life Mission & Night Recall Journal */}
      <div className="space-y-3">
        <h2 className="text-lg font-bold text-slate-100">02. Real-World Practice &amp; Night Recall</h2>
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
          {/* Mission Card */}
          <div className="bg-[#131924] border border-slate-800 rounded-2xl p-5 space-y-4">
            <div className="flex items-start justify-between gap-3">
              <div className="flex items-center gap-2.5">
                <div className="w-9 h-9 rounded-xl bg-[#0D111A] border border-slate-800 flex items-center justify-center text-cyan-400">
                  <Compass className="w-4 h-4" />
                </div>
                <div>
                  <h3 className="text-base font-semibold text-slate-100">Real-Life Mission: {mission.title}</h3>
                  <p className="text-xs text-slate-400">
                    {session.missionDone ? 'Logged today' : 'Field observation task'}
                  </p>
                </div>
              </div>
              {session.missionDone && <CheckCircle2 className="w-5 h-5 text-emerald-400 shrink-0" />}
            </div>

            <p className="text-sm text-slate-300 leading-relaxed">{mission.instruction}</p>

            {missionSavedMsg && <p className="text-xs text-emerald-400">{missionSavedMsg}</p>}

            {!missionOpen ? (
              <div className="space-y-3">
                {session.missionNote && (
                  <p className="text-xs text-slate-300 bg-[#0D111A] border border-slate-800 rounded-xl p-3">
                    Saved Note: {session.missionNote}
                  </p>
                )}
                <button
                  type="button"
                  onClick={() => setMissionOpen(true)}
                  className="w-full sm:w-auto min-h-[44px] px-5 py-2.5 rounded-xl bg-[#0D111A] border border-slate-700 hover:border-cyan-400 text-sm font-medium text-slate-100 transition-colors cursor-pointer"
                >
                  {session.missionDone ? 'Update Field Observation' : 'Log Field Observation'}
                </button>
              </div>
            ) : (
              <form onSubmit={handleMissionSubmit} className="space-y-3">
                <label htmlFor="mission-note" className="block text-xs text-slate-400">
                  {mission.eveningCheckPrompt}
                </label>
                <textarea
                  id="mission-note"
                  rows={3}
                  value={missionNote}
                  onChange={(e) => setMissionNote(e.target.value)}
                  placeholder="Example: Wall clock par 4:10 tha, desk par 2 red pens the, window half open thi..."
                  className="w-full rounded-xl bg-[#090C12] border border-slate-700 p-3 text-sm text-slate-100 focus:outline-none focus:border-cyan-400"
                  required
                />
                <div className="flex items-center gap-2">
                  <button
                    type="submit"
                    disabled={savingMission}
                    className="min-h-[44px] px-5 py-2 rounded-xl bg-cyan-500 text-slate-950 font-semibold text-sm hover:bg-cyan-400 disabled:opacity-50 cursor-pointer"
                  >
                    {savingMission ? 'Saving...' : 'Save Mission'}
                  </button>
                  <button
                    type="button"
                    onClick={() => setMissionOpen(false)}
                    className="min-h-[44px] px-4 py-2 rounded-xl border border-slate-700 text-sm text-slate-300 cursor-pointer"
                  >
                    Cancel
                  </button>
                </div>
              </form>
            )}
          </div>

          {/* Night Journal Card */}
          <div className="bg-[#131924] border border-slate-800 rounded-2xl p-5 space-y-4">
            <div className="flex items-start justify-between gap-3">
              <div className="flex items-center gap-2.5">
                <div className="w-9 h-9 rounded-xl bg-[#0D111A] border border-slate-800 flex items-center justify-center text-cyan-400">
                  <Moon className="w-4 h-4" />
                </div>
                <div>
                  <h3 className="text-base font-semibold text-slate-100">Night Memory Recall Journal</h3>
                  <p className="text-xs text-slate-400">
                    {session.journalDone ? `Saved · Clarity ${session.journalClarityRating}/5` : 'Recall your day before sleep'}
                  </p>
                </div>
              </div>
              {session.journalDone && <CheckCircle2 className="w-5 h-5 text-emerald-400 shrink-0" />}
            </div>

            <p className="text-sm text-slate-300 leading-relaxed">{journalPrompt}</p>

            {journalSavedMsg && <p className="text-xs text-emerald-400">{journalSavedMsg}</p>}

            {!journalOpen ? (
              <div className="space-y-3">
                {session.journalRecalledEvents && (
                  <p className="text-xs text-slate-300 bg-[#0D111A] border border-slate-800 rounded-xl p-3 line-clamp-3">
                    {session.journalRecalledEvents}
                  </p>
                )}
                <button
                  type="button"
                  onClick={() => setJournalOpen(true)}
                  className="w-full sm:w-auto min-h-[44px] px-5 py-2.5 rounded-xl bg-[#0D111A] border border-slate-700 hover:border-cyan-400 text-sm font-medium text-slate-100 transition-colors cursor-pointer inline-flex items-center gap-2"
                >
                  <BookOpen className="w-4 h-4" />
                  {session.journalDone ? 'Edit Night Journal' : 'Write Night Recall'}
                </button>
              </div>
            ) : (
              <form onSubmit={handleJournalSubmit} className="space-y-3">
                <div>
                  <label htmlFor="journal-events" className="block text-xs text-slate-400 mb-1">
                    Aaj ke events memory se recall karke likho:
                  </label>
                  <textarea
                    id="journal-events"
                    rows={3}
                    value={journalEvents}
                    onChange={(e) => setJournalEvents(e.target.value)}
                    placeholder="Subah se raat tak ke key moments aur sequence..."
                    className="w-full rounded-xl bg-[#090C12] border border-slate-700 p-3 text-sm text-slate-100 focus:outline-none focus:border-cyan-400"
                    required
                  />
                </div>
                <div>
                  <label htmlFor="journal-detail" className="block text-xs text-slate-400 mb-1">
                    Ek sharp observation / psychology clue jo aaj notice kiya:
                  </label>
                  <input
                    id="journal-detail"
                    type="text"
                    value={journalDetail}
                    onChange={(e) => setJournalDetail(e.target.value)}
                    placeholder="Optional detail..."
                    className="w-full min-h-[44px] rounded-xl bg-[#090C12] border border-slate-700 px-3 py-2 text-sm text-slate-100 focus:outline-none focus:border-cyan-400"
                  />
                </div>
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <div className="flex items-center gap-2">
                    <span className="text-xs text-slate-400">Recall Clarity:</span>
                    {[1, 2, 3, 4, 5].map((rating) => (
                      <button
                        key={rating}
                        type="button"
                        onClick={() => setJournalClarity(rating)}
                        className={`w-9 h-9 rounded-lg font-mono text-xs font-semibold border cursor-pointer ${
                          journalClarity === rating
                            ? 'bg-cyan-500 text-slate-950 border-cyan-400'
                            : 'bg-[#090C12] text-slate-300 border-slate-700'
                        }`}
                      >
                        {rating}
                      </button>
                    ))}
                  </div>
                  <div className="flex items-center gap-2">
                    <button
                      type="submit"
                      disabled={savingJournal}
                      className="min-h-[44px] px-5 py-2 rounded-xl bg-cyan-500 text-slate-950 font-semibold text-sm hover:bg-cyan-400 disabled:opacity-50 cursor-pointer"
                    >
                      {savingJournal ? 'Saving...' : 'Save Journal'}
                    </button>
                    <button
                      type="button"
                      onClick={() => setJournalOpen(false)}
                      className="min-h-[44px] px-4 py-2 rounded-xl border border-slate-700 text-sm text-slate-300 cursor-pointer"
                    >
                      Cancel
                    </button>
                  </div>
                </div>
              </form>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
