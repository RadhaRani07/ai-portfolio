import React from 'react';
import { Upload, Cpu, FileCheck2, LayoutTemplate, Edit3, Download, Check } from 'lucide-react';

const STEPS = [
  { id: 1, label: 'Upload', icon: Upload },
  { id: 2, label: 'AI Analysis', icon: Cpu },
  { id: 3, label: 'Review & Edit', icon: FileCheck2 },
  { id: 4, label: 'Template', icon: LayoutTemplate },
  { id: 5, label: 'Live Studio', icon: Edit3 },
  { id: 6, label: 'Export', icon: Download },
];

export default function StepTracker({ currentStep, onStepClick }) {
  // Only show wizard tracker if not on landing page (step > 0)
  if (currentStep === 0) return null;

  return (
    <div className="w-full bg-[#0d1322]/90 border-b border-slate-800/80 sticky top-16 z-40 backdrop-blur-md">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 py-3">
        <div className="flex items-center justify-between overflow-x-auto no-scrollbar gap-2 sm:gap-4">
          {STEPS.map((step, idx) => {
            const isCompleted = currentStep > step.id;
            const isCurrent = currentStep === step.id;
            const isAccessible = isCompleted || isCurrent;
            const Icon = step.icon;

            return (
              <div key={step.id} className="flex items-center flex-1 last:flex-none min-w-max">
                <button
                  type="button"
                  disabled={!isCompleted}
                  onClick={() => isCompleted && onStepClick(step.id)}
                  className={`flex items-center gap-2 group text-left focus:outline-none transition ${
                    isCurrent
                      ? 'text-indigo-400 font-semibold'
                      : isCompleted
                      ? 'text-slate-300 hover:text-white cursor-pointer'
                      : 'text-slate-600 cursor-not-allowed'
                  }`}
                >
                  <div
                    className={`w-7 h-7 rounded-lg flex items-center justify-center text-xs transition duration-200 ${
                      isCurrent
                        ? 'bg-indigo-600 text-white shadow-md shadow-indigo-600/30 ring-2 ring-indigo-400/40'
                        : isCompleted
                        ? 'bg-emerald-500/20 text-emerald-400 border border-emerald-500/30'
                        : 'bg-slate-800 text-slate-500 border border-slate-700/50'
                    }`}
                  >
                    {isCompleted ? <Check className="w-3.5 h-3.5" /> : <Icon className="w-3.5 h-3.5" />}
                  </div>
                  <span className="text-xs tracking-tight hidden sm:inline">{step.label}</span>
                </button>

                {idx < STEPS.length - 1 && (
                  <div
                    className={`h-[2px] flex-1 mx-2 sm:mx-3 min-w-4 transition-colors ${
                      currentStep > step.id ? 'bg-emerald-500/40' : 'bg-slate-800'
                    }`}
                  />
                )}
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
