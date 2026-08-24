import React, { useState, useRef } from 'react';
import { UploadCloud, FileText, Sparkles, Clipboard, CheckCircle2, AlertCircle, ArrowRight, ShieldCheck, Play } from 'lucide-react';
import PasteTextModal from './PasteTextModal';
import { SAMPLE_RESUMES } from '../../utils/sampleData';

export default function ResumeUpload({ onFileUpload, onTextSubmit, onSelectSample, isProcessing, error }) {
  const [isDragging, setIsDragging] = useState(false);
  const [isPasteModalOpen, setIsPasteModalOpen] = useState(false);
  const [selectedFile, setSelectedFile] = useState(null);
  const fileInputRef = useRef(null);

  const handleDragOver = (e) => {
    e.preventDefault();
    setIsDragging(true);
  };

  const handleDragLeave = () => {
    setIsDragging(false);
  };

  const handleDrop = (e) => {
    e.preventDefault();
    setIsDragging(false);
    if (e.dataTransfer.files && e.dataTransfer.files[0]) {
      processFile(e.dataTransfer.files[0]);
    }
  };

  const handleFileChange = (e) => {
    if (e.target.files && e.target.files[0]) {
      processFile(e.target.files[0]);
    }
  };

  const processFile = (file) => {
    // Validate file size (max 10MB)
    if (file.size > 10 * 1024 * 1024) {
      alert('File size exceeds 10MB limit. Please upload a smaller document.');
      return;
    }
    const ext = file.name.split('.').pop().toLowerCase();
    if (!['pdf', 'docx', 'doc', 'txt'].includes(ext)) {
      alert('Unsupported file format. Please upload a PDF (.pdf), Word document (.docx), or Text file (.txt).');
      return;
    }
    setSelectedFile(file);
    onFileUpload(file);
  };

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 py-12 space-y-10">
      {/* Header */}
      <div className="text-center space-y-3">
        <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-indigo-500/10 border border-indigo-500/20 text-indigo-400 text-xs font-mono font-medium">
          <Sparkles className="w-3.5 h-3.5" />
          <span>Step 1: Resume Ingestion</span>
        </div>
        <h2 className="text-3xl sm:text-4xl font-extrabold text-white">Upload Your Resume</h2>
        <p className="text-slate-400 text-base max-w-xl mx-auto">
          Upload your resume in PDF or Word format, or paste your text to extract structured career data.
        </p>
      </div>

      {/* Error Banner if any */}
      {error && (
        <div className="p-4 rounded-2xl bg-rose-500/10 border border-rose-500/30 flex items-center gap-3 text-rose-300 text-sm">
          <AlertCircle className="w-5 h-5 shrink-0 text-rose-400" />
          <p>{error}</p>
        </div>
      )}

      {/* Upload Dropzone */}
      <div
        onDragOver={handleDragOver}
        onDragLeave={handleDragLeave}
        onDrop={handleDrop}
        onClick={() => fileInputRef.current?.click()}
        className={`relative p-10 sm:p-14 rounded-3xl border-2 border-dashed transition duration-200 cursor-pointer flex flex-col items-center justify-center text-center space-y-4 ${
          isDragging
            ? 'border-indigo-400 bg-indigo-950/30 scale-[1.01]'
            : 'border-slate-800 bg-slate-900/40 hover:border-slate-700 hover:bg-slate-900/60'
        }`}
      >
        <input
          ref={fileInputRef}
          type="file"
          accept=".pdf,.docx,.doc,.txt"
          onChange={handleFileChange}
          className="hidden"
        />

        <div className="w-16 h-16 rounded-2xl bg-gradient-to-tr from-indigo-600/20 to-cyan-500/20 border border-indigo-500/30 flex items-center justify-center shadow-lg shadow-indigo-500/10">
          <UploadCloud className="w-8 h-8 text-indigo-400" />
        </div>

        <div className="space-y-1">
          <p className="text-lg font-bold text-white">
            {selectedFile ? selectedFile.name : 'Drag and drop your resume here'}
          </p>
          <p className="text-sm text-slate-400">
            Supports <span className="text-slate-200 font-medium">PDF</span>, <span className="text-slate-200 font-medium">DOCX</span>, and <span className="text-slate-200 font-medium">TXT</span> (up to 10MB)
          </p>
        </div>

        <div className="pt-2">
          <button
            type="button"
            className="px-5 py-2.5 rounded-xl bg-slate-800 hover:bg-slate-700 border border-slate-700 text-slate-200 font-medium text-xs sm:text-sm transition"
          >
            Browse Files from Computer
          </button>
        </div>
      </div>

      {/* Alternative Options: Paste text & Sample Presets */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        {/* Paste Text Card */}
        <div className="p-6 rounded-2xl bg-slate-900/60 border border-slate-800 flex flex-col justify-between space-y-4">
          <div className="flex items-start gap-3.5">
            <div className="w-10 h-10 rounded-xl bg-slate-800 border border-slate-700 flex items-center justify-center shrink-0">
              <Clipboard className="w-5 h-5 text-indigo-400" />
            </div>
            <div>
              <h3 className="text-base font-bold text-white">Paste Raw Text</h3>
              <p className="text-xs text-slate-400 mt-0.5">Don't have your resume file handy? Paste the text directly.</p>
            </div>
          </div>
          <button
            onClick={() => setIsPasteModalOpen(true)}
            className="w-full py-2.5 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-200 text-xs font-semibold border border-slate-700/80 transition flex items-center justify-center gap-1.5"
          >
            <span>Open Text Editor</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </button>
        </div>

        {/* Quick Sample Presets */}
        <div className="p-6 rounded-2xl bg-slate-900/60 border border-slate-800 flex flex-col justify-between space-y-4">
          <div className="flex items-start gap-3.5">
            <div className="w-10 h-10 rounded-xl bg-slate-800 border border-slate-700 flex items-center justify-center shrink-0">
              <Play className="w-5 h-5 text-emerald-400 fill-emerald-400" />
            </div>
            <div>
              <h3 className="text-base font-bold text-white">Instant Demo Presets</h3>
              <p className="text-xs text-slate-400 mt-0.5">Test the pipeline instantly with rich pre-built resumes.</p>
            </div>
          </div>
          <div className="grid grid-cols-2 gap-2">
            <button
              onClick={() => onSelectSample('softwareEngineer')}
              className="py-2 rounded-xl bg-indigo-600/20 hover:bg-indigo-600/30 border border-indigo-500/30 text-indigo-300 text-xs font-medium transition"
            >
              Full-Stack Dev
            </button>
            <button
              onClick={() => onSelectSample('aiEngineer')}
              className="py-2 rounded-xl bg-emerald-600/20 hover:bg-emerald-600/30 border border-emerald-500/30 text-emerald-300 text-xs font-medium transition"
            >
              AI / ML Eng
            </button>
          </div>
        </div>
      </div>

      {/* Privacy Callout */}
      <div className="p-4 rounded-2xl bg-slate-950 border border-slate-800/80 flex items-center gap-3 text-xs text-slate-400">
        <ShieldCheck className="w-4 h-4 text-emerald-400 shrink-0" />
        <span>Your resume is parsed exclusively in-memory and is never stored on disk.</span>
      </div>

      {/* Modal */}
      <PasteTextModal
        isOpen={isPasteModalOpen}
        onClose={() => setIsPasteModalOpen(false)}
        onSubmitText={(text) => {
          setIsPasteModalOpen(false);
          onTextSubmit(text);
        }}
      />
    </div>
  );
}
