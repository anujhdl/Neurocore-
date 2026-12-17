import { useMemo, useState } from 'react';
import { Award, Calendar, Flame, RefreshCw, TrendingUp } from 'lucide-react';
import {
  SKILL_LABELS,
  type DailySession,
  type SkillKey,
  type TrainingAttempt,
  type UserProfile,
  addDaysToDateKey,
  daysBetweenDateKeys,
  getTodayDateKey,
} from '../types/neurocore';

interface DashboardViewProps {
  profile: UserProfile;
  attempts: TrainingAttempt[];
  sessionsHistory: DailySession[];
  onStartWeeklyRetest: () => void;
}

const SKILLS: SkillKey[] = ['memory', 'speed', 'observation', 'logic', 'psychology'];

export function DashboardView({
  profile,
  attempts,
  sessionsHistory,
  onStartWeeklyRetest,
}: DashboardViewProps) {
  const [chartWindow, setChartWindow] = useState<'weekly' | 'monthly'>('weekly');
  const [selectedCalendarDate, setSelectedCalendarDate] = useState<string>(getTodayDateKey());

  const today = getTodayDateKey();
  const daysSinceRetest = daysBetweenDateKeys(profile.lastWeeklyRetestDate, today);
  const retestDue = !profile.lastWeeklyRetestDate || daysSinceRetest >= 7;

  const sessionMap = useMemo(() => {
    const map = new Map<string, DailySession>();
    sessionsHistory.forEach((s) => map.set(s.dateKey, s));
    return map;
  }, [sessionsHistory]);

  // Build Weekly (7d) or Monthly (30d) daily average score series
  const chartPoints = useMemo(() => {
    const numDays = chartWindow === 'weekly' ? 7 : 30;
    const points: Array<{ dateKey: string; label: string; score: number | null; minutes: number }> = [];
    for (let i = numDays - 1; i >= 0; i--) {
      const dateKey = addDaysToDateKey(today, -i);
      const dayAttempts = attempts.filter((a) => a.dateKey === dateKey);
      const sess = sessionMap.get(dateKey);
      const avgScore =
        dayAttempts.length > 0
          ? Math.round(dayAttempts.reduce((acc, a) => acc + a.score, 0) / dayAttempts.length)
          : sess && sess.totalScore > 0
            ? sess.totalScore
            : null;
      const totalSec =
        dayAttempts.length > 0
          ? dayAttempts.reduce((acc, a) => acc + a.timeTakenSec, 0)
          : sess?.totalTimeSec ?? 0;
      points.push({
        dateKey,
        label: dateKey.slice(5),
        score: avgScore,
        minutes: Math.round(totalSec / 60),
      });
    }
    return points;
  }, [attempts, chartWindow, sessionMap, today]);

  // Calendar 28-day rolling history matrix
  const calendarDays = useMemo(() => {
    const days: Array<{ dateKey: string; dayNum: string; status: 'complete' | 'partial' | 'none' }> = [];
    for (let i = 27; i >= 0; i--) {
      const dk = addDaysToDateKey(today, -i);
      const s = sessionMap.get(dk);
      let status: 'complete' | 'partial' | 'none' = 'none';
      if (s?.dayCompleted) status = 'complete';
      else if (s && (s.completedModules.length > 0 || s.journalDone || s.missionDone)) status = 'partial';
      days.push({ dateKey: dk, dayNum: dk.slice(8), status });
    }
    return days;
  }, [sessionMap, today]);

  const selectedSession = sessionMap.get(selectedCalendarDate);
  const selectedDayAttempts = attempts.filter((a) => a.dateKey === selectedCalendarDate);

  // SVG chart coordinates
  const svgW = 640;
  const svgH = 190;
  const padX = 28;
  const padY = 20;
  const plotW = svgW - padX * 2;
  const plotH = svgH - padY * 2;

  const validPoints = chartPoints
    .map((pt, i) => ({
      ...pt,
      x: padX + (i / Math.max(1, chartPoints.length - 1)) * plotW,
      y: pt.score !== null ? padY + (1 - pt.score / 100) * plotH : null,
    }))
    .filter((p): p is typeof p & { y: number } => p.y !== null);

  const polylineStr = validPoints.map((p) => `${p.x.toFixed(1)},${p.y.toFixed(1)}`).join(' ');

  return (
    <div className="space-y-6">
      {/* Top KPI Row */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="bg-[#131924] border border-slate-800 rounded-2xl p-5">
          <div className="flex items-center justify-between text-xs text-slate-400">
            <span>Current Streak</span>
            <Flame className="w-4 h-4 text-amber-400" />
          </div>
          <p className="font-mono text-2xl sm:text-3xl font-bold text-slate-100 tabular-nums mt-2">
            {profile.streak}d
          </p>
          <p className="text-xs text-slate-400 mt-1 font-mono tabular-nums">Best: {profile.longestStreak}d</p>
        </div>

        <div className="bg-[#131924] border border-slate-800 rounded-2xl p-5">
          <div className="flex items-center justify-between text-xs text-slate-400">
            <span>Mentalist Rank</span>
            <Award className="w-4 h-4 text-cyan-400" />
          </div>
          <p className="text-2xl sm:text-3xl font-bold text-cyan-300 mt-2">{profile.level}</p>
          <p className="text-xs text-slate-400 mt-1 font-mono tabular-nums">{profile.xp} XP</p>
        </div>

        <div className="bg-[#131924] border border-slate-800 rounded-2xl p-5">
          <div className="flex items-center justify-between text-xs text-slate-400">
            <span>Logged Attempts</span>
            <TrendingUp className="w-4 h-4 text-emerald-400" />
          </div>
          <p className="font-mono text-2xl sm:text-3xl font-bold text-slate-100 tabular-nums mt-2">
            {attempts.length}
          </p>
          <p className="text-xs text-slate-400 mt-1">Persisted in Cloud Firestore</p>
        </div>

        <div className="bg-[#131924] border border-slate-800 rounded-2xl p-5 flex flex-col justify-between">
          <div className="flex items-center justify-between text-xs text-slate-400">
            <span>Weekly Retest</span>
            <RefreshCw className={`w-4 h-4 ${retestDue ? 'text-amber-400' : 'text-slate-400'}`} />
          </div>
          <div className="mt-2">
            <button
              type="button"
              onClick={onStartWeeklyRetest}
              className={`w-full min-h-[40px] px-3 py-2 rounded-xl text-xs font-semibold transition-colors cursor-pointer ${
                retestDue
                  ? 'bg-cyan-500 text-slate-950 hover:bg-cyan-400'
                  : 'bg-[#0D111A] border border-slate-700 text-slate-200 hover:border-cyan-400'
              }`}
            >
              {retestDue ? 'Take Weekly Retest' : 'Retest Now'}
            </button>
          </div>
        </div>
      </div>

      {/* Skill Breakdown + Weekly/Monthly Graph */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
        {/* Skill Ratings */}
        <div className="lg:col-span-5 bg-[#131924] border border-slate-800 rounded-2xl p-5 space-y-4">
          <div className="flex items-center justify-between">
            <h2 className="text-base font-bold text-slate-100">Skill Ratings &amp; Adaptive Levels</h2>
            <span className="text-xs text-slate-400">0–100 Scale</span>
          </div>
          <div className="space-y-3.5">
            {SKILLS.map((skill) => {
              const rating = profile.skillRatings[skill] ?? 40;
              const level = profile.difficultyLevels[skill] ?? 1;
              return (
                <div key={skill} className="space-y-1.5">
                  <div className="flex items-center justify-between text-sm">
                    <span className="text-slate-200 font-medium">{SKILL_LABELS[skill]}</span>
                    <span className="font-mono text-xs text-slate-300 tabular-nums">
                      {rating}/100 · L{level}
                    </span>
                  </div>
                  <div className="w-full h-2 rounded-full bg-[#090C12] border border-slate-800 overflow-hidden">
                    <div
                      className="h-full bg-cyan-400 transition-all duration-300"
                      style={{ width: `${rating}%` }}
                    />
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Weekly / Monthly Performance Graph */}
        <div className="lg:col-span-7 bg-[#131924] border border-slate-800 rounded-2xl p-5 space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div>
              <h2 className="text-base font-bold text-slate-100">Performance Trajectory</h2>
              <p className="text-xs text-slate-400">Average daily accuracy across modules</p>
            </div>
            <div className="flex items-center gap-1 p-1 bg-[#090C12] border border-slate-800 rounded-xl">
              <button
                type="button"
                onClick={() => setChartWindow('weekly')}
                className={`min-h-[36px] px-3 py-1 rounded-lg text-xs font-medium transition-colors cursor-pointer ${
                  chartWindow === 'weekly' ? 'bg-cyan-500 text-slate-950' : 'text-slate-300 hover:text-white'
                }`}
              >
                Weekly (7D)
              </button>
              <button
                type="button"
                onClick={() => setChartWindow('monthly')}
                className={`min-h-[36px] px-3 py-1 rounded-lg text-xs font-medium transition-colors cursor-pointer ${
                  chartWindow === 'monthly' ? 'bg-cyan-500 text-slate-950' : 'text-slate-300 hover:text-white'
                }`}
              >
                Monthly (30D)
              </button>
            </div>
          </div>

          {validPoints.length === 0 ? (
            <div className="h-48 rounded-xl bg-[#0D111A] border border-slate-800 flex items-center justify-center text-sm text-slate-400 p-4 text-center">
              Complete any drill or baseline check to plot your {chartWindow} performance curve.
            </div>
          ) : (
            <div className="w-full overflow-x-auto">
              <svg viewBox={`0 0 ${svgW} ${svgH}`} className="w-full h-48 min-w-[320px]" role="img" aria-label="Score graph">
                {[0, 25, 50, 75, 100].map((tick) => {
                  const y = padY + (1 - tick / 100) * plotH;
                  return (
                    <g key={tick}>
                      <line x1={padX} y1={y} x2={svgW - padX} y2={y} stroke="#1E293B" strokeDasharray="3 3" />
                      <text x={4} y={y + 4} fill="#64748B" fontSize="10" fontFamily="JetBrains Mono, monospace">
                        {tick}
                      </text>
                    </g>
                  );
                })}
                {validPoints.length > 1 && (
                  <polyline
                    fill="none"
                    stroke="#22D3EE"
                    strokeWidth="2.5"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    points={polylineStr}
                  />
                )}
                {validPoints.map((pt) => (
                  <g key={pt.dateKey}>
                    <circle cx={pt.x} cy={pt.y} r="4.5" fill="#090C12" stroke="#22D3EE" strokeWidth="2.5" />
                    <text
                      x={pt.x}
                      y={svgH - 4}
                      textAnchor="middle"
                      fill="#94A3B8"
                      fontSize="9"
                      fontFamily="JetBrains Mono, monospace"
                    >
                      {pt.label}
                    </text>
                  </g>
                ))}
              </svg>
            </div>
          )}
        </div>
      </div>

      {/* History Calendar + Selected Date Details */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
        <div className="lg:col-span-7 bg-[#131924] border border-slate-800 rounded-2xl p-5 space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div className="flex items-center gap-2">
              <Calendar className="w-4 h-4 text-cyan-400" />
              <h2 className="text-base font-bold text-slate-100">28-Day Consistency Calendar</h2>
            </div>
            <div className="flex items-center gap-3 text-xs text-slate-400">
              <span className="inline-flex items-center gap-1.5">
                <span className="w-2.5 h-2.5 rounded-sm bg-emerald-400 inline-block" /> Complete
              </span>
              <span className="inline-flex items-center gap-1.5">
                <span className="w-2.5 h-2.5 rounded-sm bg-amber-400 inline-block" /> Partial
              </span>
              <span className="inline-flex items-center gap-1.5">
                <span className="w-2.5 h-2.5 rounded-sm bg-slate-800 inline-block" /> None
              </span>
            </div>
          </div>

          <div className="grid grid-cols-7 gap-2">
            {calendarDays.map((day) => {
              const selected = day.dateKey === selectedCalendarDate;
              let bg = 'bg-[#0D111A] border-slate-800 text-slate-400';
              if (day.status === 'complete') bg = 'bg-emerald-500/20 border-emerald-500/50 text-emerald-200';
              else if (day.status === 'partial') bg = 'bg-amber-500/15 border-amber-500/40 text-amber-200';

              return (
                <button
                  key={day.dateKey}
                  type="button"
                  onClick={() => setSelectedCalendarDate(day.dateKey)}
                  className={`min-h-[44px] rounded-xl border font-mono text-xs tabular-nums flex flex-col items-center justify-center transition-colors cursor-pointer ${bg} ${
                    selected ? 'ring-2 ring-cyan-400' : ''
                  }`}
                >
                  <span>{day.dayNum}</span>
                </button>
              );
            })}
          </div>
        </div>

        <div className="lg:col-span-5 bg-[#131924] border border-slate-800 rounded-2xl p-5 space-y-4">
          <div className="flex items-center justify-between">
            <h2 className="text-base font-bold text-slate-100">Day Log · {selectedCalendarDate}</h2>
            <span className="text-xs text-slate-400">
              {selectedSession?.dayCompleted
                ? 'Streak Counted'
                : selectedSession?.psychologyDone
                  ? 'Psychology Done'
                  : 'Incomplete'}
            </span>
          </div>

          {!selectedSession && selectedDayAttempts.length === 0 ? (
            <p className="text-sm text-slate-400 py-6">Is date par koi saved training record nahi hai.</p>
          ) : (
            <div className="space-y-3 text-sm">
              {selectedSession && (
                <div className="p-3.5 rounded-xl bg-[#0D111A] border border-slate-800 space-y-1.5">
                  <p className="text-xs text-slate-400 font-mono tabular-nums">
                    Modules: {selectedSession.completedModules.length}/7 · Avg Score: {selectedSession.totalScore}%
                  </p>
                  {selectedSession.missionNote && (
                    <p className="text-xs text-slate-300">
                      <strong className="text-cyan-300">Mission:</strong> {selectedSession.missionNote}
                    </p>
                  )}
                  {selectedSession.journalRecalledEvents && (
                    <p className="text-xs text-slate-300">
                      <strong className="text-cyan-300">Night Journal:</strong> {selectedSession.journalRecalledEvents}
                    </p>
                  )}
                </div>
              )}

              {selectedDayAttempts.slice(0, 5).map((att) => (
                <div
                  key={att.id}
                  className="flex items-center justify-between px-3.5 py-2.5 rounded-xl bg-[#0D111A] border border-slate-800 text-xs"
                >
                  <div>
                    <p className="font-medium text-slate-200 capitalize">{att.skill}</p>
                    <p className="text-slate-400 truncate max-w-[200px]">{att.details}</p>
                  </div>
                  <div className="text-right font-mono tabular-nums">
                    <p className="text-cyan-300 font-semibold">{att.score}%</p>
                    <p className="text-slate-400">{att.timeTakenSec}s</p>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>

      {/* Recent Attempts Table */}
      <div className="bg-[#131924] border border-slate-800 rounded-2xl p-5 space-y-4">
        <h2 className="text-base font-bold text-slate-100">Saved Training History</h2>
        {attempts.length === 0 ? (
          <p className="text-sm text-slate-400">Abhi tak koi attempt record nahi hua hai.</p>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs sm:text-sm">
              <thead>
                <tr className="border-b border-slate-800 text-slate-400">
                  <th className="py-2.5 pr-4 font-medium">Date</th>
                  <th className="py-2.5 pr-4 font-medium">Skill</th>
                  <th className="py-2.5 pr-4 font-medium">Summary</th>
                  <th className="py-2.5 pr-4 font-medium text-right">Score</th>
                  <th className="py-2.5 font-medium text-right">Time</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-800/70">
                {attempts.slice(0, 15).map((att) => (
                  <tr key={att.id} className="hover:bg-[#0D111A]/60">
                    <td className="py-2.5 pr-4 font-mono text-slate-400 tabular-nums whitespace-nowrap">{att.dateKey}</td>
                    <td className="py-2.5 pr-4 capitalize text-slate-200 font-medium whitespace-nowrap">{att.skill}</td>
                    <td className="py-2.5 pr-4 text-slate-300 max-w-xs truncate">{att.details}</td>
                    <td className="py-2.5 pr-4 font-mono text-right text-cyan-300 tabular-nums">{att.score}%</td>
                    <td className="py-2.5 font-mono text-right text-slate-300 tabular-nums">{att.timeTakenSec}s</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
}
