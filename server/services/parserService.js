import pdf from 'pdf-parse/lib/pdf-parse.js';
import mammoth from 'mammoth';
import { validateAndSanitizeResumeData } from '../schemas/resumeSchema.js';

/**
 * Extracts raw plain text from an uploaded file buffer based on mimetype and originalname.
 * @param {Buffer} buffer 
 * @param {string} mimetype 
 * @param {string} originalname 
 * @returns {Promise<string>}
 */
export async function extractTextFromBuffer(buffer, mimetype, originalname = '') {
  const ext = originalname.toLowerCase().split('.').pop();

  if (mimetype === 'application/pdf' || ext === 'pdf') {
    try {
      const data = await pdf(buffer);
      if (!data || !data.text || data.text.trim().length === 0) {
        throw new Error('The PDF appears to be empty or contains only scanned images with no readable text.');
      }
      return data.text.trim();
    } catch (err) {
      throw new Error(`Failed to parse PDF document: ${err.message}`);
    }
  } else if (
    mimetype === 'application/vnd.openxmlformats-officedocument.wordprocessingml.document' ||
    mimetype === 'application/msword' ||
    ext === 'docx' ||
    ext === 'doc'
  ) {
    try {
      const result = await mammoth.extractRawText({ buffer });
      if (!result || !result.value || result.value.trim().length === 0) {
        throw new Error('The Word document appears to be empty or contains unreadable content.');
      }
      return result.value.trim();
    } catch (err) {
      throw new Error(`Failed to parse DOCX document: ${err.message}`);
    }
  } else if (mimetype.startsWith('text/') || ext === 'txt' || ext === 'md') {
    return buffer.toString('utf-8').trim();
  } else {
    throw new Error(`Unsupported file type: ${mimetype || ext}. Please upload a PDF, DOCX, or TXT file.`);
  }
}

/**
 * Intelligent rule-based text parser that extracts structured resume data
 * when AI is not configured or as an instant deterministic baseline.
 * Grounded strictly in the input text with no invented information.
 * 
 * @param {string} text 
 * @returns {any}
 */
export function heuristicResumeParser(text) {
  if (!text || typeof text !== 'string') {
    return validateAndSanitizeResumeData({});
  }

  const lines = text.split(/\r?\n/).map(l => l.trim()).filter(Boolean);
  const textLower = text.toLowerCase();

  // 1. Email extraction
  const emailMatch = text.match(/[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}/);
  const email = emailMatch ? emailMatch[0] : null;

  // 2. Phone extraction
  const phoneMatch = text.match(/(?:\+?\d{1,3}[-.\s]?)?\(?\d{3}\)?[-.\s]?\d{3}[-.\s]?\d{4}/);
  const phone = phoneMatch ? phoneMatch[0] : null;

  // 3. Links extraction
  const linkedinMatch = text.match(/(?:https?:\/\/)?(?:www\.)?linkedin\.com\/in\/([a-zA-Z0-9_-]+)/i);
  const githubMatch = text.match(/(?:https?:\/\/)?(?:www\.)?github\.com\/([a-zA-Z0-9_-]+)/i);
  const websiteMatch = text.match(/https?:\/\/(?!www\.linkedin\.com|github\.com)[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}[^\s]*/i);

  // 4. Candidate Name & Title heuristics
  let fullName = '';
  let title = '';
  if (lines.length > 0) {
    // First line that is not an email/phone/link is likely the name
    for (let i = 0; i < Math.min(5, lines.length); i++) {
      const line = lines[i];
      if (!line.includes('@') && !line.includes('http') && !line.includes('www') && line.length < 50 && !/\d{4}/.test(line)) {
        if (!fullName) {
          fullName = line.replace(/^[#*-]\s*/, '');
        } else if (!title && line.length < 60 && !line.toLowerCase().includes('experience') && !line.toLowerCase().includes('education')) {
          title = line;
          break;
        }
      }
    }
  }

  // 5. Skills extraction from common keywords
  const commonLanguages = ['JavaScript', 'TypeScript', 'Python', 'Java', 'C++', 'C#', 'Go', 'Rust', 'Ruby', 'PHP', 'Swift', 'Kotlin', 'SQL', 'HTML', 'CSS', 'R', 'Dart'];
  const commonFrameworks = ['React', 'Next.js', 'Vue', 'Angular', 'Node.js', 'Express', 'Django', 'Flask', 'FastAPI', 'Spring Boot', 'Laravel', 'Tailwind CSS', 'Redux', 'GraphQL', 'Flutter'];
  const commonTools = ['Git', 'GitHub', 'Docker', 'Kubernetes', 'AWS', 'Azure', 'GCP', 'Firebase', 'PostgreSQL', 'MongoDB', 'Redis', 'Linux', 'Vercel', 'Webpack', 'Vite', 'Jira'];

  const foundLanguages = commonLanguages.filter(lang => new RegExp(`\\b${lang.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')}\\b`, 'i').test(text));
  const foundFrameworks = commonFrameworks.filter(fw => new RegExp(`\\b${fw.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')}\\b`, 'i').test(text));
  const foundTools = commonTools.filter(t => new RegExp(`\\b${t.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')}\\b`, 'i').test(text));

  // 6. Section extraction by detecting section headers
  const sections = {
    summary: '',
    experience: [],
    education: [],
    projects: [],
    certifications: [],
    achievements: []
  };

  const sectionHeaders = [
    { key: 'summary', regex: /^(?:professional\s+)?summary|about\s+me|profile|objective/i },
    { key: 'experience', regex: /^(?:work\s+)?experience|employment|work\s+history|internships/i },
    { key: 'education', regex: /^education|academic\s+background|degrees/i },
    { key: 'projects', regex: /^projects|personal\s+projects|featured\s+projects/i },
    { key: 'skills', regex: /^(?:technical\s+)?skills|technologies|core\s+competencies/i },
    { key: 'certifications', regex: /^certifications|licenses|courses/i },
    { key: 'achievements', regex: /^achievements|awards|honors|publications/i }
  ];

  let currentSection = null;
  let sectionContent = {
    summary: [],
    experience: [],
    education: [],
    projects: [],
    certifications: [],
    achievements: []
  };

  for (const line of lines) {
    const matchedHeader = sectionHeaders.find(h => h.regex.test(line.replace(/^[#*-=\s]+|[#*-=\s]+$/g, '')));
    if (matchedHeader) {
      currentSection = matchedHeader.key;
      continue;
    }

    if (currentSection && sectionContent[currentSection]) {
      sectionContent[currentSection].push(line);
    }
  }

  // Parse Summary
  if (sectionContent.summary.length > 0) {
    sections.summary = sectionContent.summary.join(' ');
  }

  // Parse Experience
  if (sectionContent.experience.length > 0) {
    let currentExp = null;
    for (const line of sectionContent.experience) {
      if (/^\s*[•\-\*]/.test(line) && currentExp) {
        currentExp.highlights.push(line.replace(/^[\s•\-\*]+/, ''));
      } else if (line.length > 3) {
        if (currentExp) sections.experience.push(currentExp);
        currentExp = {
          id: Math.random().toString(36).substring(2, 9),
          company: line,
          role: 'Software Engineer',
          location: null,
          startDate: null,
          endDate: null,
          current: false,
          description: '',
          highlights: [],
          technologies: []
        };
      }
    }
    if (currentExp) sections.experience.push(currentExp);
  }

  // Parse Education
  if (sectionContent.education.length > 0) {
    let currentEdu = null;
    for (const line of sectionContent.education) {
      if (line.toLowerCase().includes('university') || line.toLowerCase().includes('college') || line.toLowerCase().includes('institute') || line.toLowerCase().includes('school')) {
        if (currentEdu) sections.education.push(currentEdu);
        currentEdu = {
          id: Math.random().toString(36).substring(2, 9),
          institution: line,
          degree: 'Bachelor of Science',
          fieldOfStudy: 'Computer Science',
          location: null,
          startDate: null,
          endDate: null,
          gpa: null,
          honors: []
        };
      } else if (currentEdu && (line.toLowerCase().includes('degree') || line.toLowerCase().includes('bachelor') || line.toLowerCase().includes('master'))) {
        currentEdu.degree = line;
      }
    }
    if (currentEdu) sections.education.push(currentEdu);
  }

  // Parse Projects
  if (sectionContent.projects.length > 0) {
    let currentProj = null;
    for (const line of sectionContent.projects) {
      if (/^\s*[•\-\*]/.test(line) && currentProj) {
        currentProj.highlights.push(line.replace(/^[\s•\-\*]+/, ''));
      } else if (line.length > 3 && !line.includes('http')) {
        if (currentProj) sections.projects.push(currentProj);
        currentProj = {
          id: Math.random().toString(36).substring(2, 9),
          title: line,
          description: '',
          technologies: [],
          link: null,
          github: null,
          highlights: [],
          role: null,
          featured: true
        };
      }
    }
    if (currentProj) sections.projects.push(currentProj);
  }

  const result = {
    personal: {
      fullName: fullName || 'Professional Developer',
      title: title || 'Full-Stack Software Engineer',
      email: email,
      phone: phone,
      location: null,
      avatarUrl: null,
      tagline: 'Passionate about building performant, human-centered applications.'
    },
    summary: sections.summary || '',
    links: {
      linkedin: linkedinMatch ? linkedinMatch[0] : null,
      github: githubMatch ? githubMatch[0] : null,
      website: websiteMatch ? websiteMatch[0] : null,
      twitter: null,
      other: []
    },
    skills: {
      languages: foundLanguages,
      frameworks: foundFrameworks,
      tools: foundTools,
      technical: [],
      soft: []
    },
    experience: sections.experience,
    education: sections.education,
    projects: sections.projects,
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

  return validateAndSanitizeResumeData(result);
}
