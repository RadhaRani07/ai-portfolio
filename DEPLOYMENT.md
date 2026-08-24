# 🌐 Production Deployment Guide — AI Portfolio Generator

This guide provides end-to-end instructions for pushing the **AI-Assisted Portfolio Generator** to GitHub and deploying both the backend API and frontend client to free/cloud hosting platforms (**Render**, **Vercel**, **Railway**, **Netlify**).

---

## 📋 Table of Contents
1. [Security & Pre-Push Checklist](#1-security--pre-push-checklist)
2. [Step 1: Push Code to GitHub](#2-step-1-push-code-to-github)
3. [Step 2: Deploy Backend API (Render / Railway)](#3-step-2-deploy-backend-api)
4. [Step 3: Deploy Frontend Client (Vercel / Netlify / Render)](#4-step-3-deploy-frontend-client)
5. [Environment Variables Matrix](#5-environment-variables-matrix)
6. [Connecting Frontend to Backend](#6-connecting-frontend-to-backend)
7. [Automated 1-Click Deploy via Render Blueprint](#7-automated-1-click-deploy-via-render-blueprint)
8. [Automatic Redeployments on Git Push](#8-automatic-redeployments-on-git-push)

---

## 1. Security & Pre-Push Checklist

Before creating your Git repository, verify that no secret files will be tracked:
- ✅ `.env` and `server/.env` are included in `.gitignore`.
- ✅ No real Gemini API keys are hardcoded in source files.
- ✅ Environment template files (`.env.example`) contain variable placeholders only.

---

## 2. Step 1: Push Code to GitHub

### 1. Initialize Local Git Repository (if not already done)
Open your terminal in the project root:
```bash
git init
git add .
git commit -m "feat: initial production-ready release of AI Portfolio Generator"
```

### 2. Create a GitHub Repository
1. Go to [GitHub](https://github.com/new) and create a new repository (e.g. `ai-portfolio-generator`).
2. Do **not** check "Initialize with README" (since we already have one).

### 3. Push Local Code to GitHub
```bash
git branch -M main
git remote add origin https://github.com/<YOUR_GITHUB_USERNAME>/ai-portfolio-generator.git
git push -u origin main
```

---

## 3. Step 2: Deploy Backend API

### Deploying to Render (Recommended — Free Tier)
1. Log in to [Render Dashboard](https://dashboard.render.com).
2. Click **New +** $\rightarrow$ **Web Service**.
3. Connect your GitHub repository: `ai-portfolio-generator`.
4. Configure the service settings:
   - **Name**: `ai-portfolio-server`
   - **Root Directory**: `server` (or leave root and use prefix commands)
   - **Runtime**: `Node`
   - **Build Command**: `npm install`
   - **Start Command**: `npm start`
   - **Instance Type**: `Free`
5. Under **Environment Variables**, add:
   | Variable | Value | Description |
   |---|---|---|
   | `NODE_ENV` | `production` | Enables production mode |
   | `HOST` | `0.0.0.0` | Binds to all network interfaces |
   | `GEMINI_API_KEY` | `AIzaSy...` | Your Google Gemini API Key |
   | `CLIENT_URL` | `*` (or your frontend URL) | Allowed CORS origins |
6. Click **Create Web Service**.
7. Once deployed, note down your backend URL (e.g., `https://ai-portfolio-server.onrender.com`).
8. Test the live health endpoint:
   ```
   https://ai-portfolio-server.onrender.com/api/health
   ```

---

## 4. Step 3: Deploy Frontend Client

### Option A: Deploying to Vercel (Fastest Frontend CDN)
1. Go to [Vercel Dashboard](https://vercel.com/new) and import your GitHub repository.
2. Configure project settings:
   - **Framework Preset**: `Vite`
   - **Root Directory**: `client`
   - **Build Command**: `npm run build`
   - **Output Directory**: `dist`
3. Under **Environment Variables**, add:
   | Variable | Value |
   |---|---|
   | `VITE_API_URL` | `https://ai-portfolio-server.onrender.com` (Your Backend URL) |
4. Click **Deploy**.
5. Once complete, your frontend is live worldwide with SSL (e.g., `https://ai-portfolio-generator.vercel.app`).

### Option B: Deploying to Netlify
1. Go to [Netlify Dashboard](https://app.netlify.com/) $\rightarrow$ **Add new site** $\rightarrow$ **Import an existing project**.
2. Select your GitHub repository.
3. Configure settings:
   - **Base directory**: `client`
   - **Build command**: `npm run build`
   - **Publish directory**: `client/dist`
4. Add environment variable:
   - `VITE_API_URL` = `https://ai-portfolio-server.onrender.com`
5. Click **Deploy site**.

---

## 5. Environment Variables Matrix

### Backend (`server/`)
| Variable | Required? | Default | Description |
|---|---|---|---|
| `PORT` | Auto-injected | `5000` | Port assigned by hosting provider |
| `HOST` | Recommended | `0.0.0.0` | Host binding for cloud containers |
| `NODE_ENV` | Yes | `production` | Node runtime environment |
| `GEMINI_API_KEY` | Optional | None | Google Gemini API Key for neural parsing & text polish |
| `CLIENT_URL` | Optional | `*` | Comma-separated list of allowed CORS domains |

### Frontend (`client/`)
| Variable | Required in Prod? | Default | Description |
|---|---|---|---|
| `VITE_API_URL` | **Yes** (in production) | `''` (uses `/api`) | Base URL of deployed backend API |

---

## 6. Connecting Frontend to Backend

1. Deploy the **Backend** first and copy its live URL (e.g. `https://my-backend.onrender.com`).
2. Deploy the **Frontend** and set `VITE_API_URL` = `https://my-backend.onrender.com`.
3. In your **Backend** environment variables, update `CLIENT_URL` to your frontend domain (e.g. `https://my-portfolio-generator.vercel.app`) to enforce strict CORS security.

---

## 7. Automated 1-Click Deploy via Render Blueprint

This repository includes a `render.yaml` blueprint specification. You can deploy both the API server and the frontend client simultaneously on Render:

1. Log in to [Render](https://dashboard.render.com).
2. Click **New +** $\rightarrow$ **Blueprint**.
3. Connect your repository. Render will detect `render.yaml` automatically.
4. Set the `GEMINI_API_KEY` in the prompt.
5. Click **Apply** to deploy both services with automatic routing and internal linking.

---

## 8. Automatic Redeployments on Git Push

Both Render and Vercel support continuous deployment:
- Whenever you run `git push origin main`, Render and Vercel automatically detect changes, rebuild the respective applications, and redeploy with zero downtime.
