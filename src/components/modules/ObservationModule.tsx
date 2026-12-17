import { useEffect, useMemo, useState } from 'react';
import { CheckCircle2, Clock, Eye, EyeOff } from 'lucide-react';
import { getObservationSceneForDay } from '../../data/observationScenes';
import { VisualSceneCanvas } from '../VisualSceneCanvas';

interface ObservationModuleProps {
  dayNumber: number;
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

export function ObservationModule({ dayNumber, onComplete, onCancel }: ObservationModuleProps) {
  const scene = useMemo(() => getObservationSceneForDay(dayNumber), [dayNumber]);

  const [phase, setPhase] = useState<'observe' | 'quiz' | 'summary'>('observe');
  const [secondsLeft, setSecondsLeft] = useState(30);
  const [answers, setAnswers] = useState<Record<string, number>>({});
  const [quizStartTime, setQuizStartTime] = useState<number>(() => Date.now());
  const [submitting, setSubmitting] = useState(false);
  const [resultStats, setResultStats] = useState<{
    score: number;
    correctCount: number;
    totalQuestions: number;
    timeTakenSec: number;
  } | null>(null);

  useEffect(() => {
    if (phase !== 'observe') return;
    if (secondsLeft <= 0) {
      setQuizStartTime(Date.now());
      setPhase('quiz');
      return;
    }
    const timer = window.setTimeout(() => setSecondsLeft((s) => s - 1), 1000);
    return () => window.clearTimeout(timer);
  }, [phase, secondsLeft]);

  function handleHideEarly() {
    setQuizStartTime(Date.now());
    setPhase('quiz');
  }

  async function handleSubmitQuiz() {
    if (submitting) return;
    setSubmitting(true);
    const studyTime = 30 - secondsLeft;
    const recallTime = Math.max(4, Math.round((Date.now() - quizStartTime) / 1000));
    const totalTime = studyTime + recallTime;

    let correct = 0;
    const wrongIds: string[] = [];

    scene.questions.forEach((q) => {
      if (answers[q.id] === q.correctIndex) {
        correct += 1;
      } else {
        wrongIds.push(q.id);
      }
    });

    const total = scene.questions.length;
    const score = Math.round((correct / total) * 100);
    setResultStats({ score, correctCount: correct, totalQuestions: total, timeTakenSec: totalTime });
    setPhase('summary');

    await onComplete({
      score,
      correctCount: correct,
      totalQuestions: total,
      timeTakenSec: totalTime,
      wrongItemIds: wrongIds,
      details: `Observation (${scene.title}): ${correct}/${total} recalled`,
    });
    setSubmitting(false);
  }

  const allAnswered = scene.questions.every((q) => answers[q.id] !== undefined);

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-4 pb-4 border-b border-slate-800">
        <div>
          <p className="text-xs text-cyan-400 font-medium">Module 03 · 30-Second Visual Observation</p>
          <h2 className="text-xl sm:text-2xl font-bold text-slate-100 mt-1">{scene.title}</h2>
        </div>
        <div className="flex items-center gap-3">
          {phase === 'observe' && (
            <div className="flex items-center gap-2 font-mono text-sm tabular-nums text-amber-300 bg-slate-900 border border-slate-800 px-3 py-1.5 rounded-lg">
              <Clock className="w-4 h-4" />
              <span>{secondsLeft}s</span>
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

      {phase === 'observe' && (
        <div className="space-y-4">
          <div className="bg-[#131924] border border-slate-800 rounded-2xl p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <div className="flex items-start gap-2.5">
              <Eye className="w-5 h-5 text-cyan-400 shrink-0 mt-0.5" />
              <p className="text-sm text-slate-300">{scene.hinglishBrief}</p>
            </div>
            <span className="font-mono text-xs text-slate-400 tabular-nums whitespace-nowrap">
              Auto-hide in {secondsLeft}s
            </span>
          </div>

          <div className="w-full h-1.5 bg-slate-800 rounded-full overflow-hidden">
            <div
              className="h-full bg-cyan-400 transition-all duration-1000 ease-linear"
              style={{ width: `${(secondsLeft / 30) * 100}%` }}
            />
          </div>

          <VisualSceneCanvas scene={scene} />

          <div className="flex justify-end">
            <button
              type="button"
              onClick={handleHideEarly}
              className="w-full sm:w-auto min-h-[48px] inline-flex items-center justify-center gap-2 px-5 py-3 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-100 text-sm font-medium transition-colors cursor-pointer"
            >
              <EyeOff className="w-4 h-4" />
              Hide Scene &amp; Answer Now
            </button>
          </div>
        </div>
      )}

      {phase === 'quiz' && (
        <div className="space-y-5">
          <div className="bg-[#131924] border border-slate-800 rounded-2xl p-4 flex items-center gap-3 text-sm text-slate-300">
            <EyeOff className="w-5 h-5 text-cyan-400 shrink-0" />
            <span>Scene ab hidden hai. Apni mental photograph se har sawaal ka jawab do.</span>
          </div>

          <div className="space-y-4">
            {scene.questions.map((q, qIdx) => (
              <div key={q.id} className="bg-[#131924] border border-slate-800 rounded-2xl p-5 space-y-3">
                <p className="text-sm font-semibold text-slate-100">
                  {qIdx + 1}. {q.prompt}
                </p>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                  {q.options.map((opt, optIdx) => (
                    <button
                      key={opt}
                      type="button"
                      onClick={() => setAnswers((prev) => ({ ...prev, [q.id]: optIdx }))}
                      className={`min-h-[46px] px-4 py-2.5 rounded-xl text-sm text-left font-medium border transition-colors cursor-pointer ${
                        answers[q.id] === optIdx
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

          <div className="flex justify-end">
            <button
              type="button"
              disabled={!allAnswered || submitting}
              onClick={handleSubmitQuiz}
              className="w-full sm:w-auto min-h-[48px] px-6 py-3 rounded-xl bg-cyan-500 text-slate-950 font-semibold text-sm hover:bg-cyan-400 disabled:opacity-50 transition-colors cursor-pointer"
            >
              {submitting ? 'Saving...' : 'Submit Observation Recall'}
            </button>
          </div>
        </div>
      )}

      {phase === 'summary' && resultStats && (
        <div className="space-y-5">
          <div className="bg-[#131924] border border-slate-800 rounded-2xl p-6 space-y-4">
            <div className="flex items-center gap-3 text-emerald-400">
              <CheckCircle2 className="w-6 h-6" />
              <h3 className="text-lg font-bold text-slate-100">Observation Module Saved</h3>
            </div>
            <div className="grid grid-cols-3 gap-3">
              <div className="p-4 rounded-xl bg-[#0D111A] border border-slate-800">
                <p className="text-xs text-slate-400">Score</p>
                <p className="font-mono text-2xl font-bold text-cyan-300 tabular-nums mt-1">{resultStats.score}%</p>
              </div>
              <div className="p-4 rounded-xl bg-[#0D111A] border border-slate-800">
                <p className="text-xs text-slate-400">Recalled</p>
                <p className="font-mono text-2xl font-bold text-slate-100 tabular-nums mt-1">
                  {resultStats.correctCount}/{resultStats.totalQuestions}
                </p>
              </div>
              <div className="p-4 rounded-xl bg-[#0D111A] border border-slate-800">
                <p className="text-xs text-slate-400">Time</p>
                <p className="font-mono text-2xl font-bold text-slate-100 tabular-nums mt-1">{resultStats.timeTakenSec}s</p>
              </div>
            </div>
          </div>

          <div className="bg-[#131924] border border-slate-800 rounded-2xl p-5 space-y-3">
            <p className="text-sm font-semibold text-slate-200">Scene Review &amp; Explanations</p>
            <VisualSceneCanvas scene={scene} />
            <div className="space-y-3 pt-2">
              {scene.questions.map((q) => {
                const picked = answers[q.id];
                const isRight = picked === q.correctIndex;
                return (
                  <div key={q.id} className="p-3.5 rounded-xl bg-[#0D111A] border border-slate-800 space-y-1">
                    <p className="text-sm font-medium text-slate-100">{q.prompt}</p>
                    <p className={`text-xs font-medium ${isRight ? 'text-emerald-400' : 'text-rose-400'}`}>
                      {isRight
                        ? `Correct: ${q.options[q.correctIndex]}`
                        : `Your answer: ${q.options[picked] ?? '-'} · Correct: ${q.options[q.correctIndex]}`}
                    </p>
                    <p className="text-xs text-slate-400">{q.explanation}</p>
                  </div>
                );
              })}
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
