import React from 'react';
import { ExternalLink, Github, Mail, MapPin, Sparkles, Terminal, Code2, Briefcase, GraduationCap, Award, ChevronRight } from 'lucide-react';

export default function ModernDeveloperPreview({ resumeData }) {
  const p = resumeData.personal || {};
  const links = resumeData.links || {};
  const skills = resumeData.skills || {};
  const exp = resumeData.experience || [];
  const edu = resumeData.education || [];
  const proj = resumeData.projects || [];
  const certs = resumeData.certifications || [];
  const ach = resumeData.achievements || [];

  return (
    <div className="min-h-full bg-[#090d16] text-slate-100 font-sans p-6 sm:p-10 space-y-16 selection:bg-indigo-500 selection:text-white">
      {/* Header */}
      <header className="flex items-center justify-between border-b border-slate-800/80 pb-6">
        <div className="font-mono text-indigo-400 font-bold text-base">
          &lt;<span className="text-white">{(p.fullName || 'Developer').split(' ')[0]}</span> /&gt;
        </div>
        <div className="flex items-center gap-4 text-xs font-mono text-slate-400">
          {links.github && <a href={links.github} target="_blank" rel="noopener noreferrer" className="hover:text-white flex items-center gap-1">GitHub</a>}
          {links.linkedin && <a href={links.linkedin} target="_blank" rel="noopener noreferrer" className="hover:text-white flex items-center gap-1">LinkedIn</a>}
          {p.email && <a href={`mailto:${p.email}`} className="px-3 py-1.5 rounded-lg bg-indigo-600 text-white font-medium hover:bg-indigo-500 transition">Contact</a>}
        </div>
      </header>

      {/* Hero */}
      <section className="space-y-6 pt-4">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-slate-800/80 border border-slate-700 text-indigo-400 text-xs font-mono">
          <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse"></span>
          Available for new opportunities
        </div>

        <h1 className="text-3xl sm:text-5xl font-extrabold tracking-tight text-white leading-tight">
          Hi, I'm{' '}
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-indigo-400 via-purple-400 to-cyan-400">
            {p.fullName || 'Professional Developer'}
          </span>
        </h1>

        <p className="text-lg sm:text-xl font-medium text-slate-300">
          {p.title || 'Full-Stack Software Engineer'}
        </p>

        {p.tagline && (
          <p className="text-sm sm:text-base text-slate-400 max-w-2xl leading-relaxed">
            {p.tagline}
          </p>
        )}

        {p.location && (
          <div className="flex items-center gap-2 text-xs text-slate-400 font-mono">
            <MapPin className="w-3.5 h-3.5 text-indigo-400" />
            <span>{p.location}</span>
          </div>
        )}
      </section>

      {/* Summary */}
      {resumeData.summary && (
        <section className="space-y-3">
          <h2 className="text-sm font-mono uppercase tracking-wider text-indigo-400 flex items-center gap-2">
            <span>//</span> About Me
          </h2>
          <div className="p-6 rounded-2xl bg-slate-900/60 border border-slate-800 text-slate-300 text-sm leading-relaxed shadow-lg">
            {resumeData.summary}
          </div>
        </section>
      )}

      {/* Skills */}
      {(skills.languages?.length || skills.frameworks?.length || skills.tools?.length) && (
        <section className="space-y-4">
          <h2 className="text-sm font-mono uppercase tracking-wider text-indigo-400 flex items-center gap-2">
            <span>//</span> Tech Stack
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            {skills.languages?.length > 0 && (
              <div className="p-4 rounded-xl bg-slate-900/60 border border-slate-800 space-y-2">
                <span className="text-xs font-mono text-indigo-400 font-semibold">Languages</span>
                <div className="flex flex-wrap gap-1.5">
                  {skills.languages.map((s) => (
                    <span key={s} className="px-2.5 py-0.5 rounded-lg bg-slate-800 text-slate-200 text-xs font-mono border border-slate-700">
                      {s}
                    </span>
                  ))}
                </div>
              </div>
            )}
            {skills.frameworks?.length > 0 && (
              <div className="p-4 rounded-xl bg-slate-900/60 border border-slate-800 space-y-2">
                <span className="text-xs font-mono text-purple-400 font-semibold">Frameworks</span>
                <div className="flex flex-wrap gap-1.5">
                  {skills.frameworks.map((s) => (
                    <span key={s} className="px-2.5 py-0.5 rounded-lg bg-slate-800 text-slate-200 text-xs font-mono border border-slate-700">
                      {s}
                    </span>
                  ))}
                </div>
              </div>
            )}
            {skills.tools?.length > 0 && (
              <div className="p-4 rounded-xl bg-slate-900/60 border border-slate-800 space-y-2">
                <span className="text-xs font-mono text-cyan-400 font-semibold">Tools & Cloud</span>
                <div className="flex flex-wrap gap-1.5">
                  {skills.tools.map((s) => (
                    <span key={s} className="px-2.5 py-0.5 rounded-lg bg-slate-800 text-slate-200 text-xs font-mono border border-slate-700">
                      {s}
                    </span>
                  ))}
                </div>
              </div>
            )}
          </div>
        </section>
      )}

      {/* Projects */}
      {proj.length > 0 && (
        <section className="space-y-4">
          <h2 className="text-sm font-mono uppercase tracking-wider text-indigo-400 flex items-center gap-2">
            <span>//</span> Featured Projects
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {proj.map((item, idx) => (
              <div key={idx} className="p-5 rounded-2xl bg-slate-900/60 border border-slate-800 space-y-3 flex flex-col justify-between hover:border-indigo-500/40 transition">
                <div className="space-y-2">
                  <div className="flex items-center justify-between">
                    <h3 className="font-bold text-white text-base">{item.title}</h3>
                    <div className="flex gap-2 text-slate-400">
                      {item.github && <a href={item.github} target="_blank" rel="noopener noreferrer" className="hover:text-white"><Github className="w-4 h-4" /></a>}
                      {item.link && <a href={item.link} target="_blank" rel="noopener noreferrer" className="hover:text-white"><ExternalLink className="w-4 h-4" /></a>}
                    </div>
                  </div>
                  {item.description && <p className="text-xs text-slate-300 leading-relaxed">{item.description}</p>}
                </div>
                {item.technologies?.length > 0 && (
                  <div className="flex flex-wrap gap-1.5 pt-2 border-t border-slate-800/80">
                    {item.technologies.map((t) => (
                      <span key={t} className="text-[11px] font-mono text-indigo-300/80">{t}</span>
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
          <h2 className="text-sm font-mono uppercase tracking-wider text-indigo-400 flex items-center gap-2">
            <span>//</span> Experience
          </h2>
          <div className="space-y-4">
            {exp.map((item, idx) => (
              <div key={idx} className="p-5 rounded-2xl bg-slate-900/60 border border-slate-800 space-y-2">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-1">
                  <div>
                    <h3 className="text-base font-bold text-white">{item.role}</h3>
                    <p className="text-xs text-indigo-400 font-medium">{item.company} {item.location ? `• ${item.location}` : ''}</p>
                  </div>
                  {(item.startDate || item.endDate) && (
                    <span className="text-[11px] font-mono text-slate-400 bg-slate-800 px-2.5 py-0.5 rounded-full w-fit">
                      {item.startDate} — {item.current ? 'Present' : item.endDate}
                    </span>
                  )}
                </div>
                {item.highlights?.length > 0 && (
                  <ul className="space-y-1 text-xs text-slate-300 pt-2">
                    {item.highlights.map((h, i) => (
                      <li key={i} className="flex items-start gap-1.5">
                        <span className="text-indigo-400 mt-0.5">▹</span>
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

      {/* Education */}
      {edu.length > 0 && (
        <section className="space-y-4">
          <h2 className="text-sm font-mono uppercase tracking-wider text-indigo-400 flex items-center gap-2">
            <span>//</span> Education
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {edu.map((item, idx) => (
              <div key={idx} className="p-4 rounded-xl bg-slate-900/60 border border-slate-800 space-y-1">
                <h3 className="font-bold text-sm text-white">{item.degree} {item.fieldOfStudy ? `in ${item.fieldOfStudy}` : ''}</h3>
                <p className="text-xs text-indigo-400">{item.institution}</p>
                {(item.startDate || item.endDate) && (
                  <p className="text-[11px] font-mono text-slate-400 pt-1">{item.startDate} — {item.endDate}</p>
                )}
              </div>
            ))}
          </div>
        </section>
      )}

      {/* Footer */}
      <footer className="pt-8 border-t border-slate-800/80 text-center text-xs text-slate-500 font-mono">
        © {new Date().getFullYear()} {p.fullName || 'Developer'}.
      </footer>
    </div>
  );
}
