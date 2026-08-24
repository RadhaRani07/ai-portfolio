import React, { useState } from 'react';
import { 
  Download, ArrowLeft, Sparkles, CheckCircle2, 
  Globe, Rocket, Github, Terminal, Copy, Check, FileCode2, ShieldCheck 
} from 'lucide-react';
import { downloadPortfolioZip } from '../../services/api';

export default function ExportView({ resumeData, template, onBackToEditor }) {
  const [isDownloading, setIsDownloading] = useState(false);
  const [downloadSuccess, setDownloadSuccess] = useState(false);
  const [downloadError, setDownloadError] = useState(null);
  const [copiedCmd, setCopiedCmd] = useState(false);

  const handleDownload = async () => {
    setIsDownloading(true);
    setDownloadError(null);
    try {
      await downloadPortfolioZip(resumeData, template);
      setDownloadSuccess(true);
      setTimeout(() => setDownloadSuccess(false), 5000);
    } catch (err) {
      console.error('Download error:', err);
      setDownloadError(err.message || 'Failed to download portfolio ZIP.');
    } finally {
      setIsDownloading(false);
    }
  };

  const copyGitCommand = () => {
    navigator.clipboard.writeText('git init\ngit add .\ngit commit -m "Deploy portfolio"\ngit push origin main');
    setCopiedCmd(true);
    setTimeout(() => setCopiedCmd(false), 2500);
  };

  const templateLabels = {
    'modern-developer': 'Modern Developer (Dark)',
    'minimal-professional': 'Minimal Professional (Editorial)',
    'creative-developer': 'Creative Developer (Vibrant)'
  };

  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 py-12 space-y-12">
      {/* Header */}
      <div className="text-center space-y-3">
        <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 text-xs font-mono font-medium">
          <CheckCircle2 className="w-3.5 h-3.5" />
          <span>Portfolio Ready for Export</span>
        </div>
        <h2 className="text-3xl sm:text-4xl font-extrabold text-white">Your Developer Portfolio is Ready</h2>
        <p className="text-slate-400 text-sm max-w-xl mx-auto">
          Download your complete standalone portfolio package. 100% clean HTML5/CSS3/JS with zero build steps required.
        </p>
      </div>

      {/* Main Download Card */}
      <div className="p-8 sm:p-10 rounded-3xl bg-slate-900/80 border border-slate-800 shadow-2xl space-y-8">
        <div className="flex flex-col sm:flex-row items-center justify-between gap-6 pb-6 border-b border-slate-800">
          <div className="space-y-1 text-center sm:text-left">
            <span className="text-xs font-mono text-indigo-400">Selected Template</span>
            <h3 className="text-xl font-bold text-white">{templateLabels[template] || template}</h3>
            <p className="text-xs text-slate-400">
              Candidate: <span className="text-slate-200">{resumeData.personal?.fullName || 'Developer'}</span>
            </p>
          </div>

          <div className="flex items-center gap-3">
            <button
              onClick={onBackToEditor}
              className="px-4 py-3 rounded-xl border border-slate-700 text-slate-300 text-xs font-semibold hover:bg-slate-800 transition flex items-center gap-1.5"
            >
              <ArrowLeft className="w-4 h-4" />
              <span>Back to Editor</span>
            </button>

            <button
              onClick={handleDownload}
              disabled={isDownloading}
              className="px-8 py-3.5 rounded-xl bg-gradient-to-r from-indigo-600 to-indigo-500 hover:from-indigo-500 hover:to-indigo-600 text-white font-bold text-sm shadow-xl shadow-indigo-600/30 flex items-center gap-2.5 transition transform hover:-translate-y-0.5 disabled:opacity-50"
            >
              <Download className="w-4 h-4" />
              <span>{isDownloading ? 'Packaging ZIP...' : 'Download Portfolio ZIP'}</span>
            </button>
          </div>
        </div>

        {downloadSuccess && (
          <div className="p-4 rounded-2xl bg-emerald-500/10 border border-emerald-500/30 flex items-center gap-3 text-emerald-300 text-xs font-mono animate-in fade-in">
            <CheckCircle2 className="w-5 h-5 text-emerald-400 shrink-0" />
            <span>ZIP downloaded successfully! Check your browser downloads.</span>
          </div>
        )}

        {downloadError && (
          <div className="p-4 rounded-2xl bg-rose-500/10 border border-rose-500/30 flex items-center gap-3 text-rose-300 text-xs font-mono animate-in fade-in">
            <span className="text-base">⚠️</span>
            <span>{downloadError}</span>
          </div>
        )}

        {/* Bundle Content Inspection */}
        <div className="space-y-3">
          <span className="text-xs font-mono font-bold text-slate-400 uppercase tracking-wider">
            Package Contents (Included in ZIP)
          </span>
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
            {[
              { name: 'index.html', desc: 'Semantic HTML5 structure', icon: FileCode2 },
              { name: 'styles.css', desc: 'Responsive CSS styles', icon: FileCode2 },
              { name: 'script.js', desc: 'Interactive vanilla JS', icon: Terminal },
              { name: 'README.md', desc: '1-click deployment guide', icon: Rocket },
            ].map((file, i) => {
              const Icon = file.icon;
              return (
                <div key={i} className="p-3.5 rounded-xl bg-slate-950 border border-slate-800 space-y-1">
                  <div className="flex items-center gap-2 text-indigo-400">
                    <Icon className="w-4 h-4" />
                    <span className="font-mono text-xs font-bold text-slate-200">{file.name}</span>
                  </div>
                  <p className="text-[11px] text-slate-500">{file.desc}</p>
                </div>
              );
            })}
          </div>
        </div>
      </div>

      {/* 1-Click Hosting Guide */}
      <div className="space-y-6">
        <div className="text-center space-y-1">
          <h3 className="text-xl font-bold text-white">How to Host Your Portfolio for Free</h3>
          <p className="text-xs text-slate-400">Get a live URL with free SSL in less than 60 seconds.</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {/* Netlify Drop */}
          <div className="p-6 rounded-2xl bg-slate-900/60 border border-slate-800 space-y-3">
            <div className="w-10 h-10 rounded-xl bg-teal-500/10 border border-teal-500/20 flex items-center justify-center text-teal-400">
              <Globe className="w-5 h-5" />
            </div>
            <h4 className="font-bold text-sm text-white">1. Netlify Drop (Fastest)</h4>
            <p className="text-xs text-slate-400 leading-relaxed">
              Unzip the downloaded archive and simply drag the folder into{' '}
              <a href="https://app.netlify.com/drop" target="_blank" rel="noopener noreferrer" className="text-teal-400 underline">
                Netlify Drop
              </a>
              . Instant global CDN deployment.
            </p>
          </div>

          {/* Vercel */}
          <div className="p-6 rounded-2xl bg-slate-900/60 border border-slate-800 space-y-3">
            <div className="w-10 h-10 rounded-xl bg-indigo-500/10 border border-indigo-500/20 flex items-center justify-center text-indigo-400">
              <Rocket className="w-5 h-5" />
            </div>
            <h4 className="font-bold text-sm text-white">2. Vercel</h4>
            <p className="text-xs text-slate-400 leading-relaxed">
              Run <code className="px-1.5 py-0.5 rounded bg-slate-800 text-[11px] font-mono text-indigo-300">npx vercel</code> inside the unzipped folder or upload via the Vercel web dashboard.
            </p>
          </div>

          {/* GitHub Pages */}
          <div className="p-6 rounded-2xl bg-slate-900/60 border border-slate-800 space-y-3">
            <div className="w-10 h-10 rounded-xl bg-purple-500/10 border border-purple-500/20 flex items-center justify-center text-purple-400">
              <Github className="w-5 h-5" />
            </div>
            <h4 className="font-bold text-sm text-white">3. GitHub Pages</h4>
            <p className="text-xs text-slate-400 leading-relaxed">
              Push the extracted files to a GitHub repo named <code className="px-1 py-0.5 rounded bg-slate-800 text-[11px] font-mono">&lt;username&gt;.github.io</code> and enable Pages in settings.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
