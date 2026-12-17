import { useMemo, useState } from 'react';
import { CheckCircle2, Scale } from 'lucide-react';
import { getLogicCaseForDay } from '../../data/logicAndPsych';

interface LogicModuleProps {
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

export function LogicModule({ dayNumber, onComplete, onCancel }: LogicModuleProps) {
  const logicCase = useMemo(() => getLogicCaseForDay(dayNumber), [dayNumber]);
  const [answers, setAnswers] = useState<Record<string, number>>({});
  const [submitted, setSubmitted] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [startTime] = useState<number>(() => Date.now());
  const [stats, setStats] = useState<{ score: number; correctCount: number; totalQuestions: number; timeTakenSec: number } | null>(null);

  const allAnswered = logicCase.questions.every((q) => answers[q.id] !== undefined);

  async function handleSubmit() {
    if (submitting) return;
    setSubmitting(true);
    const elapsed = Math.max(5, Math.round((Date.now() - startTime) / 1000));
    let correct = 0;
    const wrongIds: string[] = [];

    logicCase.questions.forEach((q) => {
      if (answers[q.id] === q.correctIndex) {
        correct += 1;
      } else {
        wrongIds.push(q.id);
      }
    });

    const total = logicCase.questions.length;
    const score = Math.round((correct / total) * 100);
    setStats({ score, correctCount: correct, totalQuestions: total, timeTakenSec: elapsed });
    setSubmitted(true);

    await onComplete({
      score,
      correctCount: correct,
      totalQuestions: total,
      timeTakenSec: elapsed,
      wrongItemIds: wrongIds,
      details: `Logic Case (${logicCase.title}): ${correct}/${total}`,
    });
    setSubmitting(false);
  }

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-4 pb-4 border-b border-slate-800">
        <div>
          <p className="text-xs text-cyan-400 font-medium">Module 04 · Logical Deduction Case</p>
          <h2 className="text-xl sm:text-2xl font-bold text-slate-100 mt-1">{logicCase.title}</h2>
        </div>
        <button
          type="button"
          onClick={onCancel}
          className="min-h-[44px] px-4 py-2 text-sm text-slate-300 hover:text-white border border-slate-800 rounded-xl transition-colors cursor-pointer"
        >
          Back
        </button>
      </div>

      <div className="bg-[#131924] border border-slate-800 rounded-2xl p-5 space-y-4">
        <div className="flex items-start gap-2.5">
          <Scale className="w-5 h-5 text-cyan-400 shrink-0 mt-0.5" />
          <p className="text-sm text-slate-300">{logicCase.hinglishBrief}</p>
        </div>

        <div className="space-y-2.5 pt-2">
          <p className="text-xs font-semibold text-slate-400">Case Clues</p>
          {logicCase.clues.map((clue, idx) => (
            <div key={idx} className="p-3.5 rounded-xl bg-[#0D111A] border border-slate-800/80 text-sm text-slate-200 leading-relaxed">
              <span className="font-mono text-cyan-400 mr-2">{idx + 1}.</span>
              {clue}
            </div>
          ))}
        </div>
      </div>

      <div className="space-y-4">
        {logicCase.questions.map((q, qIdx) => (
          <div key={q.id} className="bg-[#131924] border border-slate-800 rounded-2xl p-5 space-y-3">
            <p className="text-sm font-semibold text-slate-100">
              {qIdx + 1}. {q.prompt}
            </p>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
              {q.options.map((opt, optIdx) => {
                const selected = answers[q.id] === optIdx;
                const isRight = q.correctIndex === optIdx;
                let style = 'bg-[#0D111A] border-slate-800 text-slate-300 hover:border-slate-700';
                if (!submitted && selected) {
                  style = 'bg-cyan-500/20 border-cyan-400 text-cyan-200';
                } else if (submitted && isRight) {
                  style = 'bg-emerald-500/20 border-emerald-400 text-emerald-200';
                } else if (submitted && selected && !isRight) {
                  style = 'bg-rose-500/20 border-rose-400 text-rose-200';
                }

                return (
                  <button
                    key={opt}
                    type="button"
                    disabled={submitted}
                    onClick={() => setAnswers((prev) => ({ ...prev, [q.id]: optIdx }))}
                    className={`min-h-[48px] px-4 py-2.5 rounded-xl text-sm text-left font-medium border transition-colors cursor-pointer ${style}`}
                  >
                    {opt}
                  </button>
                );
              })}
            </div>
            {submitted && (
              <p className="text-xs text-slate-300 bg-[#0D111A] border border-slate-800 rounded-xl p-3">
                <strong className="text-cyan-300">Deduction:</strong> {q.explanation}
              </p>
            )}
          </div>
        ))}
      </div>

      {!submitted ? (
        <div className="flex justify-end">
          <button
            type="button"
            disabled={!allAnswered || submitting}
            onClick={handleSubmit}
            className="w-full sm:w-auto min-h-[48px] px-6 py-3 rounded-xl bg-cyan-500 text-slate-950 font-semibold text-sm hover:bg-cyan-400 disabled:opacity-50 transition-colors cursor-pointer"
          >
            {submitting ? 'Saving...' : 'Submit Deduction'}
          </button>
        </div>
      ) : (
        stats && (
          <div className="bg-[#131924] border border-slate-800 rounded-2xl p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div className="flex items-center gap-3">
              <CheckCircle2 className="w-6 h-6 text-emerald-400 shrink-0" />
              <div>
                <p className="text-sm font-bold text-slate-100">Logic Case Saved</p>
                <p className="text-xs text-slate-400 font-mono tabular-nums">
                  Score {stats.score}% · {stats.correctCount}/{stats.totalQuestions} · {stats.timeTakenSec}s
                </p>
              </div>
            </div>
            <button
              type="button"
              onClick={onCancel}
              className="min-h-[48px] px-6 py-3 rounded-xl bg-cyan-500 text-slate-950 font-semibold text-sm hover:bg-cyan-400 transition-colors cursor-pointer"
            >
              Continue Daily Session
            </button>
          </div>
        )
      )}
    </div>
  );
}
