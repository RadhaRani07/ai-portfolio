import React from 'react';
import { ShieldCheck, Heart, Sparkles, Terminal } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="border-t border-slate-800/80 bg-slate-950/60 py-12 mt-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-8">
          <div className="space-y-3 md:col-span-2">
            <div className="flex items-center gap-2">
              <Sparkles className="w-5 h-5 text-indigo-400" />
              <span className="font-bold text-base text-white">AI Portfolio Generator</span>
            </div>
            <p className="text-sm text-slate-400 max-w-md leading-relaxed">
              Transform your PDF or DOCX resume into a sleek, deployable personal portfolio website in seconds. Powered by Google Gemini AI with strict zero-hallucination verification.
            </p>
          </div>

          <div>
            <h4 className="text-xs font-mono font-bold uppercase tracking-wider text-slate-400 mb-3">Templates</h4>
            <ul className="space-y-2 text-sm text-slate-300">
              <li className="hover:text-indigo-400 transition cursor-pointer">Modern Developer (Dark)</li>
              <li className="hover:text-indigo-400 transition cursor-pointer">Minimal Professional (Editorial)</li>
              <li className="hover:text-indigo-400 transition cursor-pointer">Creative Developer (Vibrant)</li>
            </ul>
          </div>

          <div>
            <h4 className="text-xs font-mono font-bold uppercase tracking-wider text-slate-400 mb-3">Privacy & Trust</h4>
            <div className="p-3 rounded-xl bg-slate-900/60 border border-slate-800 text-xs text-slate-400 space-y-1.5">
              <div className="flex items-center gap-1.5 text-emerald-400 font-medium">
                <ShieldCheck className="w-4 h-4" />
                <span>Zero File Persistence</span>
              </div>
              <p>Uploaded resumes are processed in-memory and are never stored on any persistent database.</p>
            </div>
          </div>
        </div>

        <div className="border-t border-slate-800/60 pt-6 flex flex-col sm:flex-row items-center justify-between text-xs text-slate-500 font-mono">
          <p>© {new Date().getFullYear()} AI Portfolio Generator. Built for students, engineers, and creators.</p>
          <div className="flex items-center gap-1 mt-3 sm:mt-0">
            <span>Powered by Gemini AI</span>
            <span className="text-slate-700">•</span>
            <span>Standalone Export Ready</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
