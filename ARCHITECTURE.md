# 🏛️ Architecture & System Design — AI Portfolio Generator

This document provides a detailed overview of the system architecture, data models, API endpoints, security, and privacy design of **AI Portfolio Generator**.

---

## 1. System Architecture Diagram

```mermaid
graph TD
    subgraph Client [Frontend - React + Vite + Tailwind]
        LP[Landing Page] --> UPL[Resume Ingestion Dropzone]
        UPL --> MSL[Multi-Stage Analysis Loader]
        MSL --> RE[Review & Edit Suite]
        RE --> TS[Template Selector]
        TS --> SE[Split-Screen Live Studio]
        SE --> EXP[Export & ZIP Downloader]
        
        SE <-->|Real-time Preview Sync| PREV[3 Template Previews]
    end

    subgraph Backend [Server - Node.js + Express API]
        R_PARSE[POST /api/resume/parse]
        R_EXTRACT[POST /api/ai/extract]
        R_IMPROVE[POST /api/ai/improve]
        R_PREVIEW[POST /api/portfolio/preview]
        R_EXPORT[POST /api/portfolio/export-zip]
        
        MEM[Multer Memory Storage]
        ENG_PDF[pdf-parse / mammoth]
        GEMINI[Google Gemini AI Engine]
        HEUR[Deterministic Parser Fallback]
        ZOD[Zod Schema Validation]
        TMPL[Standalone Template Compiler]
        ZIP[Archiver ZIP Streamer]
    end

    UPL -->|Upload PDF/DOCX| R_PARSE
    R_PARSE --> MEM --> ENG_PDF
    ENG_PDF -->|Raw Text| R_EXTRACT
    R_EXTRACT --> GEMINI
    GEMINI -.->|Fallback on error/no key| HEUR
    GEMINI --> ZOD
    HEUR --> ZOD
    ZOD -->|Validated Resume JSON| MSL
    
    SE -->|Grounded AI Polish Request| R_IMPROVE --> GEMINI
    EXP -->|Generate Standalone Archive| R_EXPORT --> TMPL --> ZIP
    ZIP -->|ZIP Stream Attachment| EXP
```

---

## 2. Component Breakdown

### A. Frontend Layer (`client/`)
- **App Orchestrator (`App.jsx`)**: Manages the wizard state machine across steps (0: Landing, 1: Upload, 2: Analysis, 3: Review, 4: Template, 5: Studio, 6: Export) with `localStorage` state backup.
- **Review & Edit Studio (`ReviewEditor.jsx`)**: Modular editors with field-level controls for Personal, Summary, Skills, Experience, Education, Projects, and Social Links.
- **Live Preview System (`SplitEditor.jsx`)**: Renders real-time responsive previews with viewport switcher (Desktop, Tablet 768px, Mobile 375px).
- **Template Engines (`templates/`)**: Live React preview components matching the exact CSS and semantic structure of the compiled standalone websites.

### B. Backend Layer (`server/`)
- **Text Ingestion Service (`services/parserService.js`)**: In-memory extraction of raw text from PDF and Word documents without disk persistence.
- **Gemini AI Service (`services/geminiService.js`)**: Encapsulates Gemini API calls with strict anti-hallucination prompts (temperature 0.1) and response JSON validation.
- **Template Compiler (`services/templateEngine.js`)**: Generates standalone HTML5, CSS3, and JavaScript files without external runtime dependencies.
- **Export Packaging (`controllers/portfolioController.js`)**: Uses `archiver` to compress the generated HTML, CSS, JS, and README into a `.zip` stream.

---

## 3. Data Schema & Validation (`server/schemas/resumeSchema.js`)

All resume data is strictly validated and sanitized using **Zod**:

```typescript
interface ResumeData {
  personal: {
    fullName: string;
    title: string;
    email: string | null;
    phone: string | null;
    location: string | null;
    avatarUrl: string | null;
    tagline: string | null;
  };
  summary: string | null;
  links: {
    linkedin: string | null;
    github: string | null;
    website: string | null;
    twitter: string | null;
    other: Array<{ label: string; url: string }>;
  };
  skills: {
    languages: string[];
    frameworks: string[];
    tools: string[];
    technical: string[];
    soft: string[];
  };
  experience: Array<{
    id: string;
    company: string;
    role: string;
    location: string | null;
    startDate: string | null;
    endDate: string | null;
    current: boolean;
    description: string | null;
    highlights: string[];
    technologies: string[];
  }>;
  education: Array<{
    id: string;
    institution: string;
    degree: string;
    fieldOfStudy: string | null;
    location: string | null;
    startDate: string | null;
    endDate: string | null;
    gpa: string | null;
    honors: string[];
  }>;
  projects: Array<{
    id: string;
    title: string;
    description: string;
    technologies: string[];
    link: string | null;
    github: string | null;
    highlights: string[];
    role: string | null;
    featured: boolean;
  }>;
  certifications: Array<{
    id: string;
    name: string;
    issuer: string;
    issueDate: string | null;
    expiryDate: string | null;
    credentialId: string | null;
    url: string | null;
  }>;
  achievements: Array<{
    id: string;
    title: string;
    issuer: string | null;
    date: string | null;
    description: string | null;
  }>;
  publications: Array<{
    id: string;
    title: string;
    publisher: string | null;
    date: string | null;
    url: string | null;
    description: string | null;
  }>;
  interests: string[];
  meta: {
    template: 'modern-developer' | 'minimal-professional' | 'creative-developer';
    extractedWithAi: boolean;
    lastUpdated: string;
  };
}
```

---

## 4. API Endpoints Specification

| Method | Endpoint | Description | Request Body / Form | Response |
|---|---|---|---|---|
| `GET` | `/api/health` | Backend status & Gemini key check | None | `{ status: 'ok', aiConfigured: boolean }` |
| `POST` | `/api/resume/parse` | Ingests PDF/DOCX file | `multipart/form-data` with `resume` file | `{ success: true, text: string, fileInfo: object }` |
| `POST` | `/api/ai/extract` | Extracts structured JSON from text | `{ text: string }` | `{ success: true, data: ResumeData, source: string }` |
| `POST` | `/api/ai/improve` | Grounded AI wording polish | `{ text, type, tone }` | `{ success: true, improvedText, changesMade, aiAssisted }` |
| `POST` | `/api/portfolio/preview` | Generates standalone HTML | `{ resumeData, template }` | `{ success: true, html, css, js, template }` |
| `POST` | `/api/portfolio/export-zip` | Packages and downloads ZIP | `{ resumeData, template }` | `application/zip` stream attachment |

---

## 5. Security & Privacy Guarantees

1. **In-Memory Document Handling**: Multer `memoryStorage` guarantees that uploaded PDF/DOCX documents are parsed entirely in RAM and immediately garbage collected without touching server disks.
2. **Backend API Key Shielding**: `GEMINI_API_KEY` is loaded strictly on the server side via environment variables and never exposed to the client bundle.
3. **Strict Zero-Hallucination Prompting**: System prompt temperature `0.1` and schema bounds ensure no synthetic qualifications, companies, degrees, or metrics are injected into user portfolios.
4. **Input Sanitization**: Special HTML characters are escaped in template generation to prevent Cross-Site Scripting (XSS) in exported bundles.
