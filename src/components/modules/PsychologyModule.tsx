import { useMemo, useState } from 'react';
import { CheckCircle2, Info, ShieldCheck } from 'lucide-react';
import { getPsychologyLessonForDay } from '../../data/logicAndPsych';

interface PsychologyModuleProps {
  dayNumber: number;
  onComplete: (result: {
    score: number;
    correctCount: number;
    totalQuestions: number;
    timeTakenSec: number;
    wrongItemIds: string[];
    details: string;
    lesson: ReturnType<typeof getPsychologyLessonForDay>;
    wasCorrect: boolean;
  }) => Promise<void>;
  onCancel: () => void;
}

export function PsychologyModule({ dayNumber, onComplete, onCancel }: PsychologyModuleProps) {
  const lesson = useMemo(() => getPsychologyLessonForDay(dayNumber), [dayNumber]);
  const [step, setStep] = useState<'lesson' | 'quiz' | 'result'>('lesson');
  const [selectedIdx, setSelectedIdx] = useState<number | null>(null);
  const [submitting, setSubmitting] = useState(false);
  const [startTime] = useState<number>(() => Date.now());
  const [isCorrect, setIsCorrect] = useState(false);

  async function handleSubmitQuiz() {
    if (selectedIdx === null || submitting) return;
    setSubmitting(true);
    const elapsed = Math.max(5, Math.round((Date.now() - startTime) / 1000));
    const right = selectedIdx === lesson.correctIndex;
    setIsCorrect(right);
    setStep('result');

    await onComplete({
      score: right ? 100 : 40,
      correctCount: right ? 1 : 0,
      totalQuestions: 1,
      timeTakenSec: elapsed,
      wrongItemIds: right ? [] : [`psych_day_${dayNumber}`],
      details: `Psychology (${lesson.topic} - ${lesson.title}): ${right ? 'Passed' : 'Needs Review'}`,
      lesson,
      wasCorrect: right,
    });
    setSubmitting(false);
  }

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-4 pb-4 border-b border-slate-800">
        <div>
          <p className="text-xs text-amber-300 font-medium">
            Compulsory Module · {lesson.topic} · Unlocks Day Completion &amp; Streak
          </p>
          <h2 className="text-xl sm:text-2xl font-bold text-slate-100 mt-1">{lesson.title}</h2>
        </div>
        <button
          type="button"
          onClick={onCancel}
          className="min-h-[44px] px-4 py-2 text-sm text-slate-300 hover:text-white border border-slate-800 rounded-xl transition-colors cursor-pointer"
        >
          Back
        </button>
      </div>

      {step === 'lesson' && (
        <div className="space-y-5">
          <div className="bg-[#131924] border border-slate-800 rounded-2xl p-6 space-y-4">
            <p className="text-xs text-cyan-400 font-semibold">Core Concept (Hinglish)</p>
            <p className="text-base text-slate-200 leading-relaxed">{lesson.hinglishLesson}</p>

            <div className="pt-3 border-t border-slate-800 space-y-2">
              <p className="text-xs text-slate-400 font-semibold">Mentalist Principle</p>
              <p className="text-sm text-cyan-200 leading-relaxed">{lesson.patrickJanePrinciple}</p>
            </div>
          </div>

          <div className="bg-amber-500/10 border border-amber-500/30 rounded-2xl p-4 flex items-start gap-3">
            <Info className="w-5 h-5 text-amber-300 shrink-0 mt-0.5" />
            <div className="space-y-1">
              <p className="text-sm font-semibold text-amber-200">Clues, Not Proof</p>
              <p className="text-sm text-amber-100/90">{lesson.clueNotProofReminder}</p>
            </div>
          </div>

          <div className="flex justify-end">
            <button
              type="button"
              onClick={() => setStep('quiz')}
              className="w-full sm:w-auto min-h-[48px] px-6 py-3 rounded-xl bg-cyan-500 text-slate-950 font-semibold text-sm hover:bg-cyan-400 transition-colors cursor-pointer"
            >
              Start Scenario Quiz
            </button>
          </div>
        </div>
      )}

      {(step === 'quiz' || step === 'result') && (
        <div className="space-y-5">
          <div className="bg-[#131924] border border-slate-800 rounded-2xl p-6 space-y-4">
            <p className="text-xs text-cyan-400 font-semibold">Real-World Scenario</p>
            <p className="text-base text-slate-100 leading-relaxed">{lesson.scenarioPrompt}</p>

            <div className="space-y-2.5 pt-2">
              {lesson.options.map((opt, idx) => {
                const picked = selectedIdx === idx;
                const right = idx === lesson.correctIndex;
                let style = 'bg-[#0D111A] border-slate-800 text-slate-300 hover:border-slate-700';
                if (step === 'quiz' && picked) {
                  style = 'bg-cyan-500/20 border-cyan-400 text-cyan-200';
                } else if (step === 'result' && right) {
                  style = 'bg-emerald-500/20 border-emerald-400 text-emerald-200';
                } else if (step === 'result' && picked && !right) {
                  style = 'bg-rose-500/20 border-rose-400 text-rose-200';
                }
                return (
                  <button
                    key={opt}
                    type="button"
                    disabled={step === 'result'}
                    onClick={() => setSelectedIdx(idx)}
                    className={`w-full min-h-[50px] px-4 py-3 rounded-xl text-sm text-left font-medium border transition-colors cursor-pointer ${style}`}
                  >
                    {opt}
                  </button>
                );
              })}
            </div>
          </div>

          {step === 'quiz' ? (
            <div className="flex justify-end">
              <button
                type="button"
                disabled={selectedIdx === null || submitting}
                onClick={handleSubmitQuiz}
                className="w-full sm:w-auto min-h-[48px] px-6 py-3 rounded-xl bg-cyan-500 text-slate-950 font-semibold text-sm hover:bg-cyan-400 disabled:opacity-50 transition-colors cursor-pointer"
              >
                {submitting ? 'Unlocking...' : 'Submit & Complete Psychology'}
              </button>
            </div>
          ) : (
            <div className="bg-[#131924] border border-slate-800 rounded-2xl p-6 space-y-4">
              <div className="flex items-center gap-3">
                {isCorrect ? (
                  <CheckCircle2 className="w-6 h-6 text-emerald-400 shrink-0" />
                ) : (
                  <ShieldCheck className="w-6 h-6 text-amber-400 shrink-0" />
                )}
                <div>
                  <h3 className="text-base font-bold text-slate-100">
                    {isCorrect ? 'Sharp Calibration! Psychology Gate Unlocked' : 'Good Learning Moment — Gate Unlocked & Queued for Review'}
                  </h3>
                  <p className="text-xs text-slate-400 mt-0.5">
                    Ye lesson spaced-repetition review queue mein add ho gaya hai taaki aapko hamesha yaad rahe.
                  </p>
                </div>
              </div>
              <p className="text-sm text-slate-300 bg-[#0D111A] border border-slate-800 rounded-xl p-4 leading-relaxed">
                {lesson.explanation}
              </p>
              <button
                type="button"
                onClick={onCancel}
                className="w-full sm:w-auto min-h-[48px] px-6 py-3 rounded-xl bg-cyan-500 text-slate-950 font-semibold text-sm hover:bg-cyan-400 transition-colors cursor-pointer"
              >
                Back to Daily Session
              </button>
            </div>
          )}
        </div>
      )}
    </div>
  );
}
