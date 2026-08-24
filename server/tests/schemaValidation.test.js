import { describe, it, expect } from 'vitest';
import { validateAndSanitizeResumeData, ResumeDataSchema } from '../schemas/resumeSchema.js';

describe('Resume Data Schema & Validation', () => {
  it('should validate and sanitize empty object with proper defaults', () => {
    const data = validateAndSanitizeResumeData({});
    expect(data.personal).toBeDefined();
    expect(data.personal.fullName).toBe('');
    expect(data.experience).toEqual([]);
    expect(data.education).toEqual([]);
    expect(data.projects).toEqual([]);
    expect(data.skills.languages).toEqual([]);
    expect(data.meta.template).toBe('modern-developer');
  });

  it('should preserve valid personal details and skills', () => {
    const input = {
      personal: {
        fullName: 'Jane Doe',
        title: 'Senior Frontend Engineer',
        email: 'jane@example.com',
        location: 'San Francisco, CA'
      },
      skills: {
        languages: ['JavaScript', 'TypeScript'],
        frameworks: ['React', 'Next.js'],
        tools: ['Git', 'Docker']
      },
      experience: [
        {
          company: 'Acme Corp',
          role: 'Frontend Lead',
          startDate: '2022',
          endDate: 'Present',
          current: true,
          highlights: ['Built design system', 'Improved web vitals by 40%']
        }
      ]
    };

    const validated = validateAndSanitizeResumeData(input);
    expect(validated.personal.fullName).toBe('Jane Doe');
    expect(validated.personal.title).toBe('Senior Frontend Engineer');
    expect(validated.skills.languages).toContain('TypeScript');
    expect(validated.experience.length).toBe(1);
    expect(validated.experience[0].company).toBe('Acme Corp');
    expect(validated.experience[0].current).toBe(true);
    expect(validated.experience[0].id).toBeDefined();
  });

  it('should cleanly handle null and undefined fields without throwing', () => {
    const input = {
      personal: {
        fullName: 'Alex Smith',
        title: null,
        email: null,
        phone: null
      },
      summary: null,
      skills: {
        languages: null,
        frameworks: null
      },
      experience: null,
      education: null
    };

    const validated = validateAndSanitizeResumeData(input);
    expect(validated.personal.fullName).toBe('Alex Smith');
    expect(validated.personal.title).toBeNull();
    expect(validated.experience).toEqual([]);
    expect(validated.education).toEqual([]);
    expect(validated.skills.languages).toEqual([]);
  });
});
