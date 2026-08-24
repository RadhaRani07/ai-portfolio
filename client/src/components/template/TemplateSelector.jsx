import React from 'react';
import { Check, Sparkles, ArrowRight, LayoutTemplate } from 'lucide-react';

const TEMPLATES = [
  {
    id: 'modern-developer',
    name: 'Modern Developer',
    subtitle: 'Cyber Accents & Dark Slate',
    desc: 'High-contrast dark theme with glowing neon indigo & cyan accents, interactive terminal tags, and crisp glass cards.',
    themeBg: 'bg-[#090d16]',
    borderStyle: 'border-indigo-500/50',
    tags: ['Dark Theme', 'Terminal Flair', 'Tech Badges', 'Animated Glow'],
    bestFor: 'Full-Stack, Backend, DevOps & Cloud Engineers'
  },
  {
    id: 'minimal-professional',
    name: 'Minimal Professional',
    subtitle: 'Editorial Serif & Monochrome',
    desc: 'Refined typography with generous whitespace, elegant italic headers, and clean structured layout.',
    themeBg: 'bg-zinc-100',
    borderStyle: 'border-zinc-400',
    tags: ['Monochrome', 'Editorial Serif', 'Clean Lines', 'Executive'],
    bestFor: 'Engineering Leads, Consultants, Traditional Tech Roles'
  },
  {
    id: 'creative-developer',
    name: 'Creative Developer',
    subtitle: 'Vibrant Gradients & Bold Cards',
    desc: 'Dynamic color palettes with emerald & violet gradients, interactive cards, and expressive modern typography.',
    themeBg: 'bg-[#0f172a]',
    borderStyle: 'border-emerald-500/50',
    tags: ['Vibrant Gradients', 'Playful Cards', 'Expressive Fonts', 'Micro-interactions'],
    bestFor: 'Frontend Wizards, UI/UX Technologists, Indie Builders'
  }
];

export default function TemplateSelector({ selectedTemplate, onSelectTemplate, onProceedToEditor }) {
  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 py-12 space-y-10">
      <div className="text-center space-y-3">
        <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-indigo-500/10 border border-indigo-500/20 text-indigo-400 text-xs font-mono font-medium">
          <LayoutTemplate className="w-3.5 h-3.5" />
          <span>Step 4: Select Template</span>
        </div>
        <h2 className="text-3xl sm:text-4xl font-extrabold text-white">Choose Your Portfolio Style</h2>
        <p className="text-slate-400 text-sm max-w-xl mx-auto">
          Select a visually distinct design. You can preview and switch between them anytime in the live studio.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {TEMPLATES.map((tmpl) => {
          const isSelected = selectedTemplate === tmpl.id;
          return (
            <div
              key={tmpl.id}
              onClick={() => onSelectTemplate(tmpl.id)}
              className={`p-6 rounded-3xl cursor-pointer transition-all duration-200 flex flex-col justify-between space-y-6 relative border-2 ${
                isSelected
                  ? 'bg-slate-900 border-indigo-500 shadow-xl shadow-indigo-500/10 scale-[1.02]'
                  : 'bg-slate-900/60 border-slate-800 hover:border-slate-700 hover:bg-slate-900/90'
              }`}
            >
              <div className="space-y-4">
                {/* Header with Selection Indicator */}
                <div className="flex items-center justify-between">
                  <span className="text-xs font-mono font-bold text-indigo-400 uppercase tracking-wider">
                    {tmpl.subtitle}
                  </span>
                  <div
                    className={`w-6 h-6 rounded-full flex items-center justify-center transition ${
                      isSelected
                        ? 'bg-indigo-600 text-white'
                        : 'border border-slate-700 bg-slate-800 text-transparent'
                    }`}
                  >
                    <Check className="w-3.5 h-3.5" />
                  </div>
                </div>

                <h3 className="text-2xl font-black text-white">{tmpl.name}</h3>
                <p className="text-xs text-slate-300 leading-relaxed">{tmpl.desc}</p>

                {/* Tags */}
                <div className="flex flex-wrap gap-1.5">
                  {tmpl.tags.map((tag, i) => (
                    <span
                      key={i}
                      className="px-2.5 py-0.5 rounded-lg bg-slate-800 text-slate-300 text-[11px] font-mono border border-slate-700"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>

              {/* Best For Tag */}
              <div className="pt-4 border-t border-slate-800/80">
                <span className="text-[11px] font-mono text-slate-400">
                  Best For: <span className="text-slate-200 font-semibold">{tmpl.bestFor}</span>
                </span>
              </div>
            </div>
          );
        })}
      </div>

      {/* Action Footer */}
      <div className="flex justify-center pt-6">
        <button
          onClick={onProceedToEditor}
          className="px-8 py-4 rounded-xl bg-gradient-to-r from-indigo-600 to-indigo-500 hover:from-indigo-500 hover:to-indigo-600 text-white font-bold text-sm shadow-xl shadow-indigo-600/30 flex items-center gap-2.5 transition transform hover:-translate-y-0.5"
        >
          <span>Enter Live Studio & Editor</span>
          <ArrowRight className="w-4 h-4" />
        </button>
      </div>
    </div>
  );
}
