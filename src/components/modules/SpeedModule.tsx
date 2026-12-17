import { useEffect, useMemo, useRef, useState } from 'react';
import { CheckCircle2, Clock, Zap } from 'lucide-react';
import { generatePatternBatch, generateSpeedMathBatch } from '../../data/curriculumCore';

interface SpeedModuleProps {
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

export function SpeedModule({ dayNumber, difficulty, onComplete, onCancel }: SpeedModuleProps) {
  const mathBatch = useMemo(() => generateSpeedMathBatch(difficulty, 6), [difficulty]);
  const patternBatch = useMemo(() => generatePatternBatch(difficulty, 3), [difficulty]);

  const [stage, setStage] = useState<'math' | 'reaction' | 'pattern' | 'summary'>('math');
  const [mathIndex, setMathIndex] = useState(0);
  const [mathCorrect, setMathCorrect] = useState(0);

  // Reaction states
  const [reactionRound, setReactionRound] = useState(0);
  const [reactionState, setReactionState] = useState<'idle' | 'waiting' | 'ready' | 'early'>('idle');
  const [reactionTimes, setReactionTimes] = useState<number[]>([]);
  const readyAtRef = useRef<number>(0);
  const timeoutRef = useRef<number | null>(null);

  // Pattern states
  const [patternIndex, setPatternIndex] = useState(0);
  const [patternCorrect, setPatternCorrect] = useState(0);
  const [wrongIds, setWrongIds] = useState<string[]>([]);

  const [startTime] = useState<number>(() => Date.now());
  const [elapsedDisplay, setElapsedDisplay] = useState(0);
  const [submitting, setSubmitting] = useState(false);
  const [finalStats, setFinalStats] = useState<{
    score: number;
    avgReactionMs: number;
    timeTakenSec: number;
    correctCount: number;
    totalQuestions: number;
  } | null>(null);

  useEffect(() => {
    if (stage === 'summary') return;
    const interval = window.setInterval(() => {
      setElapsedDisplay(Math.round((Date.now() - startTime) / 1000));
    }, 500);
    return () => window.clearInterval(interval);
  }, [stage, startTime]);

  useEffect(() => {
    return () => {
      if (timeoutRef.current) window.clearTimeout(timeoutRef.current);
    };
  }, []);

  function handleMathPick(val: number) {
    const current = mathBatch[mathIndex];
    if (val === current.correctAnswer) {
      setMathCorrect((c) => c + 1);
    } else {
      setWrongIds((prev) => [...prev, `speed_math_${dayNumber}_${mathIndex}`]);
    }
    if (mathIndex + 1 < mathBatch.length) {
      setMathIndex((i) => i + 1);
    } else {
      setStage('reaction');
    }
  }

  function startReactionRound() {
    if (timeoutRef.current) window.clearTimeout(timeoutRef.current);
    setReactionState('waiting');
    const delay = 1200 + Math.floor(Math.random() * 1900);
    timeoutRef.current = window.setTimeout(() => {
      readyAtRef.current = performance.now();
      setReactionState('ready');
    }, delay);
  }

  function handleReactionTap() {
    if (reactionState === 'idle' || reactionState === 'early') {
      startReactionRound();
      return;
    }
    if (reactionState === 'waiting') {
      if (timeoutRef.current) window.clearTimeout(timeoutRef.current);
      setReactionState('early');
      return;
    }
    if (reactionState === 'ready') {
      const ms = Math.round(performance.now() - readyAtRef.current);
      const nextTimes = [...reactionTimes, ms];
      setReactionTimes(nextTimes);
      if (reactionRound + 1 >= 3) {
        setStage('pattern');
      } else {
        setReactionRound((r) => r + 1);
        setReactionState('idle');
      }
    }
  }

  async function handlePatternPick(idx: number) {
    const current = patternBatch[patternIndex];
    const isCorrect = idx === current.correctIndex;
    const nextPatternCorrect = isCorrect ? patternCorrect + 1 : patternCorrect;
    if (isCorrect) {
      setPatternCorrect(nextPatternCorrect);
    } else {
      setWrongIds((prev) => [...prev, current.id]);
    }

    if (patternIndex + 1 < patternBatch.length) {
      setPatternIndex((i) => i + 1);
      return;
    }

    // Complete Speed Module
    setSubmitting(true);
    const totalSec = Math.max(5, Math.round((Date.now() - startTime) / 1000));
    const avgReactionMs =
      reactionTimes.length > 0
        ? Math.round(reactionTimes.reduce((a, b) => a + b, 0) / reactionTimes.length)
        : 380;

    const totalQuestions = mathBatch.length + patternBatch.length;
    const correctCount = mathCorrect + nextPatternCorrect;
    const accuracyScore = (correctCount / totalQuestions) * 100;
    const speedBonus = avgReactionMs <= 260 ? 10 : avgReactionMs <= 360 ? 5 : avgReactionMs > 600 ? -8 : 0;
    const finalScore = Math.max(10, Math.min(100, Math.round(accuracyScore + speedBonus)));

    setFinalStats({
      score: finalScore,
      avgReactionMs,
      timeTakenSec: totalSec,
      correctCount,
      totalQuestions,
    });
    setStage('summary');

    await onComplete({
      score: finalScore,
      correctCount,
      totalQuestions,
      timeTakenSec: totalSec,
      wrongItemIds: isCorrect ? wrongIds : [...wrongIds, current.id],
      details: `Speed Math ${mathCorrect}/${mathBatch.length} · Reaction ${avgReactionMs}ms · Pattern ${nextPatternCorrect}/${patternBatch.length}`,
    });
    setSubmitting(false);
  }

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-4 pb-4 border-b border-slate-800">
        <div>
          <p className="text-xs text-cyan-400 font-medium">Module 02 · Thinking Speed &amp; Reflex</p>
          <h2 className="text-xl sm:text-2xl font-bold text-slate-100 mt-1">
            {stage === 'math'
              ? 'Part 1: Timed Mental Maths'
              : stage === 'reaction'
                ? 'Part 2: Neural Reaction Speed'
                : stage === 'pattern'
                  ? 'Part 3: Rapid Pattern Sequence'
                  : 'Speed Session Complete'}
          </h2>
        </div>
        <div className="flex items-center gap-3">
          {stage !== 'summary' && (
            <div className="flex items-center gap-2 font-mono text-sm tabular-nums text-slate-200 bg-slate-900 border border-slate-800 px-3 py-1.5 rounded-lg">
              <Clock className="w-4 h-4 text-cyan-400" />
              <span>{elapsedDisplay}s</span>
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

      {stage === 'math' && (
        <div className="bg-[#131924] border border-slate-800 rounded-2xl p-6 space-y-6">
          <div className="flex items-center justify-between text-xs text-slate-400">
            <span>
              Question {mathIndex + 1} / {mathBatch.length} · Level {difficulty}
            </span>
            <span>Jitna tez aur accurate solve karoge, difficulty utni adapt hogi</span>
          </div>
          <div className="py-6 text-center">
            <p className="font-mono text-4xl sm:text-5xl font-bold text-slate-100 tabular-nums">
              {mathBatch[mathIndex].expression}
            </p>
          </div>
          <div className="grid grid-cols-2 gap-3 max-w-md mx-auto">
            {mathBatch[mathIndex].options.map((opt) => (
              <button
                key={opt}
                type="button"
                onClick={() => handleMathPick(opt)}
                className="min-h-[56px] rounded-xl bg-[#0D111A] border border-slate-800 hover:border-cyan-400 text-xl font-mono font-semibold text-slate-100 tabular-nums transition-colors cursor-pointer active:scale-[0.98]"
              >
                {opt}
              </button>
            ))}
          </div>
        </div>
      )}

      {stage === 'reaction' && (
        <div className="bg-[#131924] border border-slate-800 rounded-2xl p-6 space-y-5 text-center">
          <div className="flex items-center justify-between text-xs text-slate-400">
            <span>Round {reactionRound + 1} / 3</span>
            <span className="font-mono tabular-nums">
              {reactionTimes.length > 0 ? `Recorded: ${reactionTimes.map((t) => `${t}ms`).join(' · ')}` : 'Wait for CYAN'}
            </span>
          </div>

          <button
            type="button"
            onClick={handleReactionTap}
            className={`w-full min-h-[240px] rounded-2xl border-2 flex flex-col items-center justify-center gap-3 transition-colors cursor-pointer select-none ${
              reactionState === 'ready'
                ? 'bg-cyan-500/25 border-cyan-400 text-cyan-200'
                : reactionState === 'waiting'
                  ? 'bg-amber-500/10 border-amber-500/60 text-amber-200'
                  : reactionState === 'early'
                    ? 'bg-rose-500/15 border-rose-500 text-rose-200'
                    : 'bg-[#0D111A] border-slate-700 text-slate-200 hover:border-cyan-500/60'
            }`}
          >
            <Zap className="w-9 h-9" />
            <p className="text-xl font-bold">
              {reactionState === 'idle'
                ? 'Tap to Arm Signal'
                : reactionState === 'waiting'
                  ? 'Wait... Cyan aane do!'
                  : reactionState === 'ready'
                    ? 'TAP NOW!'
                    : 'Jaldi tap kar diya! Dubara tap karo'}
            </p>
            <p className="text-xs text-slate-400">
              {reactionState === 'idle'
                ? 'Tap karne ke baad 1–3 sec mein screen Cyan hogi'
                : reactionState === 'ready'
                  ? 'React immediately'
                  : 'Steady focus rakho'}
            </p>
          </button>
        </div>
      )}

      {stage === 'pattern' && (
        <div className="bg-[#131924] border border-slate-800 rounded-2xl p-6 space-y-6">
          <div className="flex items-center justify-between text-xs text-slate-400">
            <span>
              Pattern {patternIndex + 1} / {patternBatch.length}
            </span>
            <span>{patternBatch[patternIndex].prompt}</span>
          </div>

          <div className="flex flex-wrap items-center justify-center gap-3 py-4">
            {patternBatch[patternIndex].sequence.map((item, idx) => (
              <div
                key={idx}
                className={`min-w-[54px] h-14 px-3 rounded-xl flex items-center justify-center font-mono text-lg font-bold tabular-nums border ${
                  item === '?'
                    ? 'bg-cyan-500/15 border-cyan-400 text-cyan-300'
                    : 'bg-[#0D111A] border-slate-800 text-slate-100'
                }`}
              >
                {item}
              </div>
            ))}
          </div>

          <div className="grid grid-cols-2 gap-3 max-w-md mx-auto">
            {patternBatch[patternIndex].options.map((opt, idx) => (
              <button
                key={opt}
                type="button"
                disabled={submitting}
                onClick={() => handlePatternPick(idx)}
                className="min-h-[52px] rounded-xl bg-[#0D111A] border border-slate-800 hover:border-cyan-400 text-lg font-mono font-semibold text-slate-100 tabular-nums transition-colors cursor-pointer"
              >
                {opt}
              </button>
            ))}
          </div>
        </div>
      )}

      {stage === 'summary' && finalStats && (
        <div className="bg-[#131924] border border-slate-800 rounded-2xl p-6 space-y-5">
          <div className="flex items-center gap-3 text-emerald-400">
            <CheckCircle2 className="w-6 h-6" />
            <h3 className="text-lg font-bold text-slate-100">Speed Module Saved</h3>
          </div>
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
            <div className="p-4 rounded-xl bg-[#0D111A] border border-slate-800">
              <p className="text-xs text-slate-400">Score</p>
              <p className="font-mono text-2xl font-bold text-cyan-300 tabular-nums mt-1">{finalStats.score}%</p>
            </div>
            <div className="p-4 rounded-xl bg-[#0D111A] border border-slate-800">
              <p className="text-xs text-slate-400">Accuracy</p>
              <p className="font-mono text-2xl font-bold text-slate-100 tabular-nums mt-1">
                {finalStats.correctCount}/{finalStats.totalQuestions}
              </p>
            </div>
            <div className="p-4 rounded-xl bg-[#0D111A] border border-slate-800">
              <p className="text-xs text-slate-400">Avg Reflex</p>
              <p className="font-mono text-2xl font-bold text-amber-300 tabular-nums mt-1">{finalStats.avgReactionMs}ms</p>
            </div>
            <div className="p-4 rounded-xl bg-[#0D111A] border border-slate-800">
              <p className="text-xs text-slate-400">Total Time</p>
              <p className="font-mono text-2xl font-bold text-slate-100 tabular-nums mt-1">{finalStats.timeTakenSec}s</p>
            </div>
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
