import { useMemo, useState } from 'react';
import { Activity, CheckCircle2, Eye, X } from 'lucide-react';
import { getBaselineQuestions } from '../data/logicAndPsych';
import { SKILL_LABELS, type SkillKey, type SkillRatings } from '../types/neurocore';

interface BaselineTestModalProps {
  isWeeklyRetest: boolean;
  onComplete: (result: {
    skillScores: SkillRatings;
    totalCorrect: number;
    totalQuestions: number;
    timeTakenSec: number;
  }) => Promise<void>;
  onClose?: () => void;
  canDismiss: boolean;
}

export function BaselineTestModal({
  isWeeklyRetest,
  onComplete,
  onClose,
  canDismiss,
}: BaselineTestModalProps) {
  const questions = useMemo(() => getBaselineQuestions(isWeeklyRetest), [isWeeklyRetest]);
  const [index, setIndex] = useState(0);
  const [showingSetup, setShowingSetup] = useState<boolean>(Boolean(questions[0]?.setupText));
  const [answers, setAnswers] = useState<Record<string, number>>({});
  const [startTime] = useState<number>(() => Date.now());
  const [submitting, setSubmitting] = useState(false);

  const current = questions[index];

  async function handleSelectOption(optIdx: number) {
    const nextAnswers = { ...answers, [current.id]: optIdx };
    setAnswers(nextAnswers);

    if (index + 1 < questions.length) {
      const nextQ = questions[index + 1];
      setIndex(index + 1);
      setShowingSetup(Boolean(nextQ.setupText));
      return;
    }

    // Score across all 5 skills
    setSubmitting(true);
    const elapsed = Math.max(10, Math.round((Date.now() - startTime) / 1000));
    let totalCorrect = 0;
    const skillScores: SkillRatings = {
      memory: 35,
      speed: 35,
      observation: 35,
      logic: 35,
      psychology: 35,
    };

    questions.forEach((q) => {
      const isRight = nextAnswers[q.id] === q.correctIndex;
      if (isRight) totalCorrect += 1;
      skillScores[q.skill as SkillKey] = isRight ? 78 : 38;
    });

    await onComplete({
      skillScores,
      totalCorrect,
      totalQuestions: questions.length,
      timeTakenSec: elapsed,
    });
    setSubmitting(false);
  }

  return (
    <div className="fixed inset-0 z-50 bg-black/80 backdrop-blur-sm flex items-center justify-center p-4 overflow-y-auto">
      <div className="w-full max-w-xl bg-[#131924] border border-slate-800 rounded-2xl p-6 space-y-5 my-auto">
        <div className="flex items-start justify-between gap-4">
          <div className="flex items-center gap-2.5">
            <Activity className="w-5 h-5 text-cyan-400 shrink-0" />
            <div>
              <h2 className="text-lg font-bold text-slate-100">
                {isWeeklyRetest ? 'Weekly Cognitive Retest' : 'NeuroCore Baseline Assessment'}
              </h2>
              <p className="text-xs text-slate-400 mt-0.5">
                {isWeeklyRetest
                  ? '7 din ki progress measure karein aur adaptive levels recalibrate karein'
                  : 'Aapki starting cognitive speed, memory aur observation calibrate karne ke liye 5 quick checks'}
              </p>
            </div>
          </div>
          {canDismiss && onClose && (
            <button
              type="button"
              onClick={onClose}
              aria-label="Close"
              className="min-h-[44px] min-w-[44px] flex items-center justify-center rounded-xl text-slate-400 hover:text-slate-100 cursor-pointer"
            >
              <X className="w-5 h-5" />
            </button>
          )}
        </div>

        <div className="flex items-center justify-between text-xs text-slate-400 border-y border-slate-800 py-2.5">
          <span>
            Step {index + 1} / {questions.length} · {SKILL_LABELS[current.skill]}
          </span>
          <span className="font-mono tabular-nums">{Math.round(((index + 1) / questions.length) * 100)}%</span>
        </div>

        {showingSetup && current.setupText ? (
          <div className="space-y-4">
            <div className="p-5 rounded-xl bg-[#0D111A] border border-cyan-500/30 space-y-2">
              <div className="flex items-center gap-2 text-xs text-cyan-300 font-semibold">
                <Eye className="w-4 h-4" />
                <span>Dhyan se padho aur yaad rakho</span>
              </div>
              <p className="text-base text-slate-100 font-medium leading-relaxed">{current.setupText}</p>
            </div>
            <button
              type="button"
              onClick={() => setShowingSetup(false)}
              className="w-full min-h-[48px] px-5 py-3 rounded-xl bg-cyan-500 text-slate-950 font-semibold text-sm hover:bg-cyan-400 transition-colors cursor-pointer"
            >
              Yaad Ho Gaya — Show Question
            </button>
          </div>
        ) : (
          <div className="space-y-4">
            <p className="text-base font-semibold text-slate-100 leading-relaxed">{current.prompt}</p>
            <div className="space-y-2.5">
              {current.options.map((opt, optIdx) => (
                <button
                  key={opt}
                  type="button"
                  disabled={submitting}
                  onClick={() => handleSelectOption(optIdx)}
                  className="w-full min-h-[48px] px-4 py-3 rounded-xl bg-[#0D111A] border border-slate-800 hover:border-cyan-400 text-left text-sm font-medium text-slate-200 transition-colors cursor-pointer flex items-center justify-between gap-2"
                >
                  <span>{opt}</span>
                  <CheckCircle2 className="w-4 h-4 text-slate-600 shrink-0" />
                </button>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
