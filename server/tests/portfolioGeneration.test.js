import { describe, it, expect } from 'vitest';
import { generatePortfolioBundle } from '../services/templateEngine.js';

describe('Portfolio Template Generation Engine', () => {
  const mockResume = {
    personal: {
      fullName: 'David Miller',
      title: 'Cloud Solutions Architect',
      email: 'david@example.com',
      location: 'Seattle, WA',
      tagline: 'Building robust cloud infrastructure.'
    },
    summary: 'Cloud Architect with 8+ years architecting scalable microservices on AWS.',
    links: {
      github: 'https://github.com/davidmiller',
      linkedin: 'https://linkedin.com/in/davidmiller'
    },
    skills: {
      languages: ['Go', 'Python'],
      frameworks: ['Gin', 'FastAPI'],
      tools: ['Terraform', 'Kubernetes', 'AWS']
    },
    experience: [
      {
        company: 'Cloud Corp',
        role: 'Principal Architect',
        startDate: '2020',
        endDate: 'Present',
        current: true,
        highlights: ['Migrated 50+ services to Kubernetes']
      }
    ],
    projects: [
      {
        title: 'AutoScaler CLI',
        description: 'Open-source CLI to automatically scale EKS nodes.',
        technologies: ['Go', 'Kubernetes', 'AWS'],
        github: 'https://github.com/davidmiller/autoscaler'
      }
    ],
    education: [
      {
        institution: 'University of Washington',
        degree: 'BS in Computer Engineering',
        startDate: '2014',
        endDate: '2018'
      }
    ],
    certifications: [
      {
        name: 'AWS Certified Solutions Architect - Professional',
        issuer: 'Amazon Web Services',
        issueDate: '2023'
      }
    ],
    achievements: [],
    publications: [],
    interests: []
  };

  it('should generate Modern Developer template with complete HTML, CSS, JS, and README', () => {
    const bundle = generatePortfolioBundle(mockResume, 'modern-developer');
    expect(bundle.html).toContain('David Miller');
    expect(bundle.html).toContain('Cloud Solutions Architect');
    expect(bundle.html).toContain('AutoScaler CLI');
    expect(bundle.html).toContain('AWS Certified Solutions Architect');
    expect(bundle.css).toBeDefined();
    expect(bundle.js).toBeDefined();
    expect(bundle.readme).toContain('How to Deploy');
    // Ensure empty sections are NOT rendered
    expect(bundle.html).not.toContain('Honors &amp; Awards');
  });

  it('should generate Minimal Professional template correctly', () => {
    const bundle = generatePortfolioBundle(mockResume, 'minimal-professional');
    expect(bundle.html).toContain('David Miller');
    expect(bundle.html).toContain('Selected Projects');
    expect(bundle.html).toContain('Cloud Corp');
  });

  it('should generate Creative Developer template correctly', () => {
    const bundle = generatePortfolioBundle(mockResume, 'creative-developer');
    expect(bundle.html).toContain('David Miller');
    expect(bundle.html).toContain('Crafted Works');
  });
});
