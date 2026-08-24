import { describe, it, expect } from 'vitest';
import { heuristicResumeParser, extractTextFromBuffer } from '../services/parserService.js';

describe('Resume Parser Service', () => {
  it('should extract structured information from plain text resume', () => {
    const rawResume = `
      Sarah Connor
      Full Stack Software Engineer
      sarah.connor@example.com
      (555) 123-4567
      https://linkedin.com/in/sarah-connor
      https://github.com/sarah-connor

      SUMMARY
      Passionate full-stack developer with 4+ years of experience in modern web technologies.

      SKILLS
      JavaScript, TypeScript, Python, React, Node.js, Express, Docker, Git

      EXPERIENCE
      Cyberdyne Systems
      • Developed high throughput microservices in Node.js
      • Reduced system latency by 35%

      EDUCATION
      Stanford University
      Bachelor of Science in Computer Science
    `;

    const parsed = heuristicResumeParser(rawResume);

    expect(parsed.personal.fullName).toBe('Sarah Connor');
    expect(parsed.personal.email).toBe('sarah.connor@example.com');
    expect(parsed.personal.phone).toBe('(555) 123-4567');
    expect(parsed.links.linkedin).toContain('linkedin.com/in/sarah-connor');
    expect(parsed.links.github).toContain('github.com/sarah-connor');
    expect(parsed.skills.languages).toContain('JavaScript');
    expect(parsed.skills.languages).toContain('TypeScript');
    expect(parsed.skills.frameworks).toContain('React');
    expect(parsed.skills.tools).toContain('Docker');
    expect(parsed.experience.length).toBeGreaterThan(0);
    expect(parsed.education.length).toBeGreaterThan(0);
  });

  it('should handle empty or malformed text gracefully', () => {
    const parsed = heuristicResumeParser('');
    expect(parsed.personal).toBeDefined();
    expect(parsed.experience).toEqual([]);
    expect(parsed.projects).toEqual([]);
  });

  it('should extract text from plain text buffer', async () => {
    const buffer = Buffer.from('John Doe\nSoftware Developer\njohn@example.com', 'utf-8');
    const text = await extractTextFromBuffer(buffer, 'text/plain', 'resume.txt');
    expect(text).toContain('John Doe');
  });
});
