import { useState } from 'react';
import { AlertCircle, BrainCircuit, CheckCircle2, RefreshCw } from 'lucide-react';
import { auth } from '../lib/firebase';
import { type CoachReport, type DailySession, type TrainingAttempt, type UserProfile, getTodayDateKey } from '../types/neurocore';

interface AiCoachViewProps {
  profile: UserProfile;
  attempts: TrainingAttempt[];
  sessionsHistory: DailySession[];
  reports: CoachReport[];
  onSaveReport: (report: Omit<CoachReport, 'id' | 'userId' | 'createdAt'>) => Promise<void>;
}

export function AiCoachView({
  profile,
  attempts,
  sessionsHistory,
  reports,
  onSaveReport,
}: AiCoachViewProps) {
  const [generating, setGenerating] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');

  const latestReport = reports[0] ?? null;

  async function handleGenerateReport() {
    if (generating) return;
    setGenerating(true);
    setErrorMsg('');

    try {
      const currentUser = auth.currentUser;
      if (!currentUser) {
        throw new Error('Please sign in first to generate your AI Coach report.');
      }
      const token = await currentUser.getIdToken();

      const latestJournal = sessionsHistory.find((s) => s.journalRecalledEvents.trim().length > 0);
      const response = await fetch('/api/coach/weekly-report', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({
          displayName: profile.displayName,
          level: profile.level,
          streak: profile.streak,
          currentDayNumber: profile.currentDayNumber,
          skillRatings: profile.skillRatings,
          recentAttempts: attempts.slice(0, 15).map((a) => ({
            skill: a.skill,
            score: a.score,
            timeTakenSec: a.timeTakenSec,
            difficulty: a.difficulty,
            dateKey: a.dateKey,
          })),
          recentJournalSnippet: latestJournal?.journalRecalledEvents ?? '',
        }),
      });

      const payload = (await response.json()) as {
        error?: string;
        weakestSkill?: string;
        strongestSkill?: string;
        summary?: string;
        focusPlan?: string[];
        drillRecommendation?: string;
      };

      if (!response.ok) {
        throw new Error(payload.error || `Server error (${response.status})`);
      }

      const weekKey = `week_${getTodayDateKey()}`;
      await onSaveReport({
        weekKey,
        weakestSkill: payload.weakestSkill || 'Observation',
        strongestSkill: payload.strongestSkill || 'Memory',
        summary: payload.summary || '',
        focusPlan: payload.focusPlan || [],
        drillRecommendation: payload.drillRecommendation || '',
      });
    } catch (err) {
      setErrorMsg(err instanceof Error ? err.message : 'Unable to reach AI Coach.');
    } finally {
      setGenerating(false);
    }
  }

  return (
    <div className="space-y-6">
      <div className="bg-[#131924] border border-slate-800 rounded-2xl p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div className="space-y-1">
          <div className="flex items-center gap-2 text-cyan-400 text-xs font-semibold">
            <BrainCircuit className="w-4 h-4" />
            <span>AI Cognitive Coach · Weekly Diagnostic</span>
          </div>
          <h1 className="text-2xl font-bold text-slate-100">Personalized Focus &amp; Blind-Spot Report</h1>
          <p className="text-sm text-slate-400 max-w-2xl">
            Aapke Firestore scores, response speed aur journal notes analyze karke next week ka clear Hinglish roadmap banata hai.
          </p>
        </div>
        <button
          type="button"
          disabled={generating}
          onClick={handleGenerateReport}
          className="min-h-[48px] px-5 py-3 rounded-xl bg-cyan-500 text-slate-950 font-semibold text-sm hover:bg-cyan-400 disabled:opacity-50 inline-flex items-center justify-center gap-2 shrink-0 cursor-pointer"
        >
          <RefreshCw className={`w-4 h-4 ${generating ? 'animate-spin' : ''}`} />
          {generating ? 'Analyzing Performance...' : 'Generate Weekly Report'}
        </button>
      </div>

      {errorMsg && (
        <div className="bg-rose-500/10 border border-rose-500/40 rounded-2xl p-4 flex items-start gap-3 text-sm text-rose-200">
          <AlertCircle className="w-5 h-5 text-rose-400 shrink-0 mt-0.5" />
          <div>
            <p className="font-semibold">AI Coach Unavailable</p>
            <p className="text-rose-200/90 mt-0.5">{errorMsg}</p>
          </div>
        </div>
      )}

      {!latestReport ? (
        <div className="bg-[#131924] border border-slate-800 rounded-2xl p-8 text-center space-y-3">
          <BrainCircuit className="w-10 h-10 text-cyan-400 mx-auto" />
          <h2 className="text-lg font-bold text-slate-100">No Weekly Coach Report Generated Yet</h2>
          <p className="text-sm text-slate-400 max-w-md mx-auto">
            Click &ldquo;Generate Weekly Report&rdquo; to get an AI-powered breakdown of your weak areas, speed-accuracy balance, and next week&apos;s mentalist drill.
          </p>
        </div>
      ) : (
        <div className="space-y-5">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="bg-[#131924] border border-slate-800 rounded-2xl p-5">
              <p className="text-xs text-slate-400">Priority Focus Area (Weakest)</p>
              <p className="text-xl font-bold text-amber-300 mt-1">{latestReport.weakestSkill}</p>
            </div>
            <div className="bg-[#131924] border border-slate-800 rounded-2xl p-5">
              <p className="text-xs text-slate-400">Strongest Cognitive Pillar</p>
              <p className="text-xl font-bold text-emerald-300 mt-1">{latestReport.strongestSkill}</p>
            </div>
          </div>

          <div className="bg-[#131924] border border-slate-800 rounded-2xl p-6 space-y-4">
            <div className="flex items-center justify-between text-xs text-slate-400">
              <span>Coach Analysis ({latestReport.weekKey})</span>
              <span>Saved to your profile</span>
            </div>
            <p className="text-sm sm:text-base text-slate-200 leading-relaxed whitespace-pre-line">
              {latestReport.summary}
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
            <div className="bg-[#131924] border border-slate-800 rounded-2xl p-5 space-y-3">
              <h2 className="text-base font-bold text-slate-100">Next 7 Days Action Plan</h2>
              <ul className="space-y-2.5">
                {latestReport.focusPlan.map((step, idx) => (
                  <li key={idx} className="flex items-start gap-2.5 text-sm text-slate-300 leading-relaxed">
                    <CheckCircle2 className="w-4 h-4 text-cyan-400 shrink-0 mt-1" />
                    <span>{step}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="bg-[#131924] border border-slate-800 rounded-2xl p-5 space-y-3">
              <h2 className="text-base font-bold text-slate-100">Weekly Mentalist Field Drill</h2>
              <p className="text-sm text-slate-300 leading-relaxed">{latestReport.drillRecommendation}</p>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
