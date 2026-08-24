import React, { useState, useEffect } from 'react';
import Navbar from './components/layout/Navbar';
import Footer from './components/layout/Footer';
import StepTracker from './components/layout/StepTracker';
import LandingPage from './components/landing/LandingPage';
import ResumeUpload from './components/upload/ResumeUpload';
import MultiStageLoader from './components/analysis/MultiStageLoader';
import ReviewEditor from './components/review/ReviewEditor';
import TemplateSelector from './components/template/TemplateSelector';
import SplitEditor from './components/editor/SplitEditor';
import ExportView from './components/export/ExportView';
import { SAMPLE_RESUMES } from './utils/sampleData';
import { uploadAndParseResumeFile, extractStructuredResume } from './services/api';

const DEFAULT_RESUME = {
  personal: {
    fullName: '',
    title: '',
    email: '',
    phone: '',
    location: '',
    avatarUrl: null,
    tagline: ''
  },
  summary: '',
  links: {
    linkedin: '',
    github: '',
    website: '',
    twitter: '',
    other: []
  },
  skills: {
    languages: [],
    frameworks: [],
    tools: [],
    technical: [],
    soft: []
  },
  experience: [],
  education: [],
  projects: [],
  certifications: [],
  achievements: [],
  publications: [],
  interests: [],
  meta: {
    template: 'modern-developer',
    extractedWithAi: false,
    lastUpdated: new Date().toISOString()
  }
};

export default function App() {
  // Step 0: Landing, 1: Upload, 2: Analysis, 3: Review, 4: Template, 5: Editor, 6: Export
  const [currentStep, setCurrentStep] = useState(0);
  const [resumeData, setResumeData] = useState(() => {
    try {
      const saved = localStorage.getItem('ai_portfolio_resume_data');
      return saved ? JSON.parse(saved) : DEFAULT_RESUME;
    } catch {
      return DEFAULT_RESUME;
    }
  });
  const [selectedTemplate, setSelectedTemplate] = useState('modern-developer');
  const [uploadError, setUploadError] = useState(null);

  // Sync to local storage for persistence across reloads
  useEffect(() => {
    try {
      localStorage.setItem('ai_portfolio_resume_data', JSON.stringify(resumeData));
    } catch (e) {
      console.warn('LocalStorage save failed:', e);
    }
  }, [resumeData]);

  // Handle uploaded file (PDF / DOCX)
  const handleFileUpload = async (file) => {
    setUploadError(null);
    setCurrentStep(2); // Go to Analysis loader

    try {
      // 1. Upload & parse text on server
      const parseRes = await uploadAndParseResumeFile(file);
      // 2. Extract structured JSON via Gemini
      const aiRes = await extractStructuredResume(parseRes.text);

      setResumeData(aiRes.data);
    } catch (err) {
      console.error('File parsing failed:', err);
      setUploadError(err.message || 'Failed to process resume file.');
      setCurrentStep(1); // Return to upload step with error
    }
  };

  // Handle raw text submission
  const handleTextSubmit = async (text) => {
    setUploadError(null);
    setCurrentStep(2); // Go to Analysis loader

    try {
      const aiRes = await extractStructuredResume(text);
      setResumeData(aiRes.data);
    } catch (err) {
      console.error('Text extraction failed:', err);
      setUploadError(err.message || 'Failed to extract information from resume text.');
      setCurrentStep(1);
    }
  };

  // Handle instant sample preset
  const handleSelectSample = (sampleKey) => {
    const sample = SAMPLE_RESUMES[sampleKey];
    if (sample) {
      setResumeData(sample.structuredData);
      setCurrentStep(3); // Jump straight to review
    }
  };

  // Navigation handlers
  const handleReset = () => {
    if (window.confirm('Start over with a new resume? Any unsaved edits will be cleared.')) {
      setResumeData(DEFAULT_RESUME);
      setSelectedTemplate('modern-developer');
      setCurrentStep(0);
      localStorage.removeItem('ai_portfolio_resume_data');
    }
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#090d16] text-slate-100 selection:bg-indigo-500 selection:text-white">
      {/* Top Navbar */}
      <Navbar
        currentStep={currentStep}
        onNavigateHome={() => setCurrentStep(0)}
        onReset={handleReset}
      />

      {/* Step Wizard Progress Tracker */}
      <StepTracker
        currentStep={currentStep}
        onStepClick={(stepId) => setCurrentStep(stepId)}
      />

      {/* Main Content View Switcher */}
      <main className="flex-1">
        {currentStep === 0 && (
          <LandingPage
            onStartWizard={() => setCurrentStep(1)}
            onSelectSample={handleSelectSample}
            onSelectTemplate={(tmplId) => {
              setSelectedTemplate(tmplId);
              setCurrentStep(1);
            }}
          />
        )}

        {currentStep === 1 && (
          <ResumeUpload
            onFileUpload={handleFileUpload}
            onTextSubmit={handleTextSubmit}
            onSelectSample={handleSelectSample}
            error={uploadError}
          />
        )}

        {currentStep === 2 && (
          <MultiStageLoader
            onComplete={() => setCurrentStep(3)}
            autoAdvance={true}
          />
        )}

        {currentStep === 3 && (
          <ReviewEditor
            resumeData={resumeData}
            onUpdateResumeData={setResumeData}
            onProceedToTemplate={() => setCurrentStep(4)}
          />
        )}

        {currentStep === 4 && (
          <TemplateSelector
            selectedTemplate={selectedTemplate}
            onSelectTemplate={setSelectedTemplate}
            onProceedToEditor={() => setCurrentStep(5)}
          />
        )}

        {currentStep === 5 && (
          <SplitEditor
            resumeData={resumeData}
            onUpdateResumeData={setResumeData}
            template={selectedTemplate}
            onChangeTemplate={setSelectedTemplate}
            onProceedToExport={() => setCurrentStep(6)}
          />
        )}

        {currentStep === 6 && (
          <ExportView
            resumeData={resumeData}
            template={selectedTemplate}
            onBackToEditor={() => setCurrentStep(5)}
          />
        )}
      </main>

      {/* Footer (hidden in split-screen editor mode for full-height studio UX) */}
      {currentStep !== 5 && <Footer />}
    </div>
  );
}
