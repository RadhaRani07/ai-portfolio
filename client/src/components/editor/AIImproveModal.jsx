import React, { useState } from 'react';
import { X, Sparkles, Check, ArrowRight, Loader2, ShieldCheck } from 'lucide-react';
import { improveResumeText } from '../../services/api';

export default function AIImproveModal({ isOpen, onClose, originalText, type = 'bullet', onApply }) {
  const [tone, setTone] = useState('action-oriented');
  const [improvedText, setImprovedText] = useState('');
  const [changesMade, setChangesMade] = useState('');
  const [isAiAssisted, setIsAiAssisted] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState(null);

  if (!isOpen) return null;

  const handleGenerate = async () => {
    setIsLoading(true);
    setError(null);
    try {
      const res = await improveResumeText({
        text: originalText,
        type,
        tone
      });
      setImprovedText(res.improvedText);
      setChangesMade(res.changesMade);
      setIsAiAssisted(res.aiAssisted);
    } catch (err) {
      setError(err.message || 'Failed to improve text.');
    } finally {
      setIsLoading(false);
    }
  };

  const handleApply = () => {
    if (improvedText) {
      onApply(improvedText);
      onClose();
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm">
      <div className="bg-slate-900 border border-slate-800 rounded-3xl w-full max-w-2xl overflow-hidden shadow-2xl animate-in fade-in zoom-in-95 duration-200 space-y-4">
        {/* Modal Header */}
        <div className="p-6 border-b border-slate-800 flex items-center justify-between">
          <div className="flex items-center gap-2.5">
            <div className="w-8 h-8 rounded-lg bg-indigo-500/10 border border-indigo-500/30 flex items-center justify-center">
              <Sparkles className="w-4 h-4 text-indigo-400" />
            </div>
            <div>
              <h3 className="font-bold text-base text-white">AI Grounded Polish</h3>
              <p className="text-xs text-slate-400">Enhance wording while strictly preserving your factual claims</p>
            </div>
          </div>
          <button onClick={onClose} className="p-1.5 rounded-lg text-slate-400 hover:text-white hover:bg-slate-800">
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="px-6 space-y-4">
          {/* Tone Selector */}
          <div className="space-y-1.5">
            <label className="text-xs font-semibold text-slate-300 font-mono">Tone & Style</label>
            <div className="grid grid-cols-3 gap-2">
              {[
                { id: 'action-oriented', label: 'Action-Oriented' },
                { id: 'concise', label: 'Concise & Punchy' },
                { id: 'technical', label: 'Technical Depth' },
              ].map((t) => (
                <button
                  key={t.id}
                  type="button"
                  onClick={() => setTone(t.id)}
                  className={`py-2 px-3 rounded-xl text-xs font-medium border transition ${
                    tone === t.id
                      ? 'bg-indigo-600/30 border-indigo-500 text-indigo-200'
                      : 'bg-slate-950 border-slate-800 text-slate-400 hover:text-slate-200'
                  }`}
                >
                  {t.label}
                </button>
              ))}
            </div>
          </div>

          {/* Original vs Improved Comparison */}
          <div className="space-y-3">
            <div>
              <span className="text-xs text-slate-400 font-mono">Original Text:</span>
              <div className="p-3.5 rounded-xl bg-slate-950 border border-slate-800 text-slate-300 text-xs leading-relaxed mt-1">
                {originalText}
              </div>
            </div>

            {improvedText && (
              <div className="space-y-1.5 animate-in fade-in duration-300">
                <div className="flex items-center justify-between">
                  <span className="text-xs text-emerald-400 font-mono font-semibold flex items-center gap-1.5">
                    <Sparkles className="w-3.5 h-3.5" />
                    AI-Polished Version
                  </span>
                  <span className="px-2 py-0.5 rounded text-[10px] font-mono bg-emerald-500/10 text-emerald-300 border border-emerald-500/20">
                    Grounded In Resume Facts
                  </span>
                </div>
                <textarea
                  value={improvedText}
                  onChange={(e) => setImprovedText(e.target.value)}
                  rows={4}
                  className="w-full p-3.5 rounded-xl bg-indigo-950/20 border border-indigo-500/40 text-slate-100 text-xs leading-relaxed focus:outline-none focus:border-indigo-400"
                />
                {changesMade && (
                  <p className="text-[11px] text-slate-400 font-mono">
                    💡 <span className="text-slate-300">{changesMade}</span>
                  </p>
                )}
              </div>
            )}
          </div>

          {error && (
            <div className="p-3 rounded-xl bg-rose-500/10 border border-rose-500/30 text-rose-300 text-xs">
              {error}
            </div>
          )}

          {/* Anti-hallucination note */}
          <div className="p-3 rounded-xl bg-slate-950 border border-slate-800 flex items-center gap-2 text-[11px] text-slate-400">
            <ShieldCheck className="w-4 h-4 text-emerald-400 shrink-0" />
            <span>AI does not invent new companies, metrics, or years.</span>
          </div>
        </div>

        {/* Modal Footer */}
        <div className="p-6 border-t border-slate-800 flex items-center justify-between">
          <button
            type="button"
            onClick={onClose}
            className="px-4 py-2 rounded-xl text-xs text-slate-400 hover:text-white border border-slate-800"
          >
            Cancel
          </button>

          <div className="flex gap-3">
            {!improvedText ? (
              <button
                type="button"
                onClick={handleGenerate}
                disabled={isLoading}
                className="px-5 py-2.5 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white text-xs font-semibold flex items-center gap-2 shadow-lg shadow-indigo-600/30 transition disabled:opacity-50"
              >
                {isLoading ? <Loader2 className="w-4 h-4 animate-spin" /> : <Sparkles className="w-4 h-4" />}
                <span>Generate Polish</span>
              </button>
            ) : (
              <>
                <button
                  type="button"
                  onClick={handleGenerate}
                  disabled={isLoading}
                  className="px-4 py-2.5 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-200 text-xs font-medium transition"
                >
                  Regenerate
                </button>
                <button
                  type="button"
                  onClick={handleApply}
                  className="px-5 py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white text-xs font-bold flex items-center gap-2 shadow-lg shadow-emerald-600/30 transition"
                >
                  <Check className="w-4 h-4" />
                  <span>Apply to Resume</span>
                </button>
              </>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
