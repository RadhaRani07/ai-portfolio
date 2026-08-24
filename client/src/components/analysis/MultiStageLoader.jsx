import React, { useEffect, useState } from 'react';
import { FileText, BrainCircuit, UserCheck, LayoutTemplate, CheckCircle2, Loader2, Sparkles } from 'lucide-react';

const STAGES = [
  { id: 1, title: 'Reading resume document', desc: 'Extracting clean text buffer and metadata', icon: FileText },
  { id: 2, title: 'Extracting factual information', desc: 'Parsing experience, skills, projects, and credentials', icon: BrainCircuit },
  { id: 3, title: 'Structuring career profile', desc: 'Validating Zod schema and anti-hallucination constraints', icon: UserCheck },
  { id: 4, title: 'Preparing live portfolio studio', desc: 'Compiling responsive template components', icon: LayoutTemplate },
];

export default function MultiStageLoader({ onComplete, autoAdvance = true }) {
  const [currentStageIndex, setCurrentStageIndex] = useState(0);

  useEffect(() => {
    if (!autoAdvance) return;

    const intervals = [700, 1100, 900, 600];

    const timer = setTimeout(() => {
      if (currentStageIndex < STAGES.length - 1) {
        setCurrentStageIndex((prev) => prev + 1);
      } else {
        if (onComplete) onComplete();
      }
    }, intervals[currentStageIndex] || 800);

    return () => clearTimeout(timer);
  }, [currentStageIndex, autoAdvance, onComplete]);

  return (
    <div className="max-w-2xl mx-auto px-4 py-16 sm:py-24 text-center space-y-10">
      {/* Animated Glowing Orb & Title */}
      <div className="space-y-4">
        <div className="relative w-20 h-20 mx-auto">
          <div className="absolute inset-0 rounded-3xl bg-indigo-500/20 blur-xl animate-pulse" />
          <div className="relative w-full h-full rounded-3xl bg-gradient-to-tr from-indigo-600 to-cyan-500 p-0.5 shadow-2xl flex items-center justify-center">
            <div className="w-full h-full bg-slate-950 rounded-[22px] flex items-center justify-center">
              <Sparkles className="w-8 h-8 text-indigo-400 animate-spin duration-1000" style={{ animationDuration: '4s' }} />
            </div>
          </div>
        </div>

        <h2 className="text-3xl sm:text-4xl font-extrabold text-white">Analyzing Your Resume...</h2>
        <p className="text-slate-400 text-sm max-w-md mx-auto">
          Our zero-hallucination AI engine is extracting and structuring your exact career data.
        </p>
      </div>

      {/* Stages Progression Card */}
      <div className="p-6 sm:p-8 rounded-3xl bg-slate-900/80 border border-slate-800 text-left shadow-2xl space-y-5">
        {STAGES.map((stage, idx) => {
          const isDone = idx < currentStageIndex;
          const isCurrent = idx === currentStageIndex;
          const isPending = idx > currentStageIndex;
          const Icon = stage.icon;

          return (
            <div
              key={stage.id}
              className={`flex items-start gap-4 p-3.5 rounded-2xl transition duration-300 ${
                isCurrent
                  ? 'bg-indigo-950/40 border border-indigo-500/30'
                  : 'bg-transparent border border-transparent'
              }`}
            >
              <div
                className={`w-9 h-9 rounded-xl flex items-center justify-center shrink-0 transition ${
                  isDone
                    ? 'bg-emerald-500/20 text-emerald-400 border border-emerald-500/30'
                    : isCurrent
                    ? 'bg-indigo-600 text-white shadow-lg shadow-indigo-600/40'
                    : 'bg-slate-800 text-slate-600 border border-slate-700/50'
                }`}
              >
                {isDone ? (
                  <CheckCircle2 className="w-5 h-5" />
                ) : isCurrent ? (
                  <Loader2 className="w-5 h-5 animate-spin" />
                ) : (
                  <Icon className="w-4 h-4" />
                )}
              </div>

              <div className="space-y-0.5 flex-1">
                <div className="flex items-center justify-between">
                  <h3
                    className={`text-sm font-bold transition ${
                      isDone
                        ? 'text-slate-200'
                        : isCurrent
                        ? 'text-indigo-300'
                        : 'text-slate-500'
                    }`}
                  >
                    {stage.title}
                  </h3>
                  {isDone && <span className="text-[11px] font-mono text-emerald-400 font-semibold">Done</span>}
                  {isCurrent && <span className="text-[11px] font-mono text-indigo-400 animate-pulse">In Progress</span>}
                </div>
                <p className="text-xs text-slate-400">{stage.desc}</p>
              </div>
            </div>
          );
        })}
      </div>

      <div className="text-xs text-slate-500 font-mono flex items-center justify-center gap-2">
        <span className="w-2 h-2 rounded-full bg-emerald-400"></span>
        <span>Anti-hallucination verification active</span>
      </div>
    </div>
  );
}
