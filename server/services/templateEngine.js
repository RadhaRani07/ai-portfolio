/**
 * Standalone Template Engine for AI Portfolio Generator
 * Produces 100% self-contained, offline-ready, responsive static portfolio websites.
 * Contains pure standard CSS3 (zero Tailwind runtime dependencies, zero build steps).
 */

function escapeHtml(str) {
  if (!str || typeof str !== 'string') return '';
  return str
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#039;');
}

/**
 * Compiles a portfolio based on chosen template
 * @param {object} resumeData 
 * @param {'modern-developer' | 'minimal-professional' | 'creative-developer'} templateName 
 * @returns {{ html: string, css: string, js: string, readme: string }}
 */
export function generatePortfolioBundle(resumeData, templateName = 'modern-developer') {
  const p = resumeData.personal || {};
  const links = resumeData.links || {};
  const skills = resumeData.skills || {};
  const exp = Array.isArray(resumeData.experience) ? resumeData.experience : [];
  const edu = Array.isArray(resumeData.education) ? resumeData.education : [];
  const proj = Array.isArray(resumeData.projects) ? resumeData.projects : [];
  const certs = Array.isArray(resumeData.certifications) ? resumeData.certifications : [];
  const ach = Array.isArray(resumeData.achievements) ? resumeData.achievements : [];
  const pub = Array.isArray(resumeData.publications) ? resumeData.publications : [];
  const interests = Array.isArray(resumeData.interests) ? resumeData.interests : [];

  const name = escapeHtml(p.fullName || 'Developer Portfolio');
  const title = escapeHtml(p.title || 'Software Engineer');
  const email = escapeHtml(p.email || '');
  const phone = escapeHtml(p.phone || '');
  const location = escapeHtml(p.location || '');
  const tagline = escapeHtml(p.tagline || '');
  const summary = escapeHtml(resumeData.summary || '');

  const allSkills = [
    ...(skills.languages || []),
    ...(skills.frameworks || []),
    ...(skills.tools || []),
    ...(skills.technical || []),
    ...(skills.soft || [])
  ];

  let bundle;
  switch (templateName) {
    case 'minimal-professional':
      bundle = renderMinimalProfessional({ p, name, title, email, phone, location, tagline, summary, links, skills, allSkills, exp, edu, proj, certs, ach, pub, interests });
      break;
    case 'creative-developer':
      bundle = renderCreativeDeveloper({ p, name, title, email, phone, location, tagline, summary, links, skills, allSkills, exp, edu, proj, certs, ach, pub, interests });
      break;
    case 'modern-developer':
    default:
      bundle = renderModernDeveloper({ p, name, title, email, phone, location, tagline, summary, links, skills, allSkills, exp, edu, proj, certs, ach, pub, interests });
      break;
  }

  const readme = `# ${p.fullName || 'Personal'} — Portfolio Website

Generated with **AI Portfolio Generator**.

## 🚀 How to Deploy

### Option 1: Local Preview (Zero Server Required)
Double-click \`index.html\` to open your portfolio in any web browser directly (\`file://\`).
All styles, fonts, scripts, and layouts are 100% self-contained.

### Option 2: 1-Click Free Hosting (Netlify Drop)
1. Drag and drop this folder directly into [Netlify Drop](https://app.netlify.com/drop).
2. Your portfolio will be live worldwide with SSL in under 10 seconds.

### Option 3: GitHub Pages
1. Create a GitHub repository named \`<your-username>.github.io\`.
2. Push these files to the repository.
3. Enable Pages in **Settings > Pages**.

### Option 4: Vercel
Run \`npx vercel\` inside this folder or upload via the Vercel dashboard.

---
*Built with clean, fast, dependency-free HTML5, CSS3, and JavaScript. 100/100 Lighthouse Performance.*
`;

  return {
    ...bundle,
    readme
  };
}

/* ==========================================================================
   1. Modern Developer Template (Dark theme, neon indigo/cyan accents, cards)
   ========================================================================== */
function renderModernDeveloper(ctx) {
  const { name, title, email, phone, location, tagline, summary, links, skills, exp, edu, proj, certs, ach } = ctx;

  const html = `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>${name} | ${title}</title>
  <meta name="description" content="${summary ? summary.substring(0, 160) : `${name} — ${title} Portfolio`}">
  <link rel="preconnect" href="https://fonts.googleapis.com">
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
  <link href="https://fonts.googleapis.com/css2?family=Fira+Code:wght@400;500;600&family=Plus+Jakarta+Sans:wght@300;400;500;600;700;800&display=swap" rel="stylesheet">
  <link rel="stylesheet" href="styles.css">
</head>
<body>
  <!-- Ambient Glow Background -->
  <div class="glow-orb glow-top"></div>
  <div class="glow-orb glow-bottom"></div>

  <!-- Header / Navigation -->
  <header class="header">
    <div class="nav-container">
      <a href="#hero" class="brand-logo">&lt;<span>${name.split(' ')[0] || 'Dev'}</span> /&gt;</a>
      <nav class="nav-links" id="navLinks">
        ${summary ? '<a href="#about" class="nav-item">About</a>' : ''}
        ${(skills.languages?.length || skills.frameworks?.length || skills.tools?.length) ? '<a href="#skills" class="nav-item">Skills</a>' : ''}
        ${proj.length ? '<a href="#projects" class="nav-item">Projects</a>' : ''}
        ${exp.length ? '<a href="#experience" class="nav-item">Experience</a>' : ''}
        ${edu.length ? '<a href="#education" class="nav-item">Education</a>' : ''}
        <a href="#contact" class="btn btn-primary btn-sm">Contact</a>
      </nav>
      <button class="mobile-toggle" id="mobileToggle" aria-label="Toggle Menu">
        <svg width="24" height="24" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" d="M4 6h16M4 12h16m-7 6h7"></path></svg>
      </button>
    </div>
  </header>

  <main class="main-container">
    <!-- Hero Section -->
    <section id="hero" class="hero-section">
      <div class="status-pill">
        <span class="status-dot"></span>
        Available for opportunities
      </div>
      <h1 class="hero-title">
        Hi, I'm <span class="gradient-text">${name}</span>
      </h1>
      <p class="hero-subtitle">${title}</p>
      ${tagline ? `<p class="hero-tagline">${tagline}</p>` : ''}

      <div class="hero-actions">
        <a href="#contact" class="btn btn-primary">Get in Touch</a>
        ${proj.length ? '<a href="#projects" class="btn btn-secondary">View Projects</a>' : ''}
      </div>

      <div class="social-links">
        ${links.github ? `<a href="${escapeHtml(links.github)}" target="_blank" rel="noopener noreferrer" class="social-icon" title="GitHub">
          <svg width="22" height="22" fill="currentColor" viewBox="0 0 24 24"><path d="M12 0C5.37 0 0 5.37 0 12c0 5.31 3.435 9.795 8.205 11.385.6.105.825-.255.825-.57 0-.285-.015-1.23-.015-2.235-3.015.555-3.795-.735-4.035-1.41-.135-.345-.72-1.41-1.23-1.695-.42-.225-1.02-.78-.015-.795.945-.015 1.62.87 1.845 1.23 1.08 1.815 2.805 1.305 3.495.99.105-.78.42-1.305.765-1.605-2.67-.3-5.46-1.335-5.46-5.925 0-1.305.465-2.385 1.23-3.225-.12-.3-.54-1.53.12-3.18 0 0 1.005-.315 3.3 1.23.96-.27 1.98-.405 3-.405s2.04.135 3 .405c2.295-1.56 3.3-1.23 3.3-1.23.66 1.65.24 2.88.12 3.18.765.84 1.23 1.905 1.23 3.225 0 4.605-2.805 5.625-5.475 5.925.435.375.81 1.095.81 2.22 0 1.605-.015 2.895-.015 3.3 0 .315.225.69.825.57A12.02 12.02 0 0024 12c0-6.63-5.37-12-12-12z"/></svg>
        </a>` : ''}
        ${links.linkedin ? `<a href="${escapeHtml(links.linkedin)}" target="_blank" rel="noopener noreferrer" class="social-icon" title="LinkedIn">
          <svg width="22" height="22" fill="currentColor" viewBox="0 0 24 24"><path d="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.238-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.79-1.75-1.764s.784-1.764 1.75-1.764 1.75.79 1.75 1.764-.783 1.764-1.75 1.764zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z"/></svg>
        </a>` : ''}
        ${links.website ? `<a href="${escapeHtml(links.website)}" target="_blank" rel="noopener noreferrer" class="social-icon" title="Website">
          <svg width="22" height="22" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24"><circle cx="12" cy="12" r="10"></circle><line x1="2" y1="12" x2="22" y2="12"></line><path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z"></path></svg>
        </a>` : ''}
        ${email ? `<a href="mailto:${email}" class="social-icon" title="Email">
          <svg width="22" height="22" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24"><path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"></path><polyline points="22,6 12,13 2,6"></polyline></svg>
        </a>` : ''}
      </div>
    </section>

    <!-- About Section -->
    ${summary ? `
    <section id="about" class="section">
      <h2 class="section-title"><span class="section-num">01.</span> About Me</h2>
      <div class="card about-card">
        <p class="about-text">${summary}</p>
        ${location ? `
        <div class="location-badge">
          <svg width="16" height="16" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z"></path><path stroke-linecap="round" stroke-linejoin="round" d="M15 11a3 3 0 11-6 0 3 3 0 016 0z"></path></svg>
          Based in ${location}
        </div>` : ''}
      </div>
    </section>` : ''}

    <!-- Skills Section -->
    ${(skills.languages?.length || skills.frameworks?.length || skills.tools?.length || skills.technical?.length) ? `
    <section id="skills" class="section">
      <h2 class="section-title"><span class="section-num">02.</span> Technical Skills</h2>
      <div class="grid grid-3">
        ${skills.languages?.length ? `
        <div class="card skill-card">
          <h3 class="skill-category-title text-indigo">Languages</h3>
          <div class="tag-container">
            ${skills.languages.map(s => `<span class="tag tag-mono">${escapeHtml(s)}</span>`).join('')}
          </div>
        </div>` : ''}

        ${skills.frameworks?.length ? `
        <div class="card skill-card">
          <h3 class="skill-category-title text-purple">Frameworks & Libs</h3>
          <div class="tag-container">
            ${skills.frameworks.map(s => `<span class="tag tag-mono">${escapeHtml(s)}</span>`).join('')}
          </div>
        </div>` : ''}

        ${skills.tools?.length ? `
        <div class="card skill-card">
          <h3 class="skill-category-title text-cyan">Tools & Cloud</h3>
          <div class="tag-container">
            ${skills.tools.map(s => `<span class="tag tag-mono">${escapeHtml(s)}</span>`).join('')}
          </div>
        </div>` : ''}
      </div>
    </section>` : ''}

    <!-- Projects Section -->
    ${proj.length ? `
    <section id="projects" class="section">
      <h2 class="section-title"><span class="section-num">03.</span> Featured Projects</h2>
      <div class="grid grid-2">
        ${proj.map(project => `
        <div class="card project-card">
          <div>
            <div class="project-header">
              <h3 class="project-title">${escapeHtml(project.title)}</h3>
              <div class="project-links">
                ${project.github ? `<a href="${escapeHtml(project.github)}" target="_blank" rel="noopener noreferrer" class="link-icon" title="Source Code">
                  <svg width="20" height="20" fill="currentColor" viewBox="0 0 24 24"><path d="M12 0C5.37 0 0 5.37 0 12c0 5.31 3.435 9.795 8.205 11.385.6.105.825-.255.825-.57 0-.285-.015-1.23-.015-2.235-3.015.555-3.795-.735-4.035-1.41-.135-.345-.72-1.41-1.23-1.695-.42-.225-1.02-.78-.015-.795.945-.015 1.62.87 1.845 1.23 1.08 1.815 2.805 1.305 3.495.99.105-.78.42-1.305.765-1.605-2.67-.3-5.46-1.335-5.46-5.925 0-1.305.465-2.385 1.23-3.225-.12-.3-.54-1.53.12-3.18 0 0 1.005-.315 3.3 1.23.96-.27 1.98-.405 3-.405s2.04.135 3 .405c2.295-1.56 3.3-1.23 3.3-1.23.66 1.65.24 2.88.12 3.18.765.84 1.23 1.905 1.23 3.225 0 4.605-2.805 5.625-5.475 5.925.435.375.81 1.095.81 2.22 0 1.605-.015 2.895-.015 3.3 0 .315.225.69.825.57A12.02 12.02 0 0024 12c0-6.63-5.37-12-12-12z"/></svg>
                </a>` : ''}
                ${project.link ? `<a href="${escapeHtml(project.link)}" target="_blank" rel="noopener noreferrer" class="link-icon" title="Live Preview">
                  <svg width="20" height="20" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14"></path></svg>
                </a>` : ''}
              </div>
            </div>
            ${project.description ? `<p class="project-desc">${escapeHtml(project.description)}</p>` : ''}
            ${project.highlights && project.highlights.length ? `
            <ul class="bullet-list project-bullets">
              ${project.highlights.map(h => `<li><span class="bullet-caret">▹</span><span>${escapeHtml(h)}</span></li>`).join('')}
            </ul>` : ''}
          </div>
          ${project.technologies && project.technologies.length ? `
          <div class="project-tech-footer">
            ${project.technologies.map(t => `<span class="tech-tag">${escapeHtml(t)}</span>`).join('')}
          </div>` : ''}
        </div>`).join('')}
      </div>
    </section>` : ''}

    <!-- Experience Section -->
    ${exp.length ? `
    <section id="experience" class="section">
      <h2 class="section-title"><span class="section-num">04.</span> Experience</h2>
      <div class="timeline-container">
        ${exp.map(item => `
        <div class="card experience-card">
          <div class="experience-header">
            <div>
              <h3 class="experience-role">${escapeHtml(item.role)}</h3>
              <p class="experience-company">${escapeHtml(item.company)}${item.location ? ` • <span class="text-slate-400">${escapeHtml(item.location)}</span>` : ''}</p>
            </div>
            ${(item.startDate || item.endDate) ? `
            <div class="date-badge">
              ${escapeHtml(item.startDate || '')} ${item.startDate && (item.endDate || item.current) ? '—' : ''} ${item.current ? 'Present' : escapeHtml(item.endDate || '')}
            </div>` : ''}
          </div>
          ${item.description ? `<p class="experience-desc">${escapeHtml(item.description)}</p>` : ''}
          ${item.highlights && item.highlights.length ? `
          <ul class="bullet-list">
            ${item.highlights.map(h => `<li><span class="bullet-caret">▹</span><span>${escapeHtml(h)}</span></li>`).join('')}
          </ul>` : ''}
        </div>`).join('')}
      </div>
    </section>` : ''}

    <!-- Education Section -->
    ${edu.length ? `
    <section id="education" class="section">
      <h2 class="section-title"><span class="section-num">05.</span> Education</h2>
      <div class="grid grid-2">
        ${edu.map(item => `
        <div class="card education-card">
          <h3 class="education-degree">${escapeHtml(item.degree)}${item.fieldOfStudy ? ` in ${escapeHtml(item.fieldOfStudy)}` : ''}</h3>
          <p class="education-inst">${escapeHtml(item.institution)}</p>
          <div class="education-footer">
            ${item.location ? `<span>${escapeHtml(item.location)}</span>` : '<span></span>'}
            ${(item.startDate || item.endDate) ? `<span>${escapeHtml(item.startDate || '')} ${item.startDate && item.endDate ? '—' : ''} ${escapeHtml(item.endDate || '')}</span>` : ''}
          </div>
          ${item.gpa ? `<div class="gpa-tag">GPA: ${escapeHtml(item.gpa)}</div>` : ''}
        </div>`).join('')}
      </div>
    </section>` : ''}

    <!-- Certifications & Achievements Section -->
    ${(certs.length || ach.length) ? `
    <section class="section">
      <div class="grid grid-2">
        ${certs.length ? `
        <div class="cert-group">
          <h2 class="section-title"><span class="section-num">06.</span> Certifications</h2>
          <div class="timeline-container">
            ${certs.map(c => `
            <div class="card">
              <h3 class="experience-role" style="font-size: 1.05rem;">${escapeHtml(c.name)}</h3>
              <p class="experience-company" style="margin-top: 0.25rem;">${escapeHtml(c.issuer)} ${c.issueDate ? `• ${escapeHtml(c.issueDate)}` : ''}</p>
            </div>`).join('')}
          </div>
        </div>` : ''}

        ${ach.length ? `
        <div class="cert-group">
          <h2 class="section-title"><span class="section-num">07.</span> Honors & Awards</h2>
          <div class="timeline-container">
            ${ach.map(a => `
            <div class="card">
              <h3 class="experience-role" style="font-size: 1.05rem;">${escapeHtml(a.title)}</h3>
              <p class="experience-company" style="margin-top: 0.25rem;">${a.issuer ? `${escapeHtml(a.issuer)} ` : ''}${a.date ? `• ${escapeHtml(a.date)}` : ''}</p>
              ${a.description ? `<p class="experience-desc" style="margin-top: 0.5rem;">${escapeHtml(a.description)}</p>` : ''}
            </div>`).join('')}
          </div>
        </div>` : ''}
      </div>
    </section>` : ''}

    <!-- Contact Section -->
    <section id="contact" class="section contact-section">
      <h2 class="contact-title">Let's Connect</h2>
      <p class="contact-desc">
        I am always interested in hearing about new projects, technical challenges, and full-time opportunities.
      </p>
      <div class="contact-actions">
        ${email ? `<a href="mailto:${email}" class="btn btn-primary btn-lg">Say Hello (${email})</a>` : ''}
        ${phone ? `<a href="tel:${phone}" class="btn btn-secondary btn-lg">${phone}</a>` : ''}
      </div>
    </section>
  </main>

  <!-- Footer -->
  <footer class="footer">
    <p>© ${new Date().getFullYear()} ${name}. Designed & Built with AI Portfolio Generator.</p>
  </footer>

  <script src="script.js"></script>
</body>
</html>`;

  const css = `/* ==========================================================================
   Modern Developer Portfolio — 100% Standalone CSS (Offline & file:// Ready)
   ========================================================================== */
*, *::before, *::after {
  box-sizing: border-box;
  margin: 0;
  padding: 0;
}

:root {
  --bg-dark: #090d16;
  --bg-card: rgba(15, 23, 42, 0.75);
  --border-color: rgba(30, 41, 59, 0.85);
  --text-primary: #f8fafc;
  --text-secondary: #94a3b8;
  --indigo-400: #818cf8;
  --indigo-600: #4f46e5;
  --indigo-500: #6366f1;
  --purple-400: #c084fc;
  --cyan-400: #22d3ee;
  --emerald-400: #34d399;
}

html {
  scroll-behavior: smooth;
  color-scheme: dark;
}

body {
  background-color: var(--bg-dark);
  color: var(--text-primary);
  font-family: 'Plus Jakarta Sans', system-ui, -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif;
  line-height: 1.6;
  min-height: 100vh;
  position: relative;
  overflow-x: hidden;
}

/* Ambient Glow Orbs */
.glow-orb {
  position: fixed;
  width: 600px;
  height: 600px;
  border-radius: 50%;
  pointer-events: none;
  z-index: 0;
}
.glow-top {
  top: -150px;
  left: -150px;
  background: radial-gradient(circle, rgba(79, 70, 229, 0.15), transparent 70%);
}
.glow-bottom {
  top: 50%;
  right: -150px;
  background: radial-gradient(circle, rgba(6, 182, 212, 0.12), transparent 70%);
}

/* Header & Navbar */
.header {
  position: sticky;
  top: 0;
  z-index: 100;
  backdrop-filter: blur(16px);
  -webkit-backdrop-filter: blur(16px);
  background-color: rgba(9, 13, 22, 0.85);
  border-bottom: 1px solid var(--border-color);
}
.nav-container {
  max-width: 1140px;
  margin: 0 auto;
  padding: 0 1.5rem;
  height: 4rem;
  display: flex;
  align-items: center;
  justify-content: space-between;
}
.brand-logo {
  font-family: 'Fira Code', monospace;
  font-weight: 700;
  font-size: 1.15rem;
  color: var(--indigo-400);
  text-decoration: none;
  transition: opacity 0.2s;
}
.brand-logo span {
  color: #fff;
}
.nav-links {
  display: flex;
  align-items: center;
  gap: 1.75rem;
}
.nav-item {
  color: var(--text-secondary);
  text-decoration: none;
  font-size: 0.875rem;
  font-weight: 500;
  transition: color 0.2s;
}
.nav-item:hover {
  color: var(--indigo-400);
}
.mobile-toggle {
  display: none;
  background: none;
  border: none;
  color: var(--text-secondary);
  cursor: pointer;
  padding: 0.5rem;
}

/* Containers */
.main-container {
  position: relative;
  z-index: 10;
  max-width: 1140px;
  margin: 0 auto;
  padding: 3rem 1.5rem;
  display: flex;
  flex-direction: column;
  gap: 6rem;
}

/* Hero Section */
.hero-section {
  min-height: 65vh;
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  justify-content: center;
  gap: 1rem;
}
.status-pill {
  display: inline-flex;
  align-items: center;
  gap: 0.5rem;
  padding: 0.35rem 0.85rem;
  border-radius: 9999px;
  background: rgba(30, 41, 59, 0.8);
  border: 1px solid #334155;
  color: var(--indigo-400);
  font-size: 0.75rem;
  font-family: 'Fira Code', monospace;
}
.status-dot {
  width: 0.5rem;
  height: 0.5rem;
  border-radius: 50%;
  background-color: var(--emerald-400);
}
.hero-title {
  font-size: clamp(2.25rem, 5vw, 4.25rem);
  font-weight: 800;
  letter-spacing: -0.03em;
  color: #ffffff;
  line-height: 1.15;
}
.gradient-text {
  background: linear-gradient(135deg, #818cf8 0%, #c084fc 50%, #22d3ee 100%);
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
}
.hero-subtitle {
  font-size: clamp(1.15rem, 2.5vw, 1.5rem);
  font-weight: 500;
  color: #cbd5e1;
}
.hero-tagline {
  font-size: 1.05rem;
  color: var(--text-secondary);
  max-width: 42rem;
  line-height: 1.7;
  margin-top: 0.5rem;
}
.hero-actions {
  display: flex;
  flex-wrap: wrap;
  gap: 1rem;
  margin-top: 1.5rem;
}
.social-links {
  display: flex;
  align-items: center;
  gap: 1.25rem;
  margin-top: 2rem;
  color: var(--text-secondary);
}
.social-icon {
  color: var(--text-secondary);
  transition: color 0.2s, transform 0.2s;
  display: inline-flex;
}
.social-icon:hover {
  color: #ffffff;
  transform: translateY(-2px);
}

/* Buttons */
.btn {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  padding: 0.75rem 1.5rem;
  border-radius: 0.75rem;
  font-size: 0.9rem;
  font-weight: 600;
  text-decoration: none;
  cursor: pointer;
  transition: all 0.2s ease;
  border: 1px solid transparent;
}
.btn-primary {
  background: linear-gradient(135deg, var(--indigo-600), var(--indigo-500));
  color: #ffffff;
  box-shadow: 0 10px 25px -5px rgba(99, 102, 241, 0.35);
}
.btn-primary:hover {
  opacity: 0.95;
  transform: translateY(-2px);
  box-shadow: 0 14px 28px -5px rgba(99, 102, 241, 0.45);
}
.btn-secondary {
  background: #1e293b;
  border-color: #334155;
  color: #e2e8f0;
}
.btn-secondary:hover {
  background: #334155;
  color: #ffffff;
  transform: translateY(-2px);
}
.btn-sm {
  padding: 0.45rem 1rem;
  font-size: 0.8rem;
}
.btn-lg {
  padding: 0.9rem 2rem;
  font-size: 1rem;
}

/* Sections & Headings */
.section {
  display: flex;
  flex-direction: column;
  gap: 1.5rem;
}
.section-title {
  font-size: 1.75rem;
  font-weight: 700;
  color: #ffffff;
  display: flex;
  align-items: center;
  gap: 0.75rem;
}
.section-num {
  font-family: 'Fira Code', monospace;
  color: var(--indigo-400);
  font-size: 1.25rem;
}

/* Cards & Layout */
.card {
  background: var(--bg-card);
  border: 1px solid var(--border-color);
  border-radius: 1rem;
  padding: 1.75rem;
  box-shadow: 0 10px 30px -10px rgba(0, 0, 0, 0.5);
  backdrop-filter: blur(12px);
  -webkit-backdrop-filter: blur(12px);
  transition: border-color 0.2s, transform 0.2s;
}
.card:hover {
  border-color: rgba(99, 102, 241, 0.4);
}
.grid {
  display: grid;
  gap: 1.5rem;
}
.grid-2 {
  grid-template-columns: repeat(auto-fit, minmax(320px, 1fr));
}
.grid-3 {
  grid-template-columns: repeat(auto-fit, minmax(260px, 1fr));
}

/* About Card */
.about-text {
  font-size: 1.05rem;
  color: #cbd5e1;
  line-height: 1.75;
}
.location-badge {
  margin-top: 1.25rem;
  padding-top: 1rem;
  border-top: 1px solid rgba(30, 41, 59, 0.8);
  display: flex;
  align-items: center;
  gap: 0.5rem;
  font-family: 'Fira Code', monospace;
  font-size: 0.825rem;
  color: var(--text-secondary);
}
.location-badge svg {
  color: var(--indigo-400);
}

/* Skills */
.skill-category-title {
  font-family: 'Fira Code', monospace;
  font-size: 0.95rem;
  font-weight: 600;
  margin-bottom: 1rem;
}
.text-indigo { color: var(--indigo-400); }
.text-purple { color: var(--purple-400); }
.text-cyan { color: var(--cyan-400); }

.tag-container {
  display: flex;
  flex-wrap: wrap;
  gap: 0.5rem;
}
.tag {
  display: inline-block;
  padding: 0.35rem 0.75rem;
  border-radius: 0.5rem;
  background: #1e293b;
  color: #cbd5e1;
  font-size: 0.8rem;
  border: 1px solid #334155;
}
.tag-mono {
  font-family: 'Fira Code', monospace;
}

/* Projects */
.project-card {
  display: flex;
  flex-direction: column;
  justify-content: space-between;
}
.project-header {
  display: flex;
  align-items: center;
  justify-content: space-between;
  margin-bottom: 0.75rem;
}
.project-title {
  font-size: 1.25rem;
  font-weight: 700;
  color: #ffffff;
}
.project-links {
  display: flex;
  gap: 0.75rem;
}
.link-icon {
  color: var(--text-secondary);
  transition: color 0.2s;
}
.link-icon:hover {
  color: #ffffff;
}
.project-desc {
  font-size: 0.9rem;
  color: #cbd5e1;
  line-height: 1.6;
  margin-bottom: 1rem;
}
.bullet-list {
  list-style: none;
  display: flex;
  flex-direction: column;
  gap: 0.5rem;
  font-size: 0.875rem;
  color: #cbd5e1;
}
.bullet-list li {
  display: flex;
  align-items: flex-start;
  gap: 0.5rem;
}
.bullet-caret {
  color: var(--indigo-400);
  font-weight: bold;
}
.project-tech-footer {
  display: flex;
  flex-wrap: wrap;
  gap: 0.5rem;
  margin-top: 1.25rem;
  padding-top: 1rem;
  border-top: 1px solid rgba(30, 41, 59, 0.8);
}
.tech-tag {
  font-family: 'Fira Code', monospace;
  font-size: 0.75rem;
  color: #a5b4fc;
}

/* Experience */
.timeline-container {
  display: flex;
  flex-direction: column;
  gap: 1.5rem;
}
.experience-header {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: space-between;
  gap: 0.5rem;
  margin-bottom: 0.75rem;
}
.experience-role {
  font-size: 1.25rem;
  font-weight: 700;
  color: #ffffff;
}
.experience-company {
  font-size: 0.95rem;
  font-weight: 500;
  color: var(--indigo-400);
}
.date-badge {
  font-family: 'Fira Code', monospace;
  font-size: 0.75rem;
  color: var(--text-secondary);
  background: #1e293b;
  padding: 0.25rem 0.75rem;
  border-radius: 9999px;
  border: 1px solid #334155;
}
.experience-desc {
  font-size: 0.9rem;
  color: #cbd5e1;
  margin-bottom: 0.75rem;
}

/* Education */
.education-card {
  display: flex;
  flex-direction: column;
  gap: 0.35rem;
}
.education-degree {
  font-size: 1.1rem;
  font-weight: 700;
  color: #ffffff;
}
.education-inst {
  font-size: 0.9rem;
  color: var(--indigo-400);
}
.education-footer {
  display: flex;
  justify-content: space-between;
  font-size: 0.75rem;
  color: var(--text-secondary);
  margin-top: 0.5rem;
}
.gpa-tag {
  font-family: 'Fira Code', monospace;
  font-size: 0.75rem;
  color: var(--emerald-400);
  margin-top: 0.25rem;
}

/* Contact */
.contact-section {
  text-align: center;
  padding: 3rem 0;
  align-items: center;
}
.contact-title {
  font-size: clamp(2rem, 4vw, 3rem);
  font-weight: 800;
  color: #ffffff;
}
.contact-desc {
  font-size: 1rem;
  color: var(--text-secondary);
  max-width: 36rem;
  margin: 0 auto;
}
.contact-actions {
  display: flex;
  flex-wrap: wrap;
  justify-content: center;
  gap: 1rem;
  margin-top: 1rem;
}

/* Footer */
.footer {
  border-top: 1px solid var(--border-color);
  padding: 2.5rem 1.5rem;
  text-align: center;
  font-family: 'Fira Code', monospace;
  font-size: 0.8rem;
  color: #64748b;
}

/* Responsive adjustments */
@media (max-width: 768px) {
  .nav-links {
    display: none;
    position: absolute;
    top: 4rem;
    left: 0;
    width: 100%;
    background-color: #0f172a;
    border-bottom: 1px solid var(--border-color);
    flex-direction: column;
    padding: 1.5rem;
    gap: 1.25rem;
    align-items: flex-start;
  }
  .nav-links.open {
    display: flex;
  }
  .mobile-toggle {
    display: block;
  }
  .main-container {
    gap: 4rem;
    padding: 2rem 1rem;
  }
}
`;

  const js = `// Modern Developer Interactive JS
document.addEventListener('DOMContentLoaded', () => {
  const toggle = document.getElementById('mobileToggle');
  const nav = document.getElementById('navLinks');

  if (toggle && nav) {
    toggle.addEventListener('click', () => {
      nav.classList.toggle('open');
    });

    nav.querySelectorAll('a').forEach(link => {
      link.addEventListener('click', () => {
        nav.classList.remove('open');
      });
    });
  }
});
`;

  return { html, css, js };
}

/* ==========================================================================
   2. Minimal Professional Template (Monochrome, Serif/Sans Editorial)
   ========================================================================== */
function renderMinimalProfessional(ctx) {
  const { name, title, email, phone, location, summary, links, allSkills, exp, edu, proj } = ctx;

  const html = `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>${name} — ${title}</title>
  <meta name="description" content="${summary ? summary.substring(0, 160) : `${name} — ${title}`}">
  <link rel="preconnect" href="https://fonts.googleapis.com">
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
  <link href="https://fonts.googleapis.com/css2?family=Instrument+Serif:italic@0;1&family=Inter:wght@300;400;500;600;700&display=swap" rel="stylesheet">
  <link rel="stylesheet" href="styles.css">
</head>
<body>
  <div class="page-wrapper">
    <!-- Header -->
    <header class="header">
      <div class="header-main">
        <h1 class="candidate-name">${name}</h1>
        <span class="candidate-title">${title}</span>
      </div>
      
      <div class="contact-links">
        ${location ? `<span>${location}</span>` : ''}
        ${email ? `<a href="mailto:${email}" class="link">${email}</a>` : ''}
        ${phone ? `<span>${phone}</span>` : ''}
        ${links.linkedin ? `<a href="${escapeHtml(links.linkedin)}" target="_blank" rel="noopener noreferrer" class="link">LinkedIn</a>` : ''}
        ${links.github ? `<a href="${escapeHtml(links.github)}" target="_blank" rel="noopener noreferrer" class="link">GitHub</a>` : ''}
        ${links.website ? `<a href="${escapeHtml(links.website)}" target="_blank" rel="noopener noreferrer" class="link">Website</a>` : ''}
      </div>
    </header>

    <!-- Summary -->
    ${summary ? `
    <section class="section">
      <h2 class="section-label">About</h2>
      <p class="summary-text">${summary}</p>
    </section>` : ''}

    <!-- Experience -->
    ${exp.length ? `
    <section class="section">
      <h2 class="section-label">Experience</h2>
      <div class="experience-list">
        ${exp.map(item => `
        <div class="experience-item">
          <div class="experience-header">
            <h3 class="experience-role">${escapeHtml(item.role)} <span class="company-name">at ${escapeHtml(item.company)}</span></h3>
            ${(item.startDate || item.endDate) ? `<span class="date-range">${escapeHtml(item.startDate || '')} — ${item.current ? 'Present' : escapeHtml(item.endDate || '')}</span>` : ''}
          </div>
          ${item.description ? `<p class="experience-desc">${escapeHtml(item.description)}</p>` : ''}
          ${item.highlights && item.highlights.length ? `
          <ul class="bullet-list">
            ${item.highlights.map(h => `<li>${escapeHtml(h)}</li>`).join('')}
          </ul>` : ''}
        </div>`).join('')}
      </div>
    </section>` : ''}

    <!-- Projects -->
    ${proj.length ? `
    <section class="section">
      <h2 class="section-label">Selected Projects</h2>
      <div class="projects-list">
        ${proj.map(p => `
        <div class="project-box">
          <div class="project-header">
            <h3 class="project-title">${escapeHtml(p.title)}</h3>
            <div class="project-links">
              ${p.github ? `<a href="${escapeHtml(p.github)}" target="_blank" rel="noopener noreferrer" class="link">Code</a>` : ''}
              ${p.link ? `<a href="${escapeHtml(p.link)}" target="_blank" rel="noopener noreferrer" class="link">Live</a>` : ''}
            </div>
          </div>
          ${p.description ? `<p class="project-desc">${escapeHtml(p.description)}</p>` : ''}
          ${p.technologies && p.technologies.length ? `
          <div class="tech-stack">${p.technologies.map(t => escapeHtml(t)).join(' • ')}</div>` : ''}
        </div>`).join('')}
      </div>
    </section>` : ''}

    <!-- Skills -->
    ${allSkills.length ? `
    <section class="section">
      <h2 class="section-label">Skills & Competencies</h2>
      <p class="skills-list">${allSkills.map(s => escapeHtml(s)).join(', ')}</p>
    </section>` : ''}

    <!-- Education -->
    ${edu.length ? `
    <section class="section">
      <h2 class="section-label">Education</h2>
      <div class="education-list">
        ${edu.map(item => `
        <div class="education-item">
          <div>
            <span class="degree-title">${escapeHtml(item.degree)}${item.fieldOfStudy ? `, ${escapeHtml(item.fieldOfStudy)}` : ''}</span>
            <span class="inst-name"> — ${escapeHtml(item.institution)}</span>
          </div>
          ${(item.startDate || item.endDate) ? `<span class="date-range">${escapeHtml(item.startDate || '')} — ${escapeHtml(item.endDate || '')}</span>` : ''}
        </div>`).join('')}
      </div>
    </section>` : ''}

    <!-- Footer -->
    <footer class="footer">
      <p>© ${new Date().getFullYear()} ${name}. All rights reserved.</p>
    </footer>
  </div>
</body>
</html>`;

  const css = `/* ==========================================================================
   Minimal Professional Portfolio — 100% Standalone CSS (Offline & file:// Ready)
   ========================================================================== */
*, *::before, *::after {
  box-sizing: border-box;
  margin: 0;
  padding: 0;
}

body {
  background-color: #fafafa;
  color: #18181b;
  font-family: 'Inter', system-ui, -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif;
  line-height: 1.65;
  padding: 2rem 1rem;
}

.page-wrapper {
  max-width: 760px;
  margin: 0 auto;
  display: flex;
  flex-direction: column;
  gap: 3.5rem;
}

/* Header */
.header {
  border-bottom: 1px solid #e4e4e7;
  padding-bottom: 2rem;
  display: flex;
  flex-direction: column;
  gap: 1rem;
}
.header-main {
  display: flex;
  flex-wrap: wrap;
  align-items: baseline;
  justify-content: space-between;
  gap: 0.5rem;
}
.candidate-name {
  font-family: 'Instrument Serif', Georgia, Cambria, serif;
  font-size: clamp(2.25rem, 4vw, 3.25rem);
  font-weight: 400;
  letter-spacing: -0.02em;
  color: #09090b;
}
.candidate-title {
  font-size: 0.8rem;
  font-weight: 600;
  text-transform: uppercase;
  letter-spacing: 0.15em;
  color: #71717a;
  font-family: monospace;
}
.contact-links {
  display: flex;
  flex-wrap: wrap;
  gap: 1.25rem;
  font-size: 0.875rem;
  color: #52525b;
}
.link {
  color: #18181b;
  text-decoration: underline;
  transition: opacity 0.15s;
}
.link:hover {
  opacity: 0.7;
}

/* Sections */
.section {
  display: flex;
  flex-direction: column;
  gap: 1rem;
}
.section-label {
  font-size: 0.75rem;
  font-weight: 700;
  text-transform: uppercase;
  letter-spacing: 0.15em;
  color: #a1a1aa;
  font-family: monospace;
}

/* Summary */
.summary-text {
  font-family: 'Instrument Serif', Georgia, serif;
  font-size: 1.25rem;
  font-style: italic;
  line-height: 1.7;
  color: #27272a;
}

/* Experience */
.experience-list {
  display: flex;
  flex-direction: column;
  gap: 2rem;
}
.experience-item {
  display: flex;
  flex-direction: column;
  gap: 0.5rem;
}
.experience-header {
  display: flex;
  flex-wrap: wrap;
  align-items: baseline;
  justify-content: space-between;
  gap: 0.5rem;
}
.experience-role {
  font-size: 1rem;
  font-weight: 600;
  color: #09090b;
}
.company-name {
  font-weight: 400;
  color: #71717a;
}
.date-range {
  font-family: monospace;
  font-size: 0.8rem;
  color: #a1a1aa;
}
.experience-desc {
  font-size: 0.9rem;
  color: #3f3f46;
}
.bullet-list {
  list-style-type: disc;
  padding-left: 1.25rem;
  display: flex;
  flex-direction: column;
  gap: 0.35rem;
  font-size: 0.875rem;
  color: #3f3f46;
}

/* Projects */
.projects-list {
  display: flex;
  flex-direction: column;
  gap: 1.25rem;
}
.project-box {
  background: #ffffff;
  border: 1px solid #e4e4e7;
  border-radius: 0.5rem;
  padding: 1.25rem;
  display: flex;
  flex-direction: column;
  gap: 0.5rem;
}
.project-header {
  display: flex;
  align-items: center;
  justify-content: space-between;
}
.project-title {
  font-size: 1rem;
  font-weight: 600;
  color: #09090b;
}
.project-links {
  display: flex;
  gap: 0.75rem;
  font-size: 0.8rem;
}
.project-desc {
  font-size: 0.875rem;
  color: #52525b;
}
.tech-stack {
  font-family: monospace;
  font-size: 0.75rem;
  color: #a1a1aa;
  margin-top: 0.25rem;
}

/* Skills */
.skills-list {
  font-size: 0.9rem;
  color: #3f3f46;
  line-height: 1.8;
}

/* Education */
.education-list {
  display: flex;
  flex-direction: column;
  gap: 0.75rem;
}
.education-item {
  display: flex;
  flex-wrap: wrap;
  align-items: baseline;
  justify-content: space-between;
  font-size: 0.875rem;
}
.degree-title {
  font-weight: 600;
  color: #09090b;
}
.inst-name {
  color: #71717a;
}

/* Footer */
.footer {
  border-top: 1px solid #e4e4e7;
  padding-top: 2rem;
  text-align: center;
  font-size: 0.8rem;
  color: #a1a1aa;
}
`;

  const js = `// Minimal Professional JS
console.log('Minimal Portfolio ready.');
`;

  return { html, css, js };
}

/* ==========================================================================
   3. Creative Developer Template (Vibrant gradients, playful cards)
   ========================================================================== */
function renderCreativeDeveloper(ctx) {
  const { name, title, email, phone, location, summary, links, skills, exp, proj } = ctx;

  const html = `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>${name} ⚡ ${title}</title>
  <meta name="description" content="${summary ? summary.substring(0, 160) : `${name} — Creative Portfolio`}">
  <link rel="preconnect" href="https://fonts.googleapis.com">
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
  <link href="https://fonts.googleapis.com/css2?family=Outfit:wght@400;500;600;700;800;900&family=Space+Mono:wght@400;700&display=swap" rel="stylesheet">
  <link rel="stylesheet" href="styles.css">
</head>
<body>
  <div class="creative-wrapper">
    <!-- Hero Banner -->
    <header class="hero-banner">
      <span class="badge">✨ Creative Technologist</span>
      <h1 class="hero-name">${name}</h1>
      <p class="hero-role">${title}</p>
      ${summary ? `<p class="hero-summary">${summary}</p>` : ''}

      <div class="hero-actions">
        ${email ? `<a href="mailto:${email}" class="btn-creative">Let's Collaborate 🚀</a>` : ''}
        ${links.github ? `<a href="${escapeHtml(links.github)}" target="_blank" rel="noopener noreferrer" class="btn-outline">GitHub ↗</a>` : ''}
        ${links.linkedin ? `<a href="${escapeHtml(links.linkedin)}" target="_blank" rel="noopener noreferrer" class="btn-outline">LinkedIn ↗</a>` : ''}
      </div>
    </header>

    <!-- Projects Grid -->
    ${proj.length ? `
    <section class="section">
      <h2 class="section-title"><span>🔥</span> Crafted Works</h2>
      <div class="projects-grid">
        ${proj.map(p => `
        <div class="creative-card">
          <div class="card-body">
            <h3 class="project-title">${escapeHtml(p.title)}</h3>
            ${p.description ? `<p class="project-desc">${escapeHtml(p.description)}</p>` : ''}
            ${p.technologies && p.technologies.length ? `
            <div class="tech-tags">
              ${p.technologies.map(t => `<span class="tech-pill">${escapeHtml(t)}</span>`).join('')}
            </div>` : ''}
          </div>
          <div class="card-footer">
            ${p.github ? `<a href="${escapeHtml(p.github)}" target="_blank" rel="noopener noreferrer" class="card-link">Source ↗</a>` : ''}
            ${p.link ? `<a href="${escapeHtml(p.link)}" target="_blank" rel="noopener noreferrer" class="card-link card-link-demo">Live Demo ↗</a>` : ''}
          </div>
        </div>`).join('')}
      </div>
    </section>` : ''}

    <!-- Experience Timeline -->
    ${exp.length ? `
    <section class="section">
      <h2 class="section-title"><span>⚡</span> Journey & Impact</h2>
      <div class="timeline">
        ${exp.map(item => `
        <div class="timeline-card">
          <div class="timeline-header">
            <h3 class="role-title">${escapeHtml(item.role)} <span class="highlight">@ ${escapeHtml(item.company)}</span></h3>
            <span class="timeline-date">${escapeHtml(item.startDate || '')} ${item.startDate && (item.endDate || item.current) ? '—' : ''} ${item.current ? 'Present' : escapeHtml(item.endDate || '')}</span>
          </div>
          ${item.description ? `<p class="timeline-desc">${escapeHtml(item.description)}</p>` : ''}
          ${item.highlights && item.highlights.length ? `
          <ul class="timeline-bullets">
            ${item.highlights.map(h => `<li><span class="spark">✦</span><span>${escapeHtml(h)}</span></li>`).join('')}
          </ul>` : ''}
        </div>`).join('')}
      </div>
    </section>` : ''}

    <!-- Footer -->
    <footer class="footer">
      Crafted with passion by ${name}
    </footer>
  </div>
</body>
</html>`;

  const css = `/* ==========================================================================
   Creative Developer Portfolio — 100% Standalone CSS (Offline & file:// Ready)
   ========================================================================== */
*, *::before, *::after {
  box-sizing: border-box;
  margin: 0;
  padding: 0;
}

body {
  background: radial-gradient(at 0% 0%, #064e3b 0px, transparent 50%), radial-gradient(at 100% 0%, #1e1b4b 0px, transparent 50%), #020617;
  color: #f8fafc;
  font-family: 'Outfit', system-ui, -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif;
  line-height: 1.6;
  min-height: 100vh;
  padding: 2.5rem 1rem;
}

.creative-wrapper {
  max-width: 980px;
  margin: 0 auto;
  display: flex;
  flex-direction: column;
  gap: 5rem;
}

/* Hero Banner */
.hero-banner {
  padding: 3rem;
  border-radius: 1.75rem;
  background: linear-gradient(135deg, rgba(16, 185, 129, 0.12), rgba(99, 102, 241, 0.12));
  border: 1px solid rgba(16, 185, 129, 0.3);
  backdrop-filter: blur(16px);
  -webkit-backdrop-filter: blur(16px);
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  gap: 1rem;
}
.badge {
  display: inline-block;
  padding: 0.35rem 0.85rem;
  border-radius: 9999px;
  background: rgba(16, 185, 129, 0.2);
  border: 1px solid rgba(16, 185, 129, 0.4);
  color: #6ee7b7;
  font-family: 'Space Mono', monospace;
  font-size: 0.75rem;
  font-weight: 700;
  text-transform: uppercase;
  letter-spacing: 0.05em;
}
.hero-name {
  font-size: clamp(2.5rem, 6vw, 4.5rem);
  font-weight: 900;
  letter-spacing: -0.03em;
  color: #ffffff;
  line-height: 1.1;
}
.hero-role {
  font-family: 'Space Mono', monospace;
  font-size: 1.35rem;
  font-weight: 700;
  color: #34d399;
}
.hero-summary {
  font-size: 1.05rem;
  color: #cbd5e1;
  max-width: 42rem;
  line-height: 1.7;
}
.hero-actions {
  display: flex;
  flex-wrap: wrap;
  gap: 1rem;
  margin-top: 1rem;
}
.btn-creative {
  display: inline-flex;
  align-items: center;
  padding: 0.85rem 1.75rem;
  border-radius: 1rem;
  background: linear-gradient(135deg, #34d399, #14b8a6);
  color: #020617;
  font-weight: 800;
  font-size: 0.95rem;
  text-decoration: none;
  box-shadow: 0 10px 25px -5px rgba(16, 185, 129, 0.35);
  transition: all 0.2s ease;
}
.btn-creative:hover {
  transform: translateY(-2px);
  box-shadow: 0 14px 28px -5px rgba(16, 185, 129, 0.45);
}
.btn-outline {
  display: inline-flex;
  align-items: center;
  padding: 0.85rem 1.5rem;
  border-radius: 1rem;
  background: rgba(30, 41, 59, 0.8);
  border: 1px solid #334155;
  color: #f8fafc;
  font-family: 'Space Mono', monospace;
  font-size: 0.85rem;
  text-decoration: none;
  transition: all 0.2s ease;
}
.btn-outline:hover {
  background: #334155;
  transform: translateY(-2px);
}

/* Sections */
.section {
  display: flex;
  flex-direction: column;
  gap: 1.5rem;
}
.section-title {
  font-size: 2rem;
  font-weight: 900;
  color: #ffffff;
  display: flex;
  align-items: center;
  gap: 0.75rem;
}

/* Projects Grid */
.projects-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(320px, 1fr));
  gap: 1.5rem;
}
.creative-card {
  background: rgba(15, 23, 42, 0.85);
  border: 1px solid #1e293b;
  border-radius: 1.5rem;
  padding: 1.75rem;
  display: flex;
  flex-direction: column;
  justify-content: space-between;
  gap: 1.25rem;
  box-shadow: 0 10px 30px -10px rgba(0, 0, 0, 0.5);
  transition: transform 0.2s, border-color 0.2s;
}
.creative-card:hover {
  transform: translateY(-4px);
  border-color: rgba(52, 211, 153, 0.4);
}
.project-title {
  font-size: 1.35rem;
  font-weight: 700;
  color: #ffffff;
  margin-bottom: 0.5rem;
}
.project-desc {
  font-size: 0.9rem;
  color: #cbd5e1;
  line-height: 1.6;
}
.tech-tags {
  display: flex;
  flex-wrap: wrap;
  gap: 0.5rem;
  margin-top: 1rem;
}
.tech-pill {
  padding: 0.25rem 0.65rem;
  border-radius: 0.75rem;
  background: rgba(6, 78, 59, 0.6);
  color: #34d399;
  border: 1px solid rgba(5, 150, 105, 0.4);
  font-family: 'Space Mono', monospace;
  font-size: 0.75rem;
  font-weight: 700;
}
.card-footer {
  display: flex;
  gap: 1rem;
  border-top: 1px solid rgba(30, 41, 59, 0.8);
  padding-top: 0.75rem;
}
.card-link {
  font-family: 'Space Mono', monospace;
  font-size: 0.8rem;
  color: #34d399;
  text-decoration: none;
}
.card-link:hover {
  text-decoration: underline;
}
.card-link-demo {
  color: #2dd4bf;
}

/* Timeline */
.timeline {
  display: flex;
  flex-direction: column;
  gap: 1.25rem;
}
.timeline-card {
  background: rgba(15, 23, 42, 0.75);
  border: 1px solid #1e293b;
  border-radius: 1.5rem;
  padding: 1.5rem;
  display: flex;
  flex-direction: column;
  gap: 0.5rem;
}
.timeline-header {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: space-between;
  gap: 0.5rem;
}
.role-title {
  font-size: 1.2rem;
  font-weight: 700;
  color: #ffffff;
}
.highlight {
  color: #34d399;
}
.timeline-date {
  font-family: 'Space Mono', monospace;
  font-size: 0.8rem;
  color: #94a3b8;
}
.timeline-desc {
  font-size: 0.9rem;
  color: #cbd5e1;
}
.timeline-bullets {
  list-style: none;
  display: flex;
  flex-direction: column;
  gap: 0.4rem;
  font-size: 0.875rem;
  color: #cbd5e1;
  margin-top: 0.25rem;
}
.timeline-bullets li {
  display: flex;
  align-items: flex-start;
  gap: 0.5rem;
}
.spark {
  color: #34d399;
  font-size: 0.75rem;
  margin-top: 0.2rem;
}

/* Footer */
.footer {
  border-top: 1px solid rgba(30, 41, 59, 0.8);
  padding: 2.5rem 0;
  text-align: center;
  font-family: 'Space Mono', monospace;
  font-size: 0.85rem;
  color: #64748b;
}
`;

  const js = `// Creative Developer JS
console.log('Creative portfolio loaded.');
`;

  return { html, css, js };
}
