# 🚀 AI-Assisted Portfolio Generator

> Transform any PDF or Word resume into a modern, responsive, deployable developer portfolio website in seconds using Google Gemini AI and zero-hallucination verification.

---

## 🌟 Overview

**AI Portfolio Generator** is a full-stack web application that ingests resumes (PDF, DOCX, or raw text), extracts structured career data using Google Gemini AI, allows complete interactive review and customization, provides 3 distinct responsive portfolio templates, and exports production-ready standalone static website packages (HTML5/CSS3/JS) ready for 1-click deployment on GitHub Pages, Vercel, or Netlify.

---

## 💎 Key Features

- **Multi-Format Ingestion**: Drag-and-drop PDF/DOCX parsing via in-memory extraction (`pdf-parse`, `mammoth`) or direct text input.
- **Strict Anti-Hallucination Guardrails**:
  - Temperature set to `0.1` for factual extraction.
  - Strict system prompt forbidding inventing companies, degrees, metrics, dates, or technologies.
  - Validated by rigorous **Zod** schema normalization.
- **Multi-Stage Animated Analysis**: Real-time visual feedback across reading, extraction, structuring, and studio preparation.
- **Full Review & Edit Suite**: Add, edit, remove, and reorder experience, education, projects, skills, and certifications.
- **Grounded AI Polish**: Smart tone adjustments (Action-oriented, Concise, Technical) that strengthen wording strictly without inventing new metrics or entities.
- **3 Visually Distinct Responsive Templates**:
  1. **Modern Developer**: Dark theme, glowing cyber accents, tech badge tags, interactive timeline.
  2. **Minimal Professional**: Refined editorial layout, monochromatic typography, executive elegance.
  3. **Creative Developer**: Bold vibrant gradients, playful modern cards, expressive typography.
- **Live Split-Screen Studio**: Left-side editable controls paired with right-side live interactive preview with instant Desktop / Tablet / Mobile viewport switching.
- **Production-Ready Standalone ZIP Export**: 1-click download of a self-contained archive containing `index.html`, `styles.css`, `script.js`, and `README.md` (zero frameworks, zero build steps, 100/100 Lighthouse performance).
- **100% Privacy-Preserving**: Files are processed purely in-memory and are never stored on disk or persistent databases.

---

## 🛠️ Tech Stack

### Frontend
- **React 18** + **Vite 6**
- **Tailwind CSS 3**
- **Lucide Icons**
- **Responsive Viewports** (Desktop, Tablet, Mobile)

### Backend
- **Node.js** + **Express**
- **Google Generative AI SDK** (`@google/generative-ai`)
- **Zod** Schema Validation
- **pdf-parse** & **mammoth** (In-memory document parsing)
- **archiver** (ZIP streaming and packaging)
- **Vitest** & **Supertest** (Automated test suites)

---

## 📁 Project Structure

```
Ai Portfolio/
├── client/                     # React + Vite frontend
│   ├── src/
│   │   ├── components/
│   │   │   ├── layout/         # Navbar, Footer, StepTracker
│   │   │   ├── landing/        # Hero, HowItWorks, Features, TemplateShowcase, PrivacyBanner
│   │   │   ├── upload/         # ResumeUpload, PasteTextModal
│   │   │   ├── analysis/       # MultiStageLoader
│   │   │   ├── review/         # ReviewEditor (Personal, Skills, Experience, Projects, etc.)
│   │   │   ├── template/       # TemplateSelector
│   │   │   ├── editor/         # SplitEditor, AIImproveModal
│   │   │   └── export/         # ExportView
│   │   ├── templates/          # ModernDeveloper, MinimalProfessional, CreativeDeveloper previews
│   │   ├── services/           # Frontend API client
│   │   ├── utils/              # sampleData, presets, helpers
│   │   ├── App.jsx             # Main application wizard orchestrator
│   │   ├── index.css
│   │   └── main.jsx
│   ├── index.html
│   ├── tailwind.config.js
│   └── vite.config.js
│
├── server/                     # Express API backend
│   ├── controllers/
│   │   ├── resumeController.js     # Upload & text extraction
│   │   ├── aiController.js         # Gemini extraction & grounded polish
│   │   └── portfolioController.js  # Live HTML preview & ZIP bundler
│   ├── services/
│   │   ├── geminiService.js        # Gemini API integration & fallback logic
│   │   ├── parserService.js        # PDF/DOCX parser & heuristic engine
│   │   └── templateEngine.js       # Standalone HTML/CSS/JS compiler
│   ├── middleware/
│   │   ├── uploadMiddleware.js     # Multer in-memory storage (10MB limit)
│   │   └── errorHandler.js         # Centralized error handler
│   ├── schemas/
│   │   └── resumeSchema.js         # Zod schema definitions & sanitizers
│   ├── routes/
│   │   └── api.js                  # Express API endpoints
│   ├── tests/                      # Automated test suite
│   ├── index.js                    # Server entry point
│   ├── .env.example
│   └── package.json
│
├── package.json                # Root development orchestrator
├── README.md                   # Project documentation
└── ARCHITECTURE.md             # Detailed system architecture
```

---

## ⚡ Quick Start

### 1. Prerequisites
- **Node.js** (v18 or higher)
- **npm** (v9 or higher)

### 2. Installation
Install all dependencies in root, client, and server with one command:
```bash
npm run install:all
```

### 3. Configure Environment Variables
Copy the `.env.example` in `server/`:
```bash
cp server/.env.example server/.env
```
Add your Google Gemini API Key in `server/.env`:
```env
PORT=5000
NODE_ENV=development
GEMINI_API_KEY=your_gemini_api_key_here
```
> *Note: If no API key is provided, the application will automatically fall back to its intelligent deterministic heuristic parser, allowing complete local testing!*

### 4. Run Locally
Start both backend and frontend concurrently:
```bash
npm run dev
```
- **Frontend**: `http://localhost:3000`
- **Backend API**: `http://localhost:5000`
- **Health Check**: `http://localhost:5000/api/health`

---

## 🧪 Testing

Run backend unit and integration tests:
```bash
npm test
```
Tests cover:
- PDF/DOCX buffer text extraction and heuristic fallbacks.
- Zod schema validation and null safety.
- Template compilation and empty section omission.
- API endpoints and ZIP bundle streaming.

---

## 🛡️ Anti-Hallucination & Privacy Model

1. **Zero Hallucination Architecture**:
   - The AI extraction prompt is strictly constrained to extract only explicitly present facts.
   - Missing fields default to `null` or empty arrays `[]`.
   - Never extrapolates hypothetical numbers, awards, or companies.
2. **Zero Storage Privacy**:
   - Resumes are received in-memory via Multer memory storage and immediately garbage collected after processing.
   - No resumes are persisted to disk or databases.
   - API keys remain strictly secure on the backend server.

---

## 🚀 How to Host Generated Portfolios

The downloaded ZIP contains standalone HTML5, CSS3, and JavaScript:

1. **Netlify Drop**: Drag and drop the unzipped folder into [Netlify Drop](https://app.netlify.com/drop).
2. **Vercel**: Deploy via the Vercel CLI (`npx vercel`) or web dashboard.
3. **GitHub Pages**: Push the extracted files to a repo named `<username>.github.io`.

---

## 📜 License
MIT License. Built with ❤️ for developers and students worldwide.
