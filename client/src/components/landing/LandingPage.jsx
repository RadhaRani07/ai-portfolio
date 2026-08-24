import React from 'react';
import Hero from './Hero';
import HowItWorks from './HowItWorks';
import Features from './Features';
import TemplateShowcase from './TemplateShowcase';
import PrivacyBanner from './PrivacyBanner';
import { Sparkles, ArrowRight } from 'lucide-react';

export default function LandingPage({ onStartWizard, onSelectSample, onSelectTemplate }) {
  return (
    <div className="space-y-12">
      {/* Hero Section */}
      <Hero
        onStart={onStartWizard}
        onTrySample={() => onSelectSample('softwareEngineer')}
      />

      {/* How It Works */}
      <HowItWorks />

      {/* Core Features */}
      <Features />

      {/* Interactive Template Showcase */}
      <TemplateShowcase onSelectTemplate={onSelectTemplate} />

      {/* Privacy Guarantee Banner */}
      <PrivacyBanner />

      {/* Bottom CTA Banner */}
      <section className="py-16 max-w-5xl mx-auto px-4 sm:px-6 text-center space-y-6">
        <div className="p-10 sm:p-14 rounded-3xl bg-gradient-to-tr from-indigo-950 via-slate-900 to-cyan-950 border border-indigo-500/30 shadow-2xl space-y-6">
          <h2 className="text-3xl sm:text-5xl font-black text-white">
            Ready to Build Your Engineering Portfolio?
          </h2>
          <p className="text-slate-300 text-sm sm:text-base max-w-xl mx-auto">
            Join thousands of developers turning simple PDF resumes into polished, high-converting portfolio websites.
          </p>
          <div className="flex justify-center pt-2">
            <button
              onClick={onStartWizard}
              className="px-8 py-4 rounded-xl bg-gradient-to-r from-indigo-600 to-indigo-500 hover:from-indigo-500 hover:to-indigo-600 text-white font-bold text-base shadow-xl shadow-indigo-600/30 flex items-center gap-2.5 transition transform hover:-translate-y-0.5"
            >
              <Sparkles className="w-5 h-5" />
              <span>Create My Portfolio</span>
              <ArrowRight className="w-5 h-5" />
            </button>
          </div>
        </div>
      </section>
    </div>
  );
}
