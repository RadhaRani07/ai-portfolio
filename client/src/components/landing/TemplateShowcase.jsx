import React, { useState } from 'react';
import { Layout, Check, Sparkles, ArrowRight } from 'lucide-react';

const TEMPLATES = [
  {
    id: 'modern-developer',
    name: 'Modern Developer',
    subtitle: 'Dark Mode / Cyber Accents / Tech Cards',
    desc: 'Deep slate theme with glowing indigo & cyan accents, interactive terminal flourishes, and crisp tech badges.',
    accent: 'from-indigo-500 to-cyan-500',
    previewBg: 'bg-[#090d16]',
    tags: ['Dark Theme', 'Terminal Flair', 'Tech Badges', 'Animated Glow']
  },
  {
    id: 'minimal-professional',
    name: 'Minimal Professional',
    subtitle: 'Editorial / Serif / Monochromatic',
    desc: 'Clean, high-end editorial layout with refined typography and generous whitespace. Perfect for traditional tech roles and leadership.',
    accent: 'from-zinc-400 to-zinc-600',
    previewBg: 'bg-zinc-100',
    tags: ['Monochrome', 'Editorial Serif', 'Clean Lines', 'Executive']
  },
  {
    id: 'creative-developer',
    name: 'Creative Developer',
    subtitle: 'Vibrant / Modern Gradients / Bold Cards',
    desc: 'Dynamic color schemes with emerald & violet gradients, interactive cards, and bold expressive styling for frontend wizards.',
    accent: 'from-emerald-400 to-teal-500',
    previewBg: 'bg-[#0f172a]',
    tags: ['Vibrant Gradients', 'Playful Cards', 'Expressive Fonts', 'Micro-interactions']
  }
];

export default function TemplateShowcase({ onSelectTemplate }) {
  const [activeTab, setActiveTab] = useState('modern-developer');
  const current = TEMPLATES.find(t => t.id === activeTab) || TEMPLATES[0];

  return (
    <section className="py-20 border-t border-slate-800/80 bg-slate-950/40">
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        <div className="text-center max-w-2xl mx-auto space-y-3 mb-12">
          <span className="text-xs font-mono font-bold uppercase tracking-wider text-purple-400">Curated Themes</span>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-white">3 Distinct Portfolio Designs</h2>
          <p className="text-slate-400 text-base">
            Choose a visual style that matches your engineering personality.
          </p>
        </div>

        {/* Template Tabs */}
        <div className="flex justify-center mb-10">
          <div className="inline-flex p-1.5 rounded-2xl bg-slate-900 border border-slate-800 gap-2">
            {TEMPLATES.map(t => (
              <button
                key={t.id}
                onClick={() => setActiveTab(t.id)}
                className={`px-4 py-2 rounded-xl text-sm font-semibold transition ${
                  activeTab === t.id
                    ? 'bg-indigo-600 text-white shadow-md shadow-indigo-600/30'
                    : 'text-slate-400 hover:text-slate-200'
                }`}
              >
                {t.name}
              </button>
            ))}
          </div>
        </div>

        {/* Active Template Showcase Card */}
        <div className="p-8 sm:p-10 rounded-3xl bg-slate-900/80 border border-slate-800 shadow-2xl grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          <div className="lg:col-span-5 space-y-6">
            <div className="space-y-2">
              <span className="text-xs font-mono font-semibold text-indigo-400">{current.subtitle}</span>
              <h3 className="text-2xl sm:text-3xl font-black text-white">{current.name}</h3>
              <p className="text-sm text-slate-300 leading-relaxed">{current.desc}</p>
            </div>

            <div className="flex flex-wrap gap-2">
              {current.tags.map((tag, i) => (
                <span key={i} className="px-3 py-1 rounded-lg bg-slate-800 text-slate-300 text-xs font-mono border border-slate-700">
                  {tag}
                </span>
              ))}
            </div>

            <button
              onClick={() => onSelectTemplate(current.id)}
              className="px-6 py-3 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white font-semibold text-sm flex items-center gap-2 shadow-lg shadow-indigo-600/30 transition"
            >
              <span>Use This Template</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>

          {/* Visual Mini Preview Container */}
          <div className="lg:col-span-7">
            <div className="rounded-2xl border border-slate-700/80 overflow-hidden shadow-2xl bg-slate-950">
              {/* Browser Bar */}
              <div className="px-4 py-2.5 bg-slate-900 border-b border-slate-800 flex items-center gap-2">
                <div className="flex items-center gap-1.5">
                  <div className="w-2.5 h-2.5 rounded-full bg-rose-500/80" />
                  <div className="w-2.5 h-2.5 rounded-full bg-amber-500/80" />
                  <div className="w-2.5 h-2.5 rounded-full bg-emerald-500/80" />
                </div>
                <div className="flex-1 text-center font-mono text-[11px] text-slate-500 bg-slate-950/60 rounded px-2 py-0.5 max-w-xs mx-auto">
                  alex-morgan.dev
                </div>
              </div>

              {/* Mock Content */}
              <div className={`p-6 sm:p-8 ${current.previewBg} min-h-[260px] flex flex-col justify-center space-y-4`}>
                <div className="inline-flex items-center gap-2 px-2.5 py-1 rounded-full bg-slate-800/80 border border-slate-700 text-indigo-400 text-[11px] font-mono w-fit">
                  <span className="w-1.5 h-1.5 rounded-full bg-emerald-400"></span> Available for hire
                </div>
                <h4 className="text-xl sm:text-2xl font-bold text-white">
                  Alex Morgan — <span className="text-slate-400">Full-Stack Engineer</span>
                </h4>
                <p className="text-xs sm:text-sm text-slate-400 max-w-md line-clamp-2">
                  Designing resilient cloud architectures and performant web apps in TypeScript, React, and Go.
                </p>
                <div className="flex gap-2 pt-2">
                  <span className="px-2.5 py-1 rounded bg-slate-800 text-[10px] font-mono text-indigo-300">TypeScript</span>
                  <span className="px-2.5 py-1 rounded bg-slate-800 text-[10px] font-mono text-indigo-300">React</span>
                  <span className="px-2.5 py-1 rounded bg-slate-800 text-[10px] font-mono text-indigo-300">AWS</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
