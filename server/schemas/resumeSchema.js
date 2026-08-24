import { z } from 'zod';

// Helper for optional string that handles null/undefined
const optionalString = z.string().nullable().optional().default(null);
const optionalArrayOfStrings = z.preprocess(
  (val) => (val === null || val === undefined ? [] : val),
  z.array(z.string()).default([])
);

export const PersonalInfoSchema = z.preprocess(
  (val) => (val === null || val === undefined ? {} : val),
  z.object({
    fullName: z.string().nullable().optional().default(''),
    title: z.string().nullable().optional().default(''),
    email: optionalString,
    phone: optionalString,
    location: optionalString,
    avatarUrl: optionalString,
    tagline: optionalString,
  }).default({})
);

export const LinksSchema = z.preprocess(
  (val) => (val === null || val === undefined ? {} : val),
  z.object({
    linkedin: optionalString,
    github: optionalString,
    website: optionalString,
    twitter: optionalString,
    other: z.preprocess(
      (val) => (val === null || val === undefined ? [] : val),
      z.array(z.object({
        label: z.string().default('Link'),
        url: z.string().default('')
      })).default([])
    )
  }).default({})
);

export const SkillsSchema = z.preprocess(
  (val) => (val === null || val === undefined ? {} : val),
  z.object({
    languages: optionalArrayOfStrings,
    frameworks: optionalArrayOfStrings,
    tools: optionalArrayOfStrings,
    technical: optionalArrayOfStrings,
    soft: optionalArrayOfStrings
  }).default({})
);

export const ExperienceItemSchema = z.object({
  id: z.string().optional().default(() => Math.random().toString(36).substring(2, 9)),
  company: z.string().default(''),
  role: z.string().default(''),
  location: optionalString,
  startDate: optionalString,
  endDate: optionalString,
  current: z.preprocess((val) => Boolean(val), z.boolean().default(false)),
  description: optionalString,
  highlights: optionalArrayOfStrings,
  technologies: optionalArrayOfStrings
});

export const EducationItemSchema = z.object({
  id: z.string().optional().default(() => Math.random().toString(36).substring(2, 9)),
  institution: z.string().default(''),
  degree: z.string().default(''),
  fieldOfStudy: optionalString,
  location: optionalString,
  startDate: optionalString,
  endDate: optionalString,
  gpa: optionalString,
  honors: optionalArrayOfStrings
});

export const ProjectItemSchema = z.object({
  id: z.string().optional().default(() => Math.random().toString(36).substring(2, 9)),
  title: z.string().default(''),
  description: z.string().default(''),
  technologies: optionalArrayOfStrings,
  link: optionalString,
  github: optionalString,
  highlights: optionalArrayOfStrings,
  role: optionalString,
  featured: z.preprocess((val) => Boolean(val), z.boolean().default(false))
});

export const CertificationItemSchema = z.object({
  id: z.string().optional().default(() => Math.random().toString(36).substring(2, 9)),
  name: z.string().default(''),
  issuer: z.string().default(''),
  issueDate: optionalString,
  expiryDate: optionalString,
  credentialId: optionalString,
  url: optionalString
});

export const AchievementItemSchema = z.object({
  id: z.string().optional().default(() => Math.random().toString(36).substring(2, 9)),
  title: z.string().default(''),
  issuer: optionalString,
  date: optionalString,
  description: optionalString
});

export const PublicationItemSchema = z.object({
  id: z.string().optional().default(() => Math.random().toString(36).substring(2, 9)),
  title: z.string().default(''),
  publisher: optionalString,
  date: optionalString,
  url: optionalString,
  description: optionalString
});

const sanitizeArray = (schema) =>
  z.preprocess((val) => (val === null || val === undefined || !Array.isArray(val) ? [] : val), z.array(schema).default([]));

export const ResumeDataSchema = z.object({
  personal: PersonalInfoSchema.default({}),
  summary: optionalString,
  links: LinksSchema.default({}),
  skills: SkillsSchema.default({}),
  experience: sanitizeArray(ExperienceItemSchema),
  education: sanitizeArray(EducationItemSchema),
  projects: sanitizeArray(ProjectItemSchema),
  certifications: sanitizeArray(CertificationItemSchema),
  achievements: sanitizeArray(AchievementItemSchema),
  publications: sanitizeArray(PublicationItemSchema),
  interests: optionalArrayOfStrings,
  meta: z.preprocess(
    (val) => (val === null || val === undefined ? {} : val),
    z.object({
      template: z.enum(['modern-developer', 'minimal-professional', 'creative-developer']).default('modern-developer'),
      extractedWithAi: z.boolean().default(false),
      lastUpdated: z.string().default(() => new Date().toISOString())
    }).default({})
  )
});

/**
 * Validates and safely normalizes raw resume JSON data.
 * @param {any} rawData 
 * @returns {import('zod').infer<typeof ResumeDataSchema>}
 */
export function validateAndSanitizeResumeData(rawData) {
  if (!rawData || typeof rawData !== 'object') {
    return ResumeDataSchema.parse({});
  }
  return ResumeDataSchema.parse(rawData);
}
