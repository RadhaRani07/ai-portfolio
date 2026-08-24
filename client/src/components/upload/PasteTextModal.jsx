import React, { useState } from 'react';
import { X, Clipboard, ArrowRight, Sparkles } from 'lucide-react';
import { SAMPLE_RESUMES } from '../../utils/sampleData';

export default function PasteTextModal({ isOpen, onClose, onSubmitText }) {
  const [text, setText] = useState('');

  if (!isOpen) return null;

  const handleLoadSample = (key) => {
    setText(SAMPLE_RESUMES[key]?.rawText || '');
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!text.trim()) return;
    onSubmitText(text.trim());
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm">
      <div className="bg-slate-900 border border-slate-800 rounded-3xl w-full max-w-2xl overflow-hidden shadow-2xl animate-in fade-in zoom-in-95 duration-200">
        <div className="p-6 border-b border-slate-800 flex items-center justify-between">
          <div className="flex items-center gap-2.5">
            <div className="w-8 h-8 rounded-lg bg-indigo-500/10 border border-indigo-500/30 flex items-center justify-center">
              <Clipboard className="w-4 h-4 text-indigo-400" />
            </div>
            <div>
              <h3 className="font-bold text-base text-white">Paste Resume Text</h3>
              <p className="text-xs text-slate-400">Copy and paste the plain text of your resume</p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="p-1.5 rounded-lg text-slate-400 hover:text-white hover:bg-slate-800 transition"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="p-6 space-y-4">
          <div className="flex items-center justify-between text-xs">
            <span className="text-slate-400 font-mono">Load quick sample:</span>
            <div className="flex gap-2">
              <button
                type="button"
                onClick={() => handleLoadSample('softwareEngineer')}
                className="px-2.5 py-1 rounded bg-slate-800 hover:bg-slate-700 text-indigo-300 font-mono text-[11px] transition"
              >
                Full Stack Eng
              </button>
              <button
                type="button"
                onClick={() => handleLoadSample('aiEngineer')}
                className="px-2.5 py-1 rounded bg-slate-800 hover:bg-slate-700 text-emerald-300 font-mono text-[11px] transition"
              >
                AI Engineer
              </button>
            </div>
          </div>

          <textarea
            value={text}
            onChange={(e) => setText(e.target.value)}
            rows={12}
            placeholder="Paste your full resume text here (Name, Contact, Summary, Experience, Education, Projects, Skills)..."
            className="w-full p-4 rounded-2xl bg-slate-950 border border-slate-800 text-slate-100 text-sm font-mono focus:outline-none focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500 resize-none placeholder:text-slate-600"
          />

          <div className="flex items-center justify-between pt-2">
            <span className="text-xs text-slate-500 font-mono">
              {text.trim() ? `${text.trim().split(/\s+/).length} words` : 'Empty text'}
            </span>

            <div className="flex gap-3">
              <button
                type="button"
                onClick={onClose}
                className="px-4 py-2.5 rounded-xl border border-slate-700 text-slate-300 text-sm font-medium hover:bg-slate-800 transition"
              >
                Cancel
              </button>
              <button
                type="submit"
                disabled={!text.trim()}
                className="px-6 py-2.5 rounded-xl bg-indigo-600 hover:bg-indigo-500 disabled:opacity-50 disabled:cursor-not-allowed text-white text-sm font-semibold flex items-center gap-2 shadow-lg shadow-indigo-600/30 transition"
              >
                <Sparkles className="w-4 h-4" />
                <span>Extract with AI</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        </form>
      </div>
    </div>
  );
}
