import { useEffect, useMemo, useState } from 'react';
import { ArrowRight, Brain, CheckCircle2, Clock, Sparkles } from 'lucide-react';
import { getMemoryPlanForDay } from '../../data/curriculumCore';

interface MemoryModuleProps {
  dayNumber: number;
  difficulty: number;
  onComplete: (result: {
    score: number;
    correctCount: number;
    totalQuestions: number;
    timeTakenSec: number;
    wrongItemIds: string[];
    details: string;
  }) => Promise<void>;
  onCancel: () => void;
}

export function MemoryModule({ dayNumber, difficulty, onComplete, onCancel }: MemoryModuleProps) {
  const plan = useMemo(() => getMemoryPlanForDay(dayNumber), [dayNumber]);

  // Generate adaptive number code based on difficulty (4 to 8 digits)
  const digitLength = Math.min(8, 3 + difficulty);
  const targetNumberCode = useMemo(() => {
    let code = '';
    for (let i = 0; i < digitLength; i++) {
      code += String((dayNumber * 3 + i * 7 + difficulty * 2) % 10);
    }
    return code;
  }, [dayNumber, difficulty, digitLength]);

  const [phase, setPhase] = useState<'study' | 'recall' | 'summary'>('study');
  const [studySecLeft, setStudySecLeft] = useState<number>(Math.max(18, 28 - difficulty * 2));
  const [startTime] = useState<number>(() => Date.now());

  // Recall states
  const [numberInput, setNumberInput] = useState('');
  const [pairAnswers, setPairAnswers] = useState<Record<number, string>>({});
  const [palaceAnswers, setPalaceAnswers] = useState<Record<number, string>>({});
  const [submitting, setSubmitting] = useState(false);
  const [resultStats, setResultStats] = useState<{
    score: number;
    correctCount: number;
    totalQuestions: number;
    timeTakenSec: number;
  } | null>(null);

  useEffect(() => {
    if (phase !== 'study') return;
    if (studySecLeft <= 0) {
      setPhase('recall');
      return;
    }
    const timer = window.setTimeout(() => setStudySecLeft((s) => s - 1), 1000);
    return () => window.clearTimeout(timer);
  }, [phase, studySecLeft]);

  const wordPairOptions = useMemo(() => {
    const allTargets = plan.wordPairs.map((p) => p.target);
    return allTargets;
  }, [plan.wordPairs]);

  const palaceItemOptions = useMemo(() => plan.palaceStops.map((s) => s.item), [plan.palaceStops]);

  const testPairs = useMemo(() => plan.wordPairs.slice(0, 3), [plan.wordPairs]);
  const testStops = useMemo(() => plan.palaceStops.slice(0, 3), [plan.palaceStops]);

  async function handleSubmitRecall() {
    if (submitting) return;
    setSubmitting(true);
    const elapsedSec = Math.max(5, Math.round((Date.now() - startTime) / 1000));
    let correct = 0;
    const wrongIds: string[] = [];

    // 1. Number code check (counts as 1)
    if (numberInput.replace(/\s+/g, '') === targetNumberCode) {
      correct += 1;
    } else {
      wrongIds.push(`mem_day${dayNumber}_num`);
    }

    // 2. Word pairs check (3 questions)
    testPairs.forEach((pair, idx) => {
      if (pairAnswers[idx] === pair.target) {
        correct += 1;
      } else {
        wrongIds.push(`mem_day${dayNumber}_pair_${idx}`);
      }
    });

    // 3. Memory palace check (3 questions)
    testStops.forEach((stop, idx) => {
      if (palaceAnswers[idx] === stop.item) {
        correct += 1;
      } else {
        wrongIds.push(`mem_day${dayNumber}_palace_${idx}`);
      }
    });

    const totalQuestions = 1 + testPairs.length + testStops.length;
    const score = Math.round((correct / totalQuestions) * 100);

    setResultStats({ score, correctCount: correct, totalQuestions, timeTakenSec: elapsedSec });
    setPhase('summary');

    await onComplete({
      score,
      correctCount: correct,
      totalQuestions,
      timeTakenSec: elapsedSec,
      wrongItemIds: wrongIds,
      details: `Memory Palace (${plan.palaceTheme}) + ${digitLength}-digit recall`,
    });
    setSubmitting(false);
  }

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-4 pb-4 border-b border-slate-800">
        <div>
          <p className="text-xs text-cyan-400 font-medium">Module 01 · Memory Palace &amp; Recall</p>
          <h2 className="text-xl sm:text-2xl font-bold text-slate-100 mt-1">{plan.palaceTheme}</h2>
        </div>
        <div className="flex items-center gap-3">
          {phase === 'study' && (
            <div className="flex items-center gap-2 font-mono text-sm tabular-nums text-amber-300 bg-slate-900 border border-slate-800 px-3 py-1.5 rounded-lg">
              <Clock className="w-4 h-4" />
              <span>{studySecLeft}s</span>
            </div>
          )}
          <button
            type="button"
            onClick={onCancel}
            className="min-h-[44px] px-4 py-2 text-sm text-slate-300 hover:text-white border border-slate-800 rounded-xl transition-colors cursor-pointer"
          >
            Back
          </button>
        </div>
      </div>

      {phase === 'study' && (
        <div className="space-y-6">
          <div className="bg-[#131924] border border-slate-800 rounded-2xl p-4 sm:p-5">
            <p className="text-sm text-slate-300 leading-relaxed">
              <span className="font-semibold text-cyan-300">Hinglish Guide:</span> {plan.hinglishTip}
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
            {/* Number Recall Card */}
            <div className="lg:col-span-4 bg-[#131924] border border-slate-800 rounded-2xl p-5 flex flex-col justify-between">
              <div>
                <p className="text-xs text-slate-400">Number Sequence ({digitLength} digits)</p>
                <p className="font-mono text-3xl sm:text-4xl font-bold tracking-[0.2em] text-cyan-300 tabular-nums mt-3">
                  {targetNumberCode}
                </p>
              </div>
              <p className="text-xs text-slate-400 mt-4">
                Tip: 2-2 ke pairs banao aur unhe ek image ya date se jodo.
              </p>
            </div>

            {/* Word Pairs */}
            <div className="lg:col-span-8 bg-[#131924] border border-slate-800 rounded-2xl p-5">
              <p className="text-xs text-slate-400 mb-3">Word-Pair Associations (Inhe dimaag mein link karo)</p>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {plan.wordPairs.map((pair, idx) => (
                  <div
                    key={idx}
                    className="flex items-center justify-between px-4 py-3 rounded-xl bg-[#0D111A] border border-slate-800/80"
                  >
                    <span className="text-sm font-medium text-slate-200">{pair.cue}</span>
                    <ArrowRight className="w-4 h-4 text-cyan-400 shrink-0" />
                    <span className="text-sm font-semibold text-cyan-300">{pair.target}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Memory Palace Loci */}
          <div className="bg-[#131924] border border-slate-800 rounded-2xl p-5 space-y-4">
            <div className="flex items-center gap-2">
              <Brain className="w-5 h-5 text-cyan-400" />
              <h3 className="text-base font-semibold text-slate-100">Memory Palace Stops</h3>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {plan.palaceStops.map((stop, idx) => (
                <div key={idx} className="p-4 rounded-xl bg-[#0D111A] border border-slate-800/80 space-y-1.5">
                  <div className="flex items-center justify-between text-xs text-slate-400">
                    <span>Stop {idx + 1} · {stop.locus}</span>
                    <span className="text-cyan-300 font-semibold">{stop.item}</span>
                  </div>
                  <p className="text-sm text-slate-300 leading-relaxed">{stop.vividLink}</p>
                </div>
              ))}
            </div>
          </div>

          <div className="flex justify-end">
            <button
              type="button"
              onClick={() => setPhase('recall')}
              className="w-full sm:w-auto min-h-[48px] px-6 py-3 rounded-xl bg-cyan-500 text-slate-950 font-semibold text-sm hover:bg-cyan-400 transition-colors cursor-pointer"
            >
              I&apos;m Ready — Start Recall Test
            </button>
          </div>
        </div>
      )}

      {phase === 'recall' && (
        <div className="space-y-6">
          <div className="bg-[#131924] border border-slate-800 rounded-2xl p-5 space-y-3">
            <label htmlFor="num-recall" className="block text-sm font-medium text-slate-200">
              1. Wo {digitLength}-digit number code type karo:
            </label>
            <input
              id="num-recall"
              type="text"
              inputMode="numeric"
              value={numberInput}
              onChange={(e) => setNumberInput(e.target.value)}
              placeholder="Digits yahan likho..."
              className="w-full sm:max-w-xs min-h-[48px] px-4 py-3 rounded-xl bg-[#090C12] border border-slate-700 text-slate-100 font-mono text-lg tracking-widest focus:outline-none focus:border-cyan-400"
            />
          </div>

          <div className="bg-[#131924] border border-slate-800 rounded-2xl p-5 space-y-4">
            <h3 className="text-sm font-semibold text-slate-200">2. Word-Pair Recall</h3>
            <div className="space-y-4">
              {testPairs.map((pair, idx) => (
                <div key={idx} className="space-y-2">
                  <p className="text-sm text-slate-300">
                    <span className="font-semibold text-cyan-300">{pair.cue}</span> ke saath kaunsa word tha?
                  </p>
                  <div className="grid grid-cols-2 sm:grid-cols-5 gap-2">
                    {wordPairOptions.map((opt) => (
                      <button
                        key={opt}
                        type="button"
                        onClick={() => setPairAnswers((prev) => ({ ...prev, [idx]: opt }))}
                        className={`min-h-[44px] px-3 py-2 rounded-xl text-sm font-medium border transition-colors cursor-pointer ${
                          pairAnswers[idx] === opt
                            ? 'bg-cyan-500/20 border-cyan-400 text-cyan-200'
                            : 'bg-[#0D111A] border-slate-800 text-slate-300 hover:border-slate-700'
                        }`}
                      >
                        {opt}
                      </button>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="bg-[#131924] border border-slate-800 rounded-2xl p-5 space-y-4">
            <h3 className="text-sm font-semibold text-slate-200">3. Memory Palace Recall</h3>
            <div className="space-y-4">
              {testStops.map((stop, idx) => (
                <div key={idx} className="space-y-2">
                  <p className="text-sm text-slate-300">
                    <span className="font-semibold text-cyan-300">{stop.locus}</span> par aapne kaunsi item rakhi thi?
                  </p>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                    {palaceItemOptions.map((opt) => (
                      <button
                        key={opt}
                        type="button"
                        onClick={() => setPalaceAnswers((prev) => ({ ...prev, [idx]: opt }))}
                        className={`min-h-[44px] px-4 py-2 rounded-xl text-sm text-left font-medium border transition-colors cursor-pointer ${
                          palaceAnswers[idx] === opt
                            ? 'bg-cyan-500/20 border-cyan-400 text-cyan-200'
                            : 'bg-[#0D111A] border-slate-800 text-slate-300 hover:border-slate-700'
                        }`}
                      >
                        {opt}
                      </button>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="flex justify-end">
            <button
              type="button"
              disabled={submitting}
              onClick={handleSubmitRecall}
              className="w-full sm:w-auto min-h-[48px] px-6 py-3 rounded-xl bg-cyan-500 text-slate-950 font-semibold text-sm hover:bg-cyan-400 disabled:opacity-50 transition-colors cursor-pointer"
            >
              {submitting ? 'Saving Attempt...' : 'Submit Memory Recall'}
            </button>
          </div>
        </div>
      )}

      {phase === 'summary' && resultStats && (
        <div className="bg-[#131924] border border-slate-800 rounded-2xl p-6 space-y-5">
          <div className="flex items-center gap-3 text-emerald-400">
            <CheckCircle2 className="w-6 h-6" />
            <h3 className="text-lg font-bold text-slate-100">Memory Module Saved</h3>
          </div>
          <div className="grid grid-cols-3 gap-4 pt-2">
            <div className="p-4 rounded-xl bg-[#0D111A] border border-slate-800">
              <p className="text-xs text-slate-400">Score</p>
              <p className="font-mono text-2xl font-bold text-cyan-300 tabular-nums mt-1">{resultStats.score}%</p>
            </div>
            <div className="p-4 rounded-xl bg-[#0D111A] border border-slate-800">
              <p className="text-xs text-slate-400">Correct</p>
              <p className="font-mono text-2xl font-bold text-slate-100 tabular-nums mt-1">
                {resultStats.correctCount}/{resultStats.totalQuestions}
              </p>
            </div>
            <div className="p-4 rounded-xl bg-[#0D111A] border border-slate-800">
              <p className="text-xs text-slate-400">Time</p>
              <p className="font-mono text-2xl font-bold text-slate-100 tabular-nums mt-1">{resultStats.timeTakenSec}s</p>
            </div>
          </div>
          <div className="p-4 rounded-xl bg-[#0D111A] border border-slate-800 text-sm text-slate-300 flex items-start gap-2.5">
            <Sparkles className="w-4 h-4 text-cyan-400 shrink-0 mt-0.5" />
            <span>Correct Code: <strong className="font-mono text-cyan-300">{targetNumberCode}</strong>. Galat answers aapke Spaced Review queue mein save ho gaye hain.</span>
          </div>
          <button
            type="button"
            onClick={onCancel}
            className="w-full sm:w-auto min-h-[48px] px-6 py-3 rounded-xl bg-cyan-500 text-slate-950 font-semibold text-sm hover:bg-cyan-400 transition-colors cursor-pointer"
          >
            Continue Daily Session
          </button>
        </div>
      )}
    </div>
  );
}
