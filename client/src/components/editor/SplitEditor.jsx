import React, { useState } from 'react';
import { 
  Monitor, Tablet, Smartphone, Sparkles, Download, 
  ArrowRight, LayoutTemplate, RefreshCw, Eye, Edit3, 
  Plus, Trash2, ShieldCheck, Check
} from 'lucide-react';
import ModernDeveloperPreview from '../../templates/ModernDeveloperPreview';
import MinimalProfessionalPreview from '../../templates/MinimalProfessionalPreview';
import CreativeDeveloperPreview from '../../templates/CreativeDeveloperPreview';
import AIImproveModal from './AIImproveModal';

export default function SplitEditor({ 
  resumeData, 
  onUpdateResumeData, 
  template, 
  onChangeTemplate, 
  onProceedToExport 
}) {
  const [viewport, setViewport] = useState('desktop'); // 'desktop' | 'tablet' | 'mobile'
  const [activeTab, setActiveTab] = useState('info'); // 'info' | 'summary' | 'skills' | 'experience' | 'projects'
  const [improveModal, setImproveModal] = useState({ isOpen: false, text: '', type: 'bullet', onApply: null });

  // Update helpers
  const updatePersonal = (field, val) => {
    onUpdateResumeData({
      ...resumeData,
      personal: { ...resumeData.personal, [field]: val }
    });
  };

  const updateSummary = (val) => {
    onUpdateResumeData({
      ...resumeData,
      summary: val
    });
  };

  const renderTemplatePreview = () => {
    switch (template) {
      case 'minimal-professional':
        return <MinimalProfessionalPreview resumeData={resumeData} />;
      case 'creative-developer':
        return <CreativeDeveloperPreview resumeData={resumeData} />;
      case 'modern-developer':
      default:
        return <ModernDeveloperPreview resumeData={resumeData} />;
    }
  };

  const getViewportWidth = () => {
    if (viewport === 'mobile') return 'max-w-[375px]';
    if (viewport === 'tablet') return 'max-w-[768px]';
    return 'w-full';
  };

  return (
    <div className="w-full h-[calc(100vh-8rem)] flex flex-col bg-[#090d16] overflow-hidden">
      {/* Top Studio Control Bar */}
      <div className="h-14 bg-slate-900/90 border-b border-slate-800 px-4 sm:px-6 flex items-center justify-between shrink-0">
        {/* Left: Template Switcher */}
        <div className="flex items-center gap-3">
          <span className="text-xs font-mono text-slate-400 hidden sm:inline">Template:</span>
          <select
            value={template}
            onChange={(e) => onChangeTemplate(e.target.value)}
            className="bg-slate-950 border border-slate-700 text-xs font-semibold text-white rounded-xl px-3 py-1.5 focus:outline-none focus:border-indigo-500"
          >
            <option value="modern-developer">Modern Developer (Dark)</option>
            <option value="minimal-professional">Minimal Professional (Editorial)</option>
            <option value="creative-developer">Creative Developer (Vibrant)</option>
          </select>
        </div>

        {/* Center: Device Viewport Switcher */}
        <div className="flex items-center p-1 rounded-xl bg-slate-950 border border-slate-800 gap-1">
          <button
            onClick={() => setViewport('desktop')}
            className={`p-1.5 rounded-lg transition ${
              viewport === 'desktop' ? 'bg-indigo-600 text-white' : 'text-slate-400 hover:text-slate-200'
            }`}
            title="Desktop View (100%)"
          >
            <Monitor className="w-4 h-4" />
          </button>
          <button
            onClick={() => setViewport('tablet')}
            className={`p-1.5 rounded-lg transition ${
              viewport === 'tablet' ? 'bg-indigo-600 text-white' : 'text-slate-400 hover:text-slate-200'
            }`}
            title="Tablet View (768px)"
          >
            <Tablet className="w-4 h-4" />
          </button>
          <button
            onClick={() => setViewport('mobile')}
            className={`p-1.5 rounded-lg transition ${
              viewport === 'mobile' ? 'bg-indigo-600 text-white' : 'text-slate-400 hover:text-slate-200'
            }`}
            title="Mobile View (375px)"
          >
            <Smartphone className="w-4 h-4" />
          </button>
        </div>

        {/* Right: Proceed to Export */}
        <button
          onClick={onProceedToExport}
          className="px-4 py-2 rounded-xl bg-gradient-to-r from-indigo-600 to-indigo-500 hover:from-indigo-500 hover:to-indigo-600 text-white font-bold text-xs shadow-lg shadow-indigo-600/30 flex items-center gap-1.5 transition"
        >
          <span>Export Portfolio</span>
          <ArrowRight className="w-4 h-4" />
        </button>
      </div>

      {/* Split Workspace: Left Editor + Right Live Preview */}
      <div className="flex-1 flex flex-col lg:flex-row overflow-hidden">
        {/* Left Side: Quick Field Editor */}
        <div className="w-full lg:w-[420px] xl:w-[460px] bg-slate-900/60 border-r border-slate-800 flex flex-col shrink-0 overflow-hidden">
          {/* Section Tabs */}
          <div className="flex items-center border-b border-slate-800 px-3 py-2 gap-1 overflow-x-auto no-scrollbar bg-slate-950/40">
            {[
              { id: 'info', label: 'Info' },
              { id: 'summary', label: 'Summary' },
              { id: 'experience', label: `Exp (${resumeData.experience?.length || 0})` },
              { id: 'projects', label: `Projects (${resumeData.projects?.length || 0})` },
              { id: 'skills', label: 'Skills' },
            ].map((tab) => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`px-3 py-1.5 rounded-lg text-xs font-semibold whitespace-nowrap transition ${
                  activeTab === tab.id
                    ? 'bg-indigo-600 text-white'
                    : 'text-slate-400 hover:text-slate-200 hover:bg-slate-800'
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>

          {/* Editor Form Controls */}
          <div className="flex-1 overflow-y-auto p-4 space-y-4">
            {activeTab === 'info' && (
              <div className="space-y-3">
                <span className="text-xs font-mono font-bold text-indigo-400 uppercase">Personal Header</span>
                <div>
                  <label className="text-[11px] font-mono text-slate-400">Full Name</label>
                  <input
                    type="text"
                    value={resumeData.personal?.fullName || ''}
                    onChange={(e) => updatePersonal('fullName', e.target.value)}
                    className="w-full p-2 rounded-lg bg-slate-950 border border-slate-800 text-xs text-white focus:outline-none focus:border-indigo-500"
                  />
                </div>
                <div>
                  <label className="text-[11px] font-mono text-slate-400">Job Title</label>
                  <input
                    type="text"
                    value={resumeData.personal?.title || ''}
                    onChange={(e) => updatePersonal('title', e.target.value)}
                    className="w-full p-2 rounded-lg bg-slate-950 border border-slate-800 text-xs text-white focus:outline-none focus:border-indigo-500"
                  />
                </div>
                <div>
                  <label className="text-[11px] font-mono text-slate-400">Hero Tagline</label>
                  <input
                    type="text"
                    value={resumeData.personal?.tagline || ''}
                    onChange={(e) => updatePersonal('tagline', e.target.value)}
                    className="w-full p-2 rounded-lg bg-slate-950 border border-slate-800 text-xs text-white focus:outline-none focus:border-indigo-500"
                  />
                </div>
                <div>
                  <label className="text-[11px] font-mono text-slate-400">Email</label>
                  <input
                    type="email"
                    value={resumeData.personal?.email || ''}
                    onChange={(e) => updatePersonal('email', e.target.value)}
                    className="w-full p-2 rounded-lg bg-slate-950 border border-slate-800 text-xs text-white focus:outline-none focus:border-indigo-500"
                  />
                </div>
                <div>
                  <label className="text-[11px] font-mono text-slate-400">Location</label>
                  <input
                    type="text"
                    value={resumeData.personal?.location || ''}
                    onChange={(e) => updatePersonal('location', e.target.value)}
                    className="w-full p-2 rounded-lg bg-slate-950 border border-slate-800 text-xs text-white focus:outline-none focus:border-indigo-500"
                  />
                </div>
              </div>
            )}

            {activeTab === 'summary' && (
              <div className="space-y-3">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-mono font-bold text-indigo-400 uppercase">Bio & Summary</span>
                  <button
                    type="button"
                    onClick={() =>
                      setImproveModal({
                        isOpen: true,
                        text: resumeData.summary || '',
                        type: 'summary',
                        onApply: (res) => updateSummary(res)
                      })
                    }
                    className="text-[11px] font-mono text-indigo-400 hover:text-indigo-300 flex items-center gap-1"
                  >
                    <Sparkles className="w-3 h-3" />
                    <span>AI Polish</span>
                  </button>
                </div>
                <textarea
                  value={resumeData.summary || ''}
                  onChange={(e) => updateSummary(e.target.value)}
                  rows={8}
                  className="w-full p-3 rounded-xl bg-slate-950 border border-slate-800 text-xs text-slate-200 leading-relaxed focus:outline-none focus:border-indigo-500"
                />
              </div>
            )}

            {activeTab === 'experience' && (
              <div className="space-y-3">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-mono font-bold text-indigo-400 uppercase">Experience List</span>
                  <button
                    type="button"
                    onClick={() => {
                      const newExp = {
                        id: Math.random().toString(36).substring(2, 9),
                        company: 'New Company',
                        role: 'Software Engineer',
                        startDate: '2023',
                        endDate: 'Present',
                        current: true,
                        highlights: ['Built and optimized performant web systems.']
                      };
                      onUpdateResumeData({
                        ...resumeData,
                        experience: [newExp, ...(resumeData.experience || [])]
                      });
                    }}
                    className="text-[11px] font-mono text-indigo-400 hover:text-indigo-300 flex items-center gap-1"
                  >
                    <Plus className="w-3 h-3" />
                    <span>Add Role</span>
                  </button>
                </div>

                {(resumeData.experience || []).map((exp, idx) => (
                  <div key={exp.id || idx} className="p-3.5 rounded-xl bg-slate-950 border border-slate-800 space-y-2">
                    <div className="flex items-center justify-between">
                      <input
                        type="text"
                        value={exp.role || ''}
                        onChange={(e) => {
                          const updated = (resumeData.experience || []).map(i => i.id === exp.id ? { ...i, role: e.target.value } : i);
                          onUpdateResumeData({ ...resumeData, experience: updated });
                        }}
                        className="bg-transparent font-bold text-xs text-white focus:outline-none"
                      />
                      <button
                        type="button"
                        onClick={() => {
                          const filtered = (resumeData.experience || []).filter(i => i.id !== exp.id);
                          onUpdateResumeData({ ...resumeData, experience: filtered });
                        }}
                        className="text-slate-500 hover:text-rose-400"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>
                    </div>

                    <input
                      type="text"
                      value={exp.company || ''}
                      onChange={(e) => {
                        const updated = (resumeData.experience || []).map(i => i.id === exp.id ? { ...i, company: e.target.value } : i);
                        onUpdateResumeData({ ...resumeData, experience: updated });
                      }}
                      placeholder="Company name"
                      className="w-full p-1.5 rounded bg-slate-900 border border-slate-800 text-[11px] text-slate-300"
                    />

                    <textarea
                      value={(exp.highlights || []).join('\n')}
                      onChange={(e) => {
                        const updated = (resumeData.experience || []).map(i => i.id === exp.id ? { ...i, highlights: e.target.value.split('\n') } : i);
                        onUpdateResumeData({ ...resumeData, experience: updated });
                      }}
                      rows={3}
                      placeholder="Bullet points (one per line)"
                      className="w-full p-2 rounded bg-slate-900 border border-slate-800 text-[11px] text-slate-300"
                    />
                  </div>
                ))}
              </div>
            )}

            {activeTab === 'projects' && (
              <div className="space-y-3">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-mono font-bold text-indigo-400 uppercase">Projects List</span>
                  <button
                    type="button"
                    onClick={() => {
                      const newP = {
                        id: Math.random().toString(36).substring(2, 9),
                        title: 'New Featured Project',
                        description: 'A modern full-stack web application.',
                        technologies: ['React', 'Node.js'],
                        github: '',
                        link: ''
                      };
                      onUpdateResumeData({
                        ...resumeData,
                        projects: [newP, ...(resumeData.projects || [])]
                      });
                    }}
                    className="text-[11px] font-mono text-indigo-400 hover:text-indigo-300 flex items-center gap-1"
                  >
                    <Plus className="w-3 h-3" />
                    <span>Add Project</span>
                  </button>
                </div>

                {(resumeData.projects || []).map((proj, idx) => (
                  <div key={proj.id || idx} className="p-3.5 rounded-xl bg-slate-950 border border-slate-800 space-y-2">
                    <div className="flex items-center justify-between">
                      <input
                        type="text"
                        value={proj.title || ''}
                        onChange={(e) => {
                          const updated = (resumeData.projects || []).map(p => p.id === proj.id ? { ...p, title: e.target.value } : p);
                          onUpdateResumeData({ ...resumeData, projects: updated });
                        }}
                        className="bg-transparent font-bold text-xs text-white focus:outline-none"
                      />
                      <button
                        type="button"
                        onClick={() => {
                          const filtered = (resumeData.projects || []).filter(p => p.id !== proj.id);
                          onUpdateResumeData({ ...resumeData, projects: filtered });
                        }}
                        className="text-slate-500 hover:text-rose-400"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>
                    </div>

                    <textarea
                      value={proj.description || ''}
                      onChange={(e) => {
                        const updated = (resumeData.projects || []).map(p => p.id === proj.id ? { ...p, description: e.target.value } : p);
                        onUpdateResumeData({ ...resumeData, projects: updated });
                      }}
                      rows={2}
                      placeholder="Project description"
                      className="w-full p-2 rounded bg-slate-900 border border-slate-800 text-[11px] text-slate-300"
                    />

                    <input
                      type="text"
                      value={(proj.technologies || []).join(', ')}
                      onChange={(e) => {
                        const updated = (resumeData.projects || []).map(p => p.id === proj.id ? { ...p, technologies: e.target.value.split(',').map(s => s.trim()) } : p);
                        onUpdateResumeData({ ...resumeData, projects: updated });
                      }}
                      placeholder="React, TypeScript, Go"
                      className="w-full p-1.5 rounded bg-slate-900 border border-slate-800 text-[11px] text-slate-300"
                    />
                  </div>
                ))}
              </div>
            )}

            {activeTab === 'skills' && (
              <div className="space-y-4">
                <span className="text-xs font-mono font-bold text-indigo-400 uppercase">Core Skills</span>
                <div>
                  <label className="text-[11px] font-mono text-slate-400">Languages (comma separated)</label>
                  <input
                    type="text"
                    value={(resumeData.skills?.languages || []).join(', ')}
                    onChange={(e) => {
                      onUpdateResumeData({
                        ...resumeData,
                        skills: {
                          ...resumeData.skills,
                          languages: e.target.value.split(',').map(s => s.trim()).filter(Boolean)
                        }
                      });
                    }}
                    className="w-full p-2 rounded bg-slate-950 border border-slate-800 text-xs text-white"
                  />
                </div>
                <div>
                  <label className="text-[11px] font-mono text-slate-400">Frameworks (comma separated)</label>
                  <input
                    type="text"
                    value={(resumeData.skills?.frameworks || []).join(', ')}
                    onChange={(e) => {
                      onUpdateResumeData({
                        ...resumeData,
                        skills: {
                          ...resumeData.skills,
                          frameworks: e.target.value.split(',').map(s => s.trim()).filter(Boolean)
                        }
                      });
                    }}
                    className="w-full p-2 rounded bg-slate-950 border border-slate-800 text-xs text-white"
                  />
                </div>
                <div>
                  <label className="text-[11px] font-mono text-slate-400">Tools & Cloud (comma separated)</label>
                  <input
                    type="text"
                    value={(resumeData.skills?.tools || []).join(', ')}
                    onChange={(e) => {
                      onUpdateResumeData({
                        ...resumeData,
                        skills: {
                          ...resumeData.skills,
                          tools: e.target.value.split(',').map(s => s.trim()).filter(Boolean)
                        }
                      });
                    }}
                    className="w-full p-2 rounded bg-slate-950 border border-slate-800 text-xs text-white"
                  />
                </div>
              </div>
            )}
          </div>
        </div>

        {/* Right Side: Live Interactive Viewport */}
        <div className="flex-1 bg-slate-950 p-4 sm:p-6 overflow-y-auto flex items-start justify-center">
          <div className={`${getViewportWidth()} transition-all duration-300 rounded-2xl border border-slate-800 shadow-2xl overflow-hidden bg-slate-900 min-h-[600px]`}>
            {/* Viewport Browser Header Bar */}
            <div className="px-4 py-2.5 bg-slate-900 border-b border-slate-800 flex items-center justify-between">
              <div className="flex items-center gap-1.5">
                <div className="w-2.5 h-2.5 rounded-full bg-rose-500/80" />
                <div className="w-2.5 h-2.5 rounded-full bg-amber-500/80" />
                <div className="w-2.5 h-2.5 rounded-full bg-emerald-500/80" />
              </div>
              <div className="text-[11px] font-mono text-slate-400 bg-slate-950 px-3 py-0.5 rounded border border-slate-800">
                https://{(resumeData.personal?.fullName || 'portfolio').toLowerCase().replace(/[^a-z0-9]/g, '-')}.dev
              </div>
              <span className="text-[10px] font-mono text-emerald-400 flex items-center gap-1">
                <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse"></span>
                Live
              </span>
            </div>

            {/* Template Render Container */}
            <div className="overflow-y-auto max-h-[calc(100vh-14rem)]">
              {renderTemplatePreview()}
            </div>
          </div>
        </div>
      </div>

      {/* Polish Modal */}
      <AIImproveModal
        isOpen={improveModal.isOpen}
        onClose={() => setImproveModal(prev => ({ ...prev, isOpen: false }))}
        originalText={improveModal.text}
        type={improveModal.type}
        onApply={improveModal.onApply}
      />
    </div>
  );
}
