import { useMemo, useState } from 'react';
import { CheckCircle2, RotateCcw } from 'lucide-react';
import { type SpacedReviewItem, getTodayDateKey } from '../types/neurocore';

interface SpacedReviewViewProps {
  items: SpacedReviewItem[];
  onGradeItem: (item: SpacedReviewItem, wasCorrect: boolean) => Promise<void>;
}

export function SpacedReviewView({ items, onGradeItem }: SpacedReviewViewProps) {
  const today = getTodayDateKey();
  const [filter, setFilter] = useState<'due' | 'all'>('due');
  const [activeIndex, setActiveIndex] = useState(0);
  const [selectedOpt, setSelectedOpt] = useState<number | null>(null);
  const [graded, setGraded] = useState(false);
  const [submitting, setSubmitting] = useState(false);

  const dueItems = useMemo(() => items.filter((item) => item.nextReviewDate <= today), [items, today]);
  const visibleList = filter === 'due' ? dueItems : items;
  const currentItem = visibleList[activeIndex] ?? visibleList[0] ?? null;

  async function handleSelectAnswer(optIdx: number) {
    if (graded || submitting || !currentItem) return;
    setSelectedOpt(optIdx);
    setGraded(true);
    setSubmitting(true);
    await onGradeItem(currentItem, optIdx === currentItem.correctIndex);
    setSubmitting(false);
  }

  function handleNext() {
    setSelectedOpt(null);
    setGraded(false);
    if (visibleList.length <= 1) {
      setActiveIndex(0);
      return;
    }
    setActiveIndex((prev) => (prev + 1 >= visibleList.length ? 0 : prev + 1));
  }

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-slate-100">Spaced Review Queue</h1>
          <p className="text-sm text-slate-400 mt-1">
            Purane Psychology lessons aur pichhle wrong answers ko scientific intervals (1d → 3d → 7d+) par revise karo.
          </p>
        </div>

        <div className="flex items-center gap-1 p-1 bg-[#131924] border border-slate-800 rounded-xl">
          <button
            type="button"
            onClick={() => {
              setFilter('due');
              setActiveIndex(0);
              setSelectedOpt(null);
              setGraded(false);
            }}
            className={`min-h-[40px] px-3.5 py-1.5 rounded-lg text-xs font-semibold transition-colors cursor-pointer ${
              filter === 'due' ? 'bg-cyan-500 text-slate-950' : 'text-slate-300 hover:text-white'
            }`}
          >
            Due Today ({dueItems.length})
          </button>
          <button
            type="button"
            onClick={() => {
              setFilter('all');
              setActiveIndex(0);
              setSelectedOpt(null);
              setGraded(false);
            }}
            className={`min-h-[40px] px-3.5 py-1.5 rounded-lg text-xs font-semibold transition-colors cursor-pointer ${
              filter === 'all' ? 'bg-cyan-500 text-slate-950' : 'text-slate-300 hover:text-white'
            }`}
          >
            All Saved ({items.length})
          </button>
        </div>
      </div>

      {!currentItem ? (
        <div className="bg-[#131924] border border-slate-800 rounded-2xl p-8 text-center space-y-3">
          <CheckCircle2 className="w-10 h-10 text-emerald-400 mx-auto" />
          <h2 className="text-lg font-bold text-slate-100">
            {items.length === 0 ? 'Abhi Koi Review Card Nahi Hai' : 'Aaj Ke Sabhi Due Reviews Complete Hain'}
          </h2>
          <p className="text-sm text-slate-400 max-w-md mx-auto">
            Jab aap daily Psychology lessons complete karoge ya kisi drill mein koi sawaal miss hoga, wo automatically yahan schedule ho jayega.
          </p>
        </div>
      ) : (
        <div className="bg-[#131924] border border-slate-800 rounded-2xl p-6 space-y-5">
          <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-slate-400 border-b border-slate-800 pb-3">
            <span>
              {currentItem.category.replace('_', ' ')} · {currentItem.title}
            </span>
            <span className="font-mono tabular-nums">
              Interval: {currentItem.intervalDays}d · Next: {currentItem.nextReviewDate}
            </span>
          </div>

          <p className="text-base font-semibold text-slate-100 leading-relaxed">{currentItem.prompt}</p>

          <div className="space-y-2.5">
            {currentItem.options.map((opt, idx) => {
              const picked = selectedOpt === idx;
              const right = idx === currentItem.correctIndex;
              let style = 'bg-[#0D111A] border-slate-800 text-slate-300 hover:border-slate-700';
              if (graded && right) {
                style = 'bg-emerald-500/20 border-emerald-400 text-emerald-200';
              } else if (graded && picked && !right) {
                style = 'bg-rose-500/20 border-rose-400 text-rose-200';
              }

              return (
                <button
                  key={opt}
                  type="button"
                  disabled={graded || submitting}
                  onClick={() => handleSelectAnswer(idx)}
                  className={`w-full min-h-[48px] px-4 py-3 rounded-xl text-sm text-left font-medium border transition-colors cursor-pointer ${style}`}
                >
                  {opt}
                </button>
              );
            })}
          </div>

          {graded && (
            <div className="space-y-4 pt-2">
              <div className="p-4 rounded-xl bg-[#0D111A] border border-slate-800 text-sm text-slate-300 leading-relaxed">
                <strong className="text-cyan-300">Review Note:</strong> {currentItem.explanation}
              </div>
              <button
                type="button"
                onClick={handleNext}
                className="min-h-[46px] inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-cyan-500 text-slate-950 font-semibold text-sm hover:bg-cyan-400 transition-colors cursor-pointer"
              >
                <RotateCcw className="w-4 h-4" />
                Next Review Card
              </button>
            </div>
          )}
        </div>
      )}
    </div>
  );
}
