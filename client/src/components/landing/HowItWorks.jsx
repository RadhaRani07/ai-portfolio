import React from 'react';
import { UploadCloud, Cpu, Sliders, Rocket } from 'lucide-react';

const STEPS = [
  {
    step: '01',
    icon: UploadCloud,
    title: 'Upload or Paste Resume',
    desc: 'Drag and drop your existing PDF, DOCX file, or paste raw text. In-memory processing ensures maximum privacy.',
    color: 'from-blue-500/20 to-indigo-500/20',
    border: 'border-blue-500/30',
    iconColor: 'text-blue-400'
  },
  {
    step: '02',
    icon: Cpu,
    title: 'Strict AI Extraction',
    desc: 'Gemini AI structures your career data into validated JSON with strict rules preventing fabricated facts or companies.',
    color: 'from-purple-500/20 to-pink-500/20',
    border: 'border-purple-500/30',
    iconColor: 'text-purple-400'
  },
  {
    step: '03',
    icon: Sliders,
    title: 'Review & Live Studio',
    desc: 'Edit any field, reorder projects, enhance bullet points with AI assistance, and select from 3 modern responsive templates.',
    color: 'from-cyan-500/20 to-teal-500/20',
    border: 'border-cyan-500/30',
    iconColor: 'text-cyan-400'
  },
  {
    step: '04',
    icon: Rocket,
    title: 'Deployable ZIP Export',
    desc: 'Download a clean, standalone website bundle (HTML/CSS/JS) ready for 1-click hosting on GitHub Pages, Vercel, or Netlify.',
    color: 'from-emerald-500/20 to-teal-500/20',
    border: 'border-emerald-500/30',
    iconColor: 'text-emerald-400'
  }
];

export default function HowItWorks() {
  return (
    <section id="how-it-works" className="py-16 sm:py-24 border-t border-slate-800/80 bg-slate-950/30">
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        <div className="text-center max-w-2xl mx-auto space-y-3 mb-16">
          <span className="text-xs font-mono font-bold uppercase tracking-wider text-indigo-400">Streamlined Workflow</span>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-white">How It Works</h2>
          <p className="text-slate-400 text-base">
            From raw resume to a high-converting developer portfolio in 4 simple steps.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {STEPS.map((item, idx) => {
            const Icon = item.icon;
            return (
              <div
                key={idx}
                className="relative p-6 rounded-2xl bg-slate-900/60 border border-slate-800 hover:border-slate-700 transition duration-300 flex flex-col justify-between group"
              >
                <div className="space-y-4">
                  <div className="flex items-center justify-between">
                    <div className={`w-12 h-12 rounded-xl bg-gradient-to-br ${item.color} border ${item.border} flex items-center justify-center`}>
                      <Icon className={`w-6 h-6 ${item.iconColor}`} />
                    </div>
                    <span className="font-mono text-2xl font-black text-slate-700 group-hover:text-slate-500 transition">
                      {item.step}
                    </span>
                  </div>
                  <h3 className="text-lg font-bold text-white group-hover:text-indigo-300 transition">
                    {item.title}
                  </h3>
                  <p className="text-sm text-slate-400 leading-relaxed">
                    {item.desc}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
