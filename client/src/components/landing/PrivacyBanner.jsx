import React from 'react';
import { ShieldCheck, Lock, Trash2, Key } from 'lucide-react';

export default function PrivacyBanner() {
  return (
    <section className="py-16 max-w-5xl mx-auto px-4 sm:px-6">
      <div className="p-8 sm:p-10 rounded-3xl bg-gradient-to-b from-slate-900/90 to-slate-950 border border-slate-800 relative overflow-hidden shadow-2xl">
        <div className="flex flex-col md:flex-row items-center gap-8">
          <div className="w-16 h-16 rounded-2xl bg-emerald-500/10 border border-emerald-500/30 flex items-center justify-center shrink-0">
            <ShieldCheck className="w-9 h-9 text-emerald-400" />
          </div>

          <div className="space-y-3 flex-1 text-center md:text-left">
            <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-emerald-500/10 text-emerald-400 text-xs font-mono font-semibold">
              <Lock className="w-3.5 h-3.5" />
              <span>100% Privacy Guarantee</span>
            </div>
            <h3 className="text-2xl font-bold text-white">
              Your Resume is Processed In-Memory Only
            </h3>
            <p className="text-sm text-slate-300 leading-relaxed">
              Your uploaded resume document is processed strictly in-memory for the duration of portfolio generation and is <strong>never stored on disk or persistent databases</strong>. No cookies, no tracking, and no unauthorized AI training on your personal contact data.
            </p>
          </div>

          <div className="flex flex-col gap-2 shrink-0 w-full sm:w-auto">
            <div className="p-3 rounded-xl bg-slate-950/80 border border-slate-800/80 flex items-center gap-2.5 text-xs text-slate-300">
              <Trash2 className="w-4 h-4 text-rose-400 shrink-0" />
              <span>Immediate memory garbage collection</span>
            </div>
            <div className="p-3 rounded-xl bg-slate-950/80 border border-slate-800/80 flex items-center gap-2.5 text-xs text-slate-300">
              <Key className="w-4 h-4 text-cyan-400 shrink-0" />
              <span>Zero client-side API key leakage</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
