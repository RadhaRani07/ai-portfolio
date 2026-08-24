import React, { useState } from 'react';
import { 
  User, Briefcase, GraduationCap, FolderGit2, Award, 
  Sparkles, Plus, Trash2, Globe, Link2, Wrench, FileText, 
  ArrowRight, ShieldCheck, Check, MoveUp, MoveDown, HelpCircle
} from 'lucide-react';
import AIImproveModal from '../editor/AIImproveModal';

export default function ReviewEditor({ resumeData, onUpdateResumeData, onProceedToTemplate }) {
  const [activeSection, setActiveSection] = useState('personal');
  const [improveModalState, setImproveModalState] = useState({
    isOpen: false,
    text: '',
    type: 'bullet',
    onApply: null
  });

  // Helpers to update nested state immutably
  const updatePersonal = (field, val) => {
    onUpdateResumeData({
      ...resumeData,
      personal: { ...resumeData.personal, [field]: val }
    });
  };

  const updateLinks = (field, val) => {
    onUpdateResumeData({
      ...resumeData,
      links: { ...resumeData.links, [field]: val }
    });
  };

  const updateSummary = (val) => {
    onUpdateResumeData({
      ...resumeData,
      summary: val
    });
  };

  // Skills handlers
  const handleAddSkill = (category, skill) => {
    if (!skill.trim()) return;
    const current = resumeData.skills?.[category] || [];
    if (!current.includes(skill.trim())) {
      onUpdateResumeData({
        ...resumeData,
        skills: {
          ...resumeData.skills,
          [category]: [...current, skill.trim()]
        }
      });
    }
  };

  const handleRemoveSkill = (category, skillToRemove) => {
    const current = resumeData.skills?.[category] || [];
    onUpdateResumeData({
      ...resumeData,
      skills: {
        ...resumeData.skills,
        [category]: current.filter(s => s !== skillToRemove)
      }
    });
  };

  // Experience handlers
  const handleAddExperience = () => {
    const newItem = {
      id: Math.random().toString(36).substring(2, 9),
      company: 'New Company',
      role: 'Software Engineer',
      location: '',
      startDate: '2023',
      endDate: 'Present',
      current: true,
      description: '',
      highlights: ['Contributed to core development and system optimizations.'],
      technologies: []
    };
    onUpdateResumeData({
      ...resumeData,
      experience: [newItem, ...(resumeData.experience || [])]
    });
  };

  const handleUpdateExperience = (id, field, val) => {
    const updated = (resumeData.experience || []).map(item =>
      item.id === id ? { ...item, [field]: val } : item
    );
    onUpdateResumeData({ ...resumeData, experience: updated });
  };

  const handleRemoveExperience = (id) => {
    onUpdateResumeData({
      ...resumeData,
      experience: (resumeData.experience || []).filter(item => item.id !== id)
    });
  };

  // Projects handlers
  const handleAddProject = () => {
    const newItem = {
      id: Math.random().toString(36).substring(2, 9),
      title: 'New Featured Project',
      description: 'A modern web application built with clean architecture.',
      technologies: ['React', 'Node.js'],
      link: '',
      github: '',
      highlights: [],
      featured: true
    };
    onUpdateResumeData({
      ...resumeData,
      projects: [newItem, ...(resumeData.projects || [])]
    });
  };

  const handleUpdateProject = (id, field, val) => {
    const updated = (resumeData.projects || []).map(p =>
      p.id === id ? { ...p, [field]: val } : p
    );
    onUpdateResumeData({ ...resumeData, projects: updated });
  };

  const handleRemoveProject = (id) => {
    onUpdateResumeData({
      ...resumeData,
      projects: (resumeData.projects || []).filter(p => p.id !== id)
    });
  };

  // Education handlers
  const handleAddEducation = () => {
    const newItem = {
      id: Math.random().toString(36).substring(2, 9),
      institution: 'University Name',
      degree: 'Bachelor of Science',
      fieldOfStudy: 'Computer Science',
      location: '',
      startDate: '2019',
      endDate: '2023',
      gpa: '',
      honors: []
    };
    onUpdateResumeData({
      ...resumeData,
      education: [newItem, ...(resumeData.education || [])]
    });
  };

  const handleUpdateEducation = (id, field, val) => {
    const updated = (resumeData.education || []).map(edu =>
      edu.id === id ? { ...edu, [field]: val } : edu
    );
    onUpdateResumeData({ ...resumeData, education: updated });
  };

  const handleRemoveEducation = (id) => {
    onUpdateResumeData({
      ...resumeData,
      education: (resumeData.education || []).filter(edu => edu.id !== id)
    });
  };

  const SECTIONS = [
    { id: 'personal', label: 'Personal Info', icon: User },
    { id: 'summary', label: 'Summary & Bio', icon: FileText },
    { id: 'skills', label: 'Skills & Stack', icon: Wrench },
    { id: 'experience', label: `Experience (${resumeData.experience?.length || 0})`, icon: Briefcase },
    { id: 'projects', label: `Projects (${resumeData.projects?.length || 0})`, icon: FolderGit2 },
    { id: 'education', label: `Education (${resumeData.education?.length || 0})`, icon: GraduationCap },
    { id: 'links', label: 'Social Links', icon: Link2 },
  ];

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 py-10 space-y-8">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-slate-800 pb-6">
        <div>
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-emerald-500/10 text-emerald-400 text-xs font-mono font-medium mb-2">
            <ShieldCheck className="w-3.5 h-3.5" />
            <span>Extracted with Zero Hallucination</span>
          </div>
          <h2 className="text-2xl sm:text-3xl font-extrabold text-white">Review & Edit Resume Data</h2>
          <p className="text-slate-400 text-sm">
            Inspect, modify, or add any information extracted from your resume.
          </p>
        </div>

        <button
          onClick={onProceedToTemplate}
          className="px-6 py-3 rounded-xl bg-gradient-to-r from-indigo-600 to-indigo-500 hover:from-indigo-500 hover:to-indigo-600 text-white font-bold text-sm shadow-xl shadow-indigo-600/30 flex items-center justify-center gap-2 transition transform hover:-translate-y-0.5"
        >
          <span>Choose Template</span>
          <ArrowRight className="w-4 h-4" />
        </button>
      </div>

      {/* Grid Layout: Sidebar Navigation + Section Form */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        {/* Sidebar Nav */}
        <div className="lg:col-span-3 space-y-2">
          {SECTIONS.map((sec) => {
            const Icon = sec.icon;
            const isActive = activeSection === sec.id;
            return (
              <button
                key={sec.id}
                onClick={() => setActiveSection(sec.id)}
                className={`w-full flex items-center gap-3 px-4 py-3 rounded-2xl text-xs sm:text-sm font-semibold transition text-left ${
                  isActive
                    ? 'bg-indigo-600 text-white shadow-lg shadow-indigo-600/30'
                    : 'bg-slate-900/60 text-slate-400 hover:text-slate-200 hover:bg-slate-900 border border-slate-800'
                }`}
              >
                <Icon className={`w-4 h-4 ${isActive ? 'text-white' : 'text-slate-400'}`} />
                <span>{sec.label}</span>
              </button>
            );
          })}
        </div>

        {/* Section Content Area */}
        <div className="lg:col-span-9 bg-slate-900/80 border border-slate-800 rounded-3xl p-6 sm:p-8 shadow-xl space-y-6">
          {/* 1. Personal Info */}
          {activeSection === 'personal' && (
            <div className="space-y-6">
              <div className="border-b border-slate-800 pb-4">
                <h3 className="text-lg font-bold text-white">Personal Information</h3>
                <p className="text-xs text-slate-400">Core contact details displayed on your portfolio hero.</p>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="space-y-1.5">
                  <label className="text-xs font-semibold text-slate-300 font-mono">Full Name</label>
                  <input
                    type="text"
                    value={resumeData.personal?.fullName || ''}
                    onChange={(e) => updatePersonal('fullName', e.target.value)}
                    placeholder="e.g. Alex Morgan"
                    className="w-full p-3 rounded-xl bg-slate-950 border border-slate-800 text-sm text-slate-100 focus:outline-none focus:border-indigo-500"
                  />
                </div>

                <div className="space-y-1.5">
                  <label className="text-xs font-semibold text-slate-300 font-mono">Professional Title</label>
                  <input
                    type="text"
                    value={resumeData.personal?.title || ''}
                    onChange={(e) => updatePersonal('title', e.target.value)}
                    placeholder="e.g. Senior Full-Stack Engineer"
                    className="w-full p-3 rounded-xl bg-slate-950 border border-slate-800 text-sm text-slate-100 focus:outline-none focus:border-indigo-500"
                  />
                </div>

                <div className="space-y-1.5">
                  <label className="text-xs font-semibold text-slate-300 font-mono">Email Address</label>
                  <input
                    type="email"
                    value={resumeData.personal?.email || ''}
                    onChange={(e) => updatePersonal('email', e.target.value)}
                    placeholder="e.g. alex@example.com"
                    className="w-full p-3 rounded-xl bg-slate-950 border border-slate-800 text-sm text-slate-100 focus:outline-none focus:border-indigo-500"
                  />
                </div>

                <div className="space-y-1.5">
                  <label className="text-xs font-semibold text-slate-300 font-mono">Phone Number</label>
                  <input
                    type="text"
                    value={resumeData.personal?.phone || ''}
                    onChange={(e) => updatePersonal('phone', e.target.value)}
                    placeholder="e.g. (555) 123-4567"
                    className="w-full p-3 rounded-xl bg-slate-950 border border-slate-800 text-sm text-slate-100 focus:outline-none focus:border-indigo-500"
                  />
                </div>

                <div className="space-y-1.5 sm:col-span-2">
                  <label className="text-xs font-semibold text-slate-300 font-mono">Location</label>
                  <input
                    type="text"
                    value={resumeData.personal?.location || ''}
                    onChange={(e) => updatePersonal('location', e.target.value)}
                    placeholder="e.g. San Francisco, CA"
                    className="w-full p-3 rounded-xl bg-slate-950 border border-slate-800 text-sm text-slate-100 focus:outline-none focus:border-indigo-500"
                  />
                </div>

                <div className="space-y-1.5 sm:col-span-2">
                  <label className="text-xs font-semibold text-slate-300 font-mono">Tagline / Hero Hook</label>
                  <input
                    type="text"
                    value={resumeData.personal?.tagline || ''}
                    onChange={(e) => updatePersonal('tagline', e.target.value)}
                    placeholder="e.g. Building performant, high-scale distributed systems and user interfaces."
                    className="w-full p-3 rounded-xl bg-slate-950 border border-slate-800 text-sm text-slate-100 focus:outline-none focus:border-indigo-500"
                  />
                </div>
              </div>
            </div>
          )}

          {/* 2. Summary & Bio */}
          {activeSection === 'summary' && (
            <div className="space-y-4">
              <div className="flex items-center justify-between border-b border-slate-800 pb-4">
                <div>
                  <h3 className="text-lg font-bold text-white">Professional Summary</h3>
                  <p className="text-xs text-slate-400">High-level narrative about your background and strengths.</p>
                </div>

                <button
                  type="button"
                  onClick={() => {
                    setImproveModalState({
                      isOpen: true,
                      text: resumeData.summary || '',
                      type: 'summary',
                      onApply: (newSummary) => updateSummary(newSummary)
                    });
                  }}
                  className="px-3 py-1.5 rounded-xl bg-indigo-600/20 hover:bg-indigo-600/30 text-indigo-300 text-xs font-semibold border border-indigo-500/30 flex items-center gap-1.5 transition"
                >
                  <Sparkles className="w-3.5 h-3.5" />
                  <span>AI Polish Bio</span>
                </button>
              </div>

              <textarea
                value={resumeData.summary || ''}
                onChange={(e) => updateSummary(e.target.value)}
                rows={6}
                placeholder="Write a concise overview of your technical background, domain experience, and key accomplishments..."
                className="w-full p-4 rounded-2xl bg-slate-950 border border-slate-800 text-sm text-slate-100 focus:outline-none focus:border-indigo-500 leading-relaxed placeholder:text-slate-600"
              />
            </div>
          )}

          {/* 3. Skills */}
          {activeSection === 'skills' && (
            <div className="space-y-6">
              <div className="border-b border-slate-800 pb-4">
                <h3 className="text-lg font-bold text-white">Technical Skills & Categories</h3>
                <p className="text-xs text-slate-400">Categorize your languages, frameworks, and developer tools.</p>
              </div>

              {['languages', 'frameworks', 'tools', 'technical', 'soft'].map((catKey) => {
                const labelMap = {
                  languages: 'Programming Languages',
                  frameworks: 'Frameworks & Libraries',
                  tools: 'Cloud, DevOps & Tools',
                  technical: 'Technical Concepts & Architecture',
                  soft: 'Leadership & Soft Skills'
                };
                const skillsList = resumeData.skills?.[catKey] || [];

                return (
                  <div key={catKey} className="p-4 rounded-2xl bg-slate-950 border border-slate-800/80 space-y-3">
                    <div className="flex items-center justify-between">
                      <span className="text-xs font-mono font-bold uppercase tracking-wider text-indigo-400">
                        {labelMap[catKey]}
                      </span>
                      <span className="text-xs text-slate-500 font-mono">{skillsList.length} items</span>
                    </div>

                    {/* Skill Tags */}
                    <div className="flex flex-wrap gap-2">
                      {skillsList.map((skill) => (
                        <span
                          key={skill}
                          className="inline-flex items-center gap-1.5 px-3 py-1 rounded-xl bg-slate-900 border border-slate-700 text-xs font-mono text-slate-200 group"
                        >
                          <span>{skill}</span>
                          <button
                            type="button"
                            onClick={() => handleRemoveSkill(catKey, skill)}
                            className="text-slate-500 hover:text-rose-400 transition"
                          >
                            ×
                          </button>
                        </span>
                      ))}

                      {/* Add new tag input */}
                      <input
                        type="text"
                        placeholder="+ Add skill (Press Enter)"
                        onKeyDown={(e) => {
                          if (e.key === 'Enter') {
                            e.preventDefault();
                            handleAddSkill(catKey, e.currentTarget.value);
                            e.currentTarget.value = '';
                          }
                        }}
                        className="px-3 py-1 rounded-xl bg-slate-900/50 border border-dashed border-slate-700 text-xs text-slate-300 placeholder:text-slate-600 focus:outline-none focus:border-indigo-500"
                      />
                    </div>
                  </div>
                );
              })}
            </div>
          )}

          {/* 4. Experience */}
          {activeSection === 'experience' && (
            <div className="space-y-6">
              <div className="flex items-center justify-between border-b border-slate-800 pb-4">
                <div>
                  <h3 className="text-lg font-bold text-white">Work Experience</h3>
                  <p className="text-xs text-slate-400">Roles, responsibilities, and achievements.</p>
                </div>
                <button
                  type="button"
                  onClick={handleAddExperience}
                  className="px-3.5 py-1.5 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white text-xs font-semibold flex items-center gap-1.5 shadow-md shadow-indigo-600/30 transition"
                >
                  <Plus className="w-3.5 h-3.5" />
                  <span>Add Role</span>
                </button>
              </div>

              <div className="space-y-6">
                {(resumeData.experience || []).map((item, idx) => (
                  <div
                    key={item.id || idx}
                    className="p-6 rounded-2xl bg-slate-950 border border-slate-800 space-y-4 relative group"
                  >
                    <div className="flex items-center justify-between">
                      <span className="text-xs font-mono text-indigo-400 font-semibold">Position #{idx + 1}</span>
                      <button
                        type="button"
                        onClick={() => handleRemoveExperience(item.id)}
                        className="text-slate-500 hover:text-rose-400 p-1 transition"
                        title="Delete Role"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                      <div>
                        <label className="text-[11px] font-mono text-slate-400">Job Title / Role</label>
                        <input
                          type="text"
                          value={item.role || ''}
                          onChange={(e) => handleUpdateExperience(item.id, 'role', e.target.value)}
                          className="w-full p-2.5 rounded-xl bg-slate-900 border border-slate-800 text-xs text-slate-100 focus:outline-none focus:border-indigo-500"
                        />
                      </div>

                      <div>
                        <label className="text-[11px] font-mono text-slate-400">Company Name</label>
                        <input
                          type="text"
                          value={item.company || ''}
                          onChange={(e) => handleUpdateExperience(item.id, 'company', e.target.value)}
                          className="w-full p-2.5 rounded-xl bg-slate-900 border border-slate-800 text-xs text-slate-100 focus:outline-none focus:border-indigo-500"
                        />
                      </div>

                      <div>
                        <label className="text-[11px] font-mono text-slate-400">Start Date</label>
                        <input
                          type="text"
                          value={item.startDate || ''}
                          onChange={(e) => handleUpdateExperience(item.id, 'startDate', e.target.value)}
                          placeholder="e.g. 2022"
                          className="w-full p-2.5 rounded-xl bg-slate-900 border border-slate-800 text-xs text-slate-100 focus:outline-none focus:border-indigo-500"
                        />
                      </div>

                      <div>
                        <label className="text-[11px] font-mono text-slate-400">End Date</label>
                        <input
                          type="text"
                          value={item.endDate || ''}
                          onChange={(e) => handleUpdateExperience(item.id, 'endDate', e.target.value)}
                          placeholder="e.g. Present"
                          className="w-full p-2.5 rounded-xl bg-slate-900 border border-slate-800 text-xs text-slate-100 focus:outline-none focus:border-indigo-500"
                        />
                      </div>
                    </div>

                    <div>
                      <div className="flex items-center justify-between mb-1">
                        <label className="text-[11px] font-mono text-slate-400">Bullet Points / Highlights</label>
                        <button
                          type="button"
                          onClick={() => {
                            const bulletText = (item.highlights || []).join(' ');
                            setImproveModalState({
                              isOpen: true,
                              text: bulletText,
                              type: 'bullet',
                              onApply: (improved) => {
                                handleUpdateExperience(item.id, 'highlights', [improved]);
                              }
                            });
                          }}
                          className="text-[11px] text-indigo-400 hover:text-indigo-300 flex items-center gap-1 font-mono"
                        >
                          <Sparkles className="w-3 h-3" />
                          <span>AI Polish Highlights</span>
                        </button>
                      </div>

                      <textarea
                        value={(item.highlights || []).join('\n')}
                        onChange={(e) =>
                          handleUpdateExperience(
                            item.id,
                            'highlights',
                            e.target.value.split('\n').filter(Boolean)
                          )
                        }
                        rows={3}
                        placeholder="One achievement or responsibility per line..."
                        className="w-full p-3 rounded-xl bg-slate-900 border border-slate-800 text-xs text-slate-200 leading-relaxed focus:outline-none focus:border-indigo-500"
                      />
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* 5. Projects */}
          {activeSection === 'projects' && (
            <div className="space-y-6">
              <div className="flex items-center justify-between border-b border-slate-800 pb-4">
                <div>
                  <h3 className="text-lg font-bold text-white">Projects</h3>
                  <p className="text-xs text-slate-400">Portfolio showcases with links and tech stacks.</p>
                </div>
                <button
                  type="button"
                  onClick={handleAddProject}
                  className="px-3.5 py-1.5 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white text-xs font-semibold flex items-center gap-1.5 shadow-md shadow-indigo-600/30 transition"
                >
                  <Plus className="w-3.5 h-3.5" />
                  <span>Add Project</span>
                </button>
              </div>

              <div className="space-y-6">
                {(resumeData.projects || []).map((project, idx) => (
                  <div
                    key={project.id || idx}
                    className="p-6 rounded-2xl bg-slate-950 border border-slate-800 space-y-4"
                  >
                    <div className="flex items-center justify-between">
                      <span className="text-xs font-mono text-indigo-400 font-semibold">Project #{idx + 1}</span>
                      <button
                        type="button"
                        onClick={() => handleRemoveProject(project.id)}
                        className="text-slate-500 hover:text-rose-400 p-1 transition"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                      <div className="sm:col-span-2">
                        <label className="text-[11px] font-mono text-slate-400">Project Title</label>
                        <input
                          type="text"
                          value={project.title || ''}
                          onChange={(e) => handleUpdateProject(project.id, 'title', e.target.value)}
                          className="w-full p-2.5 rounded-xl bg-slate-900 border border-slate-800 text-xs text-slate-100 focus:outline-none focus:border-indigo-500"
                        />
                      </div>

                      <div className="sm:col-span-2">
                        <label className="text-[11px] font-mono text-slate-400">Description</label>
                        <textarea
                          value={project.description || ''}
                          onChange={(e) => handleUpdateProject(project.id, 'description', e.target.value)}
                          rows={2}
                          className="w-full p-2.5 rounded-xl bg-slate-900 border border-slate-800 text-xs text-slate-200 focus:outline-none focus:border-indigo-500"
                        />
                      </div>

                      <div>
                        <label className="text-[11px] font-mono text-slate-400">GitHub Repository URL</label>
                        <input
                          type="url"
                          value={project.github || ''}
                          onChange={(e) => handleUpdateProject(project.id, 'github', e.target.value)}
                          placeholder="https://github.com/..."
                          className="w-full p-2.5 rounded-xl bg-slate-900 border border-slate-800 text-xs text-slate-100 focus:outline-none focus:border-indigo-500"
                        />
                      </div>

                      <div>
                        <label className="text-[11px] font-mono text-slate-400">Live Demo URL</label>
                        <input
                          type="url"
                          value={project.link || ''}
                          onChange={(e) => handleUpdateProject(project.id, 'link', e.target.value)}
                          placeholder="https://..."
                          className="w-full p-2.5 rounded-xl bg-slate-900 border border-slate-800 text-xs text-slate-100 focus:outline-none focus:border-indigo-500"
                        />
                      </div>

                      <div className="sm:col-span-2">
                        <label className="text-[11px] font-mono text-slate-400">Tech Stack (comma separated)</label>
                        <input
                          type="text"
                          value={(project.technologies || []).join(', ')}
                          onChange={(e) =>
                            handleUpdateProject(
                              project.id,
                              'technologies',
                              e.target.value.split(',').map((s) => s.trim()).filter(Boolean)
                            )
                          }
                          placeholder="React, TypeScript, Tailwind CSS, Vite"
                          className="w-full p-2.5 rounded-xl bg-slate-900 border border-slate-800 text-xs text-slate-100 focus:outline-none focus:border-indigo-500"
                        />
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* 6. Education */}
          {activeSection === 'education' && (
            <div className="space-y-6">
              <div className="flex items-center justify-between border-b border-slate-800 pb-4">
                <div>
                  <h3 className="text-lg font-bold text-white">Education & Degrees</h3>
                  <p className="text-xs text-slate-400">Academic background, universities, and honors.</p>
                </div>
                <button
                  type="button"
                  onClick={handleAddEducation}
                  className="px-3.5 py-1.5 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white text-xs font-semibold flex items-center gap-1.5 shadow-md shadow-indigo-600/30 transition"
                >
                  <Plus className="w-3.5 h-3.5" />
                  <span>Add School</span>
                </button>
              </div>

              <div className="space-y-6">
                {(resumeData.education || []).map((edu, idx) => (
                  <div
                    key={edu.id || idx}
                    className="p-6 rounded-2xl bg-slate-950 border border-slate-800 space-y-4"
                  >
                    <div className="flex items-center justify-between">
                      <span className="text-xs font-mono text-indigo-400 font-semibold">Degree #{idx + 1}</span>
                      <button
                        type="button"
                        onClick={() => handleRemoveEducation(edu.id)}
                        className="text-slate-500 hover:text-rose-400 p-1 transition"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                      <div>
                        <label className="text-[11px] font-mono text-slate-400">Institution / University</label>
                        <input
                          type="text"
                          value={edu.institution || ''}
                          onChange={(e) => handleUpdateEducation(edu.id, 'institution', e.target.value)}
                          className="w-full p-2.5 rounded-xl bg-slate-900 border border-slate-800 text-xs text-slate-100 focus:outline-none focus:border-indigo-500"
                        />
                      </div>

                      <div>
                        <label className="text-[11px] font-mono text-slate-400">Degree & Major</label>
                        <input
                          type="text"
                          value={edu.degree || ''}
                          onChange={(e) => handleUpdateEducation(edu.id, 'degree', e.target.value)}
                          className="w-full p-2.5 rounded-xl bg-slate-900 border border-slate-800 text-xs text-slate-100 focus:outline-none focus:border-indigo-500"
                        />
                      </div>

                      <div>
                        <label className="text-[11px] font-mono text-slate-400">Dates Attended</label>
                        <input
                          type="text"
                          value={edu.startDate && edu.endDate ? `${edu.startDate} - ${edu.endDate}` : edu.startDate || edu.endDate || ''}
                          onChange={(e) => handleUpdateEducation(edu.id, 'startDate', e.target.value)}
                          placeholder="e.g. 2018 - 2022"
                          className="w-full p-2.5 rounded-xl bg-slate-900 border border-slate-800 text-xs text-slate-100 focus:outline-none focus:border-indigo-500"
                        />
                      </div>

                      <div>
                        <label className="text-[11px] font-mono text-slate-400">GPA / Honors (Optional)</label>
                        <input
                          type="text"
                          value={edu.gpa || ''}
                          onChange={(e) => handleUpdateEducation(edu.id, 'gpa', e.target.value)}
                          placeholder="e.g. 3.8 / 4.0"
                          className="w-full p-2.5 rounded-xl bg-slate-900 border border-slate-800 text-xs text-slate-100 focus:outline-none focus:border-indigo-500"
                        />
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* 7. Social Links */}
          {activeSection === 'links' && (
            <div className="space-y-6">
              <div className="border-b border-slate-800 pb-4">
                <h3 className="text-lg font-bold text-white">Social & Profile Links</h3>
                <p className="text-xs text-slate-400">Online links displayed on your portfolio navbar and footer.</p>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="space-y-1.5">
                  <label className="text-xs font-semibold text-slate-300 font-mono">LinkedIn Profile URL</label>
                  <input
                    type="url"
                    value={resumeData.links?.linkedin || ''}
                    onChange={(e) => updateLinks('linkedin', e.target.value)}
                    placeholder="https://linkedin.com/in/..."
                    className="w-full p-3 rounded-xl bg-slate-950 border border-slate-800 text-sm text-slate-100 focus:outline-none focus:border-indigo-500"
                  />
                </div>

                <div className="space-y-1.5">
                  <label className="text-xs font-semibold text-slate-300 font-mono">GitHub Profile URL</label>
                  <input
                    type="url"
                    value={resumeData.links?.github || ''}
                    onChange={(e) => updateLinks('github', e.target.value)}
                    placeholder="https://github.com/..."
                    className="w-full p-3 rounded-xl bg-slate-950 border border-slate-800 text-sm text-slate-100 focus:outline-none focus:border-indigo-500"
                  />
                </div>

                <div className="space-y-1.5">
                  <label className="text-xs font-semibold text-slate-300 font-mono">Personal Website / Blog</label>
                  <input
                    type="url"
                    value={resumeData.links?.website || ''}
                    onChange={(e) => updateLinks('website', e.target.value)}
                    placeholder="https://..."
                    className="w-full p-3 rounded-xl bg-slate-950 border border-slate-800 text-sm text-slate-100 focus:outline-none focus:border-indigo-500"
                  />
                </div>

                <div className="space-y-1.5">
                  <label className="text-xs font-semibold text-slate-300 font-mono">Twitter / X</label>
                  <input
                    type="url"
                    value={resumeData.links?.twitter || ''}
                    onChange={(e) => updateLinks('twitter', e.target.value)}
                    placeholder="https://x.com/..."
                    className="w-full p-3 rounded-xl bg-slate-950 border border-slate-800 text-sm text-slate-100 focus:outline-none focus:border-indigo-500"
                  />
                </div>
              </div>
            </div>
          )}
        </div>
      </div>

      {/* Polish Modal */}
      <AIImproveModal
        isOpen={improveModalState.isOpen}
        onClose={() => setImproveModalState((prev) => ({ ...prev, isOpen: false }))}
        originalText={improveModalState.text}
        type={improveModalState.type}
        onApply={improveModalState.onApply}
      />
    </div>
  );
}
