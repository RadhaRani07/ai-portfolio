import React from 'react';
import { Sparkles, Rocket, ArrowUpRight, Github, Mail, Globe } from 'lucide-react';

export default function CreativeDeveloperPreview({ resumeData }) {
  const p = resumeData.personal || {};
  const links = resumeData.links || {};
  const skills = resumeData.skills || {};
  const exp = resumeData.experience || [];
  const edu = resumeData.education || [];
  const proj = resumeData.projects || [];

  return (
    <div className="min-h-full bg-gradient-to-br from-slate-950 via-slate-900 to-indigo-950 text-slate-100 font-sans p-6 sm:p-10 space-y-12">
      {/* Creative Hero Banner */}
      <header className="p-6 sm:p-8 rounded-3xl bg-gradient-to-r from-emerald-500/10 via-teal-500/10 to-indigo-500/10 border border-emerald-500/20 space-y-4">
        <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-emerald-500/20 text-emerald-300 text-xs font-mono font-bold uppercase tracking-wider border border-emerald-500/30">
          <Sparkles className="w-3.5 h-3.5" />
          Creative Technologist
        </span>
        <h1 className="text-3xl sm:text-5xl font-black tracking-tight text-white">
          {p.fullName || 'Creative Developer'}
        </h1>
        <p className="text-lg text-emerald-400 font-semibold font-mono">
          {p.title || 'Engineer & Builder'}
        </p>
        {resumeData.summary && (
          <p className="text-sm text-slate-300 max-w-xl leading-relaxed">
            {resumeData.summary}
          </p>
        )}

        <div className="flex flex-wrap gap-3 pt-2">
          {p.email && (
            <a href={`mailto:${p.email}`} className="px-4 py-2 rounded-xl bg-gradient-to-r from-emerald-400 to-teal-500 text-slate-950 font-bold text-xs flex items-center gap-1.5 shadow-lg shadow-emerald-500/20 hover:opacity-90 transition">
              <Mail className="w-3.5 h-3.5" />
              <span>Let's Talk</span>
            </a>
          )}
          {links.github && (
            <a href={links.github} target="_blank" rel="noopener noreferrer" className="px-3.5 py-2 rounded-xl bg-slate-800/80 text-white font-mono text-xs border border-slate-700 hover:bg-slate-800 transition flex items-center gap-1.5">
              <span>GitHub</span>
              <ArrowUpRight className="w-3.5 h-3.5" />
            </a>
          )}
          {links.linkedin && (
            <a href={links.linkedin} target="_blank" rel="noopener noreferrer" className="px-3.5 py-2 rounded-xl bg-slate-800/80 text-white font-mono text-xs border border-slate-700 hover:bg-slate-800 transition flex items-center gap-1.5">
              <span>LinkedIn</span>
              <ArrowUpRight className="w-3.5 h-3.5" />
            </a>
          )}
        </div>
      </header>

      {/* Projects */}
      {proj.length > 0 && (
        <section className="space-y-4">
          <h2 className="text-2xl font-black text-white flex items-center gap-2">
            <span>🔥</span> Selected Works
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {proj.map((pItem, idx) => (
              <div key={idx} className="p-5 rounded-2xl bg-slate-900/80 border border-slate-800 hover:border-emerald-500/40 transition space-y-3">
                <div className="flex items-center justify-between">
                  <h3 className="text-base font-bold text-white">{pItem.title}</h3>
                  <div className="flex gap-2 text-xs">
                    {pItem.github && <a href={pItem.github} target="_blank" rel="noopener noreferrer" className="text-emerald-400 font-mono hover:underline">Code ↗</a>}
                    {pItem.link && <a href={pItem.link} target="_blank" rel="noopener noreferrer" className="text-teal-400 font-mono hover:underline">Live ↗</a>}
                  </div>
                </div>
                {pItem.description && <p className="text-xs text-slate-300 leading-relaxed">{pItem.description}</p>}
                {pItem.technologies?.length > 0 && (
                  <div className="flex flex-wrap gap-1.5 pt-2">
                    {pItem.technologies.map((t) => (
                      <span key={t} className="px-2.5 py-0.5 rounded-lg bg-emerald-950/60 text-emerald-400 border border-emerald-800/50 text-[11px] font-mono font-semibold">
                        {t}
                      </span>
                    ))}
                  </div>
                )}
              </div>
            ))}
          </div>
        </section>
      )}

      {/* Experience */}
      {exp.length > 0 && (
        <section className="space-y-4">
          <h2 className="text-2xl font-black text-white flex items-center gap-2">
            <span>⚡</span> Journey & Impact
          </h2>
          <div className="space-y-3">
            {exp.map((item, idx) => (
              <div key={idx} className="p-5 rounded-2xl bg-slate-900/60 border border-slate-800 space-y-2">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-1">
                  <h3 className="text-sm font-bold text-white">
                    {item.role} <span className="text-emerald-400">@ {item.company}</span>
                  </h3>
                  <span className="text-xs font-mono text-slate-400">
                    {item.startDate} — {item.current ? 'Present' : item.endDate}
                  </span>
                </div>
                {item.highlights?.length > 0 && (
                  <ul className="space-y-1 text-xs text-slate-300 pt-1">
                    {item.highlights.map((h, i) => (
                      <li key={i} className="flex items-start gap-1.5">
                        <span className="text-emerald-400">✦</span>
                        <span>{h}</span>
                      </li>
                    ))}
                  </ul>
                )}
              </div>
            ))}
          </div>
        </section>
      )}

      <footer className="text-center py-6 border-t border-slate-800/80 text-xs text-slate-500 font-mono">
        Crafted with passion by {p.fullName || 'Creator'}
      </footer>
    </div>
  );
}
