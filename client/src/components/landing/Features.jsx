import React from 'react';
import { ShieldCheck, Eye, Smartphone, Zap, FileCode2, Sparkles } from 'lucide-react';

const FEATURES = [
  {
    icon: ShieldCheck,
    title: 'Zero Hallucination AI',
    description: 'Guaranteed factual accuracy. The AI is strictly constrained to extract only verified details without inventing fake employers, degrees, or metrics.',
    tag: 'Safety First'
  },
  {
    icon: Eye,
    title: 'Live Split-Screen Studio',
    description: 'Edit your bio, projects, and skills on the left while watching your portfolio render live on the right in real time.',
    tag: 'Real-Time Sync'
  },
  {
    icon: Smartphone,
    title: 'Desktop, Tablet & Mobile Ready',
    description: 'All 3 templates are engineered to be 100% responsive with fluid typography, responsive flex grids, and touch-friendly navigation.',
    tag: 'Multi-Device'
  },
  {
    icon: Sparkles,
    title: 'Grounded AI Polish',
    description: 'Optionally strengthen the action verbs and clarity of your summaries and bullet points while preserving every underlying factual metric.',
    tag: 'Smart Rewriting'
  },
  {
    icon: FileCode2,
    title: 'Clean Standalone HTML/CSS/JS',
    description: 'Exported portfolios contain clean, dependency-free vanilla code. No heavy frameworks, zero node_modules, lightning-fast 100/100 Lighthouse scores.',
    tag: 'Zero Bloat'
  },
  {
    icon: Zap,
    title: 'Instant 1-Click ZIP Download',
    description: 'Download the complete source package with an included deployment guide for GitHub Pages, Netlify, and Vercel.',
    tag: 'Ready to Host'
  }
];

export default function Features() {
  return (
    <section className="py-20 max-w-6xl mx-auto px-4 sm:px-6">
      <div className="text-center max-w-2xl mx-auto space-y-3 mb-16">
        <span className="text-xs font-mono font-bold uppercase tracking-wider text-cyan-400">Enterprise Engineering</span>
        <h2 className="text-3xl sm:text-4xl font-extrabold text-white">Built for Serious Developers</h2>
        <p className="text-slate-400 text-base">
          Every feature designed to produce a clean, credible, and impressive portfolio.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {FEATURES.map((feature, idx) => {
          const Icon = feature.icon;
          return (
            <div
              key={idx}
              className="p-6 rounded-2xl bg-slate-900/60 border border-slate-800 hover:border-indigo-500/40 transition duration-300 space-y-4 shadow-lg group"
            >
              <div className="flex items-center justify-between">
                <div className="w-10 h-10 rounded-xl bg-indigo-600/10 border border-indigo-500/20 flex items-center justify-center group-hover:bg-indigo-600/20 transition">
                  <Icon className="w-5 h-5 text-indigo-400" />
                </div>
                <span className="text-[11px] font-mono font-medium px-2 py-0.5 rounded-full bg-slate-800 text-slate-300 border border-slate-700">
                  {feature.tag}
                </span>
              </div>
              <h3 className="text-lg font-bold text-white group-hover:text-indigo-300 transition">
                {feature.title}
              </h3>
              <p className="text-sm text-slate-400 leading-relaxed">
                {feature.description}
              </p>
            </div>
          );
        })}
      </div>
    </section>
  );
}
