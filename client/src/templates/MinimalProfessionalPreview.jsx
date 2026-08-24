import React from 'react';
import { Mail, Globe, MapPin } from 'lucide-react';

export default function MinimalProfessionalPreview({ resumeData }) {
  const p = resumeData.personal || {};
  const links = resumeData.links || {};
  const skills = resumeData.skills || {};
  const exp = resumeData.experience || [];
  const edu = resumeData.education || [];
  const proj = resumeData.projects || [];

  const allSkills = [
    ...(skills.languages || []),
    ...(skills.frameworks || []),
    ...(skills.tools || []),
    ...(skills.technical || []),
    ...(skills.soft || [])
  ];

  return (
    <div className="min-h-full bg-zinc-50 text-zinc-900 font-sans p-6 sm:p-12 space-y-12 max-w-3xl mx-auto shadow-sm">
      {/* Header */}
      <header className="border-b border-zinc-200 pb-8 space-y-3">
        <div className="flex flex-col sm:flex-row sm:items-baseline justify-between gap-2">
          <h1 className="text-3xl sm:text-4xl font-serif tracking-tight text-zinc-950">
            {p.fullName || 'Professional'}
          </h1>
          <span className="text-xs font-semibold uppercase tracking-widest text-zinc-500 font-mono">
            {p.title || 'Engineer'}
          </span>
        </div>

        <div className="flex flex-wrap items-center gap-x-5 gap-y-1.5 text-xs text-zinc-600">
          {p.location && <span>{p.location}</span>}
          {p.email && <a href={`mailto:${p.email}`} className="underline hover:text-black">{p.email}</a>}
          {links.linkedin && <a href={links.linkedin} target="_blank" rel="noopener noreferrer" className="underline hover:text-black">LinkedIn</a>}
          {links.github && <a href={links.github} target="_blank" rel="noopener noreferrer" className="underline hover:text-black">GitHub</a>}
          {links.website && <a href={links.website} target="_blank" rel="noopener noreferrer" className="underline hover:text-black">Website</a>}
        </div>
      </header>

      {/* Summary */}
      {resumeData.summary && (
        <section className="space-y-2">
          <h2 className="text-[11px] uppercase tracking-widest text-zinc-400 font-bold font-mono">About</h2>
          <p className="text-base leading-relaxed text-zinc-800 font-serif italic">
            "{resumeData.summary}"
          </p>
        </section>
      )}

      {/* Experience */}
      {exp.length > 0 && (
        <section className="space-y-6">
          <h2 className="text-[11px] uppercase tracking-widest text-zinc-400 font-bold font-mono">Experience</h2>
          <div className="space-y-6">
            {exp.map((item, idx) => (
              <div key={idx} className="space-y-1.5">
                <div className="flex flex-col sm:flex-row sm:items-baseline justify-between">
                  <h3 className="text-sm font-semibold text-zinc-900">
                    {item.role} <span className="font-normal text-zinc-500">at {item.company}</span>
                  </h3>
                  {(item.startDate || item.endDate) && (
                    <span className="text-xs text-zinc-400 font-mono">
                      {item.startDate} — {item.current ? 'Present' : item.endDate}
                    </span>
                  )}
                </div>
                {item.highlights?.length > 0 && (
                  <ul className="list-disc list-inside space-y-1 text-xs text-zinc-700 leading-relaxed pt-1">
                    {item.highlights.map((h, i) => (
                      <li key={i}>{h}</li>
                    ))}
                  </ul>
                )}
              </div>
            ))}
          </div>
        </section>
      )}

      {/* Projects */}
      {proj.length > 0 && (
        <section className="space-y-6">
          <h2 className="text-[11px] uppercase tracking-widest text-zinc-400 font-bold font-mono">Selected Projects</h2>
          <div className="grid grid-cols-1 gap-4">
            {proj.map((pItem, idx) => (
              <div key={idx} className="border border-zinc-200 p-4 rounded-lg bg-white space-y-1.5">
                <div className="flex items-center justify-between">
                  <h3 className="font-semibold text-sm text-zinc-900">{pItem.title}</h3>
                  <div className="flex gap-2 text-xs">
                    {pItem.github && <a href={pItem.github} target="_blank" rel="noopener noreferrer" className="underline text-zinc-600 hover:text-black">Code</a>}
                    {pItem.link && <a href={pItem.link} target="_blank" rel="noopener noreferrer" className="underline text-zinc-600 hover:text-black">Live</a>}
                  </div>
                </div>
                {pItem.description && <p className="text-xs text-zinc-600 leading-relaxed">{pItem.description}</p>}
                {pItem.technologies?.length > 0 && (
                  <p className="text-[11px] text-zinc-400 font-mono pt-1">
                    {pItem.technologies.join(' • ')}
                  </p>
                )}
              </div>
            ))}
          </div>
        </section>
      )}

      {/* Skills */}
      {allSkills.length > 0 && (
        <section className="space-y-2">
          <h2 className="text-[11px] uppercase tracking-widest text-zinc-400 font-bold font-mono">Skills & Competencies</h2>
          <p className="text-xs text-zinc-700 leading-relaxed">
            {allSkills.join(', ')}
          </p>
        </section>
      )}

      {/* Education */}
      {edu.length > 0 && (
        <section className="space-y-4">
          <h2 className="text-[11px] uppercase tracking-widest text-zinc-400 font-bold font-mono">Education</h2>
          <div className="space-y-2">
            {edu.map((item, idx) => (
              <div key={idx} className="flex flex-col sm:flex-row sm:items-baseline justify-between text-xs">
                <div>
                  <span className="font-semibold text-zinc-900">{item.degree}{item.fieldOfStudy ? `, ${item.fieldOfStudy}` : ''}</span>
                  <span className="text-zinc-500"> — {item.institution}</span>
                </div>
                {(item.startDate || item.endDate) && (
                  <span className="text-zinc-400 font-mono">{item.startDate} — {item.endDate}</span>
                )}
              </div>
            ))}
          </div>
        </section>
      )}

      <footer className="border-t border-zinc-200 pt-6 text-center text-[11px] text-zinc-400">
        © {new Date().getFullYear()} {p.fullName || 'Portfolio'}. All rights reserved.
      </footer>
    </div>
  );
}
