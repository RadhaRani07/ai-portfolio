import { GoogleGenerativeAI } from '@google/generative-ai';
import { validateAndSanitizeResumeData } from '../schemas/resumeSchema.js';
import { heuristicResumeParser } from './parserService.js';

/**
 * Creates and returns the Gemini AI client instance.
 * @returns {GoogleGenerativeAI | null}
 */
function getGeminiClient() {
  const apiKey = process.env.GEMINI_API_KEY;
  if (!apiKey || apiKey.trim() === '' || apiKey.includes('your_gemini_api_key_here')) {
    return null;
  }
  return new GoogleGenerativeAI(apiKey.trim());
}

const EXTRACTION_SYSTEM_PROMPT = `
You are a high-precision, strict resume parsing engine.
Your sole job is to extract factual structured information from the provided resume text into JSON.

CRITICAL HALLUCINATION & FACTUAL GROUNDING RULES:
1. STRICTLY EXTRACT ONLY FACTS DIRECTLY PRESENT IN THE RESUME.
2. NEVER INVENT, FABRICATE, OR EXTRAPOLATE companies, job positions, degrees, universities, projects, technologies, certifications, awards, statistics, percentages, years, dates, or URLs.
3. If any field or category is not mentioned in the resume, return null or an empty array [].
4. Do NOT make assumptions. For instance, if no GPA is stated, return null. If no GitHub link is found, return null.
5. Separate skills into languages, frameworks, tools, technical, and soft skills ONLY if they are explicitly mentioned.
6. Format your output strictly as valid JSON matching the schema below.

JSON Schema format to follow:
{
  "personal": {
    "fullName": string | null,
    "title": string | null,
    "email": string | null,
    "phone": string | null,
    "location": string | null,
    "avatarUrl": null,
    "tagline": string | null
  },
  "summary": string | null,
  "links": {
    "linkedin": string | null,
    "github": string | null,
    "website": string | null,
    "twitter": string | null,
    "other": [ { "label": string, "url": string } ]
  },
  "skills": {
    "languages": string[],
    "frameworks": string[],
    "tools": string[],
    "technical": string[],
    "soft": string[]
  },
  "experience": [
    {
      "company": string,
      "role": string,
      "location": string | null,
      "startDate": string | null,
      "endDate": string | null,
      "current": boolean,
      "description": string | null,
      "highlights": string[],
      "technologies": string[]
    }
  ],
  "education": [
    {
      "institution": string,
      "degree": string,
      "fieldOfStudy": string | null,
      "location": string | null,
      "startDate": string | null,
      "endDate": string | null,
      "gpa": string | null,
      "honors": string[]
    }
  ],
  "projects": [
    {
      "title": string,
      "description": string,
      "technologies": string[],
      "link": string | null,
      "github": string | null,
      "highlights": string[],
      "role": string | null,
      "featured": boolean
    }
  ],
  "certifications": [
    {
      "name": string,
      "issuer": string,
      "issueDate": string | null,
      "expiryDate": string | null,
      "credentialId": string | null,
      "url": string | null
    }
  ],
  "achievements": [
    {
      "title": string,
      "issuer": string | null,
      "date": string | null,
      "description": string | null
    }
  ],
  "publications": [
    {
      "title": string,
      "publisher": string | null,
      "date": string | null,
      "url": string | null,
      "description": string | null
    }
  ],
  "interests": string[]
}
`;

/**
 * Helper to robustly extract and parse JSON from AI model responses,
 * safely handling markdown code blocks, backticks, or trailing commentary.
 * @param {string} rawText
 * @returns {any}
 */
function cleanAndParseJson(rawText) {
  if (!rawText || typeof rawText !== 'string') {
    throw new Error('Empty response from model.');
  }

  // 1. First try direct parse
  try {
    return JSON.parse(rawText.trim());
  } catch (e) {
    // Continue to sanitize
  }

  // 2. Remove markdown code blocks if wrapped in ```json ... ``` or ``` ... ```
  let cleaned = rawText.replace(/```(?:json)?\s*([\s\S]*?)\s*```/i, '$1').trim();
  try {
    return JSON.parse(cleaned);
  } catch (e) {
    // Continue to extract outermost object
  }

  // 3. Extract outermost { ... } substring
  const firstBrace = rawText.indexOf('{');
  const lastBrace = rawText.lastIndexOf('}');
  if (firstBrace !== -1 && lastBrace !== -1 && lastBrace > firstBrace) {
    const jsonSubstring = rawText.substring(firstBrace, lastBrace + 1);
    try {
      return JSON.parse(jsonSubstring);
    } catch (e) {
      throw new Error(`Failed to parse extracted JSON block: ${e.message}`);
    }
  }

  throw new Error('Could not find valid JSON in model response.');
}

export async function extractResumeWithAI(resumeText) {
  if (!resumeText || typeof resumeText !== 'string' || resumeText.trim().length === 0) {
    throw new Error('Resume text cannot be empty.');
  }

  const genAI = getGeminiClient();

  // Fallback to heuristic parser if Gemini API key is not configured
  if (!genAI) {
    console.warn('GEMINI_API_KEY is not configured. Utilizing deterministic heuristic resume parser.');
    const parsedData = heuristicResumeParser(resumeText);
    parsedData.meta = {
      template: 'modern-developer',
      extractedWithAi: false,
      lastUpdated: new Date().toISOString()
    };
    return {
      data: parsedData,
      source: 'heuristic',
      message: 'Processed using local parser. Set GEMINI_API_KEY in server/.env for advanced neural extraction.'
    };
  }

  try {
    const model = genAI.getGenerativeModel({
      model: 'gemini-3.6-flash',
      generationConfig: {
        responseMimeType: 'application/json',
        temperature: 0.1, // Low temperature for factual precision
      },
      systemInstruction: EXTRACTION_SYSTEM_PROMPT
    });

    const prompt = `Resume Text to extract strictly:\n\n${resumeText}`;
    const result = await model.generateContent(prompt);
    const response = await result.response;
    const responseText = response.text();

    const jsonParsed = cleanAndParseJson(responseText);

    // Validate and sanitize with Zod schema
    const validatedData = validateAndSanitizeResumeData({
      ...jsonParsed,
      meta: {
        template: 'modern-developer',
        extractedWithAi: true,
        lastUpdated: new Date().toISOString()
      }
    });

    return {
      data: validatedData,
      source: 'gemini'
    };
  } catch (error) {
    console.error('Gemini extraction failed, falling back to heuristic parser:', error.message);
    const fallbackData = heuristicResumeParser(resumeText);
    fallbackData.meta = {
      template: 'modern-developer',
      extractedWithAi: false,
      lastUpdated: new Date().toISOString()
    };
    return {
      data: fallbackData,
      source: 'heuristic',
      message: `AI extraction encountered a temporary issue (${error.message}). Data extracted via local parser.`
    };
  }
}

/**
 * Improves or rewrites resume content (summary, experience bullet point, project description)
 * strictly preserving factual accuracy without inventing new metrics or entities.
 * 
 * @param {object} params
 * @param {string} params.text - The original text to enhance
 * @param {string} params.type - 'summary' | 'bullet' | 'project' | 'headline'
 * @param {string} [params.tone] - 'action-oriented' | 'concise' | 'technical' | 'executive'
 * @param {string} [params.context] - Optional additional context from the resume
 * @returns {Promise<{ improvedText: string, changesMade: string, aiAssisted: boolean }>}
 */
export async function improveTextWithAI({ text, type = 'bullet', tone = 'action-oriented', context = '' }) {
  if (!text || text.trim().length === 0) {
    throw new Error('Text to improve cannot be empty.');
  }

  const genAI = getGeminiClient();

  if (!genAI) {
    // Intelligent local rewrite heuristics if Gemini key is absent
    let improved = text.trim();
    if (!improved.endsWith('.') && type !== 'headline') improved += '.';
    // Replace weak starting verbs with strong action verbs
    improved = improved
      .replace(/^worked on\s+/i, 'Spearheaded development of ')
      .replace(/^helped to\s+/i, 'Collaborated with team to ')
      .replace(/^responsible for\s+/i, 'Led end-to-end implementation of ')
      .replace(/^made\s+/i, 'Architected and built ');

    return {
      improvedText: improved,
      changesMade: 'Enhanced action verbs and professional cadence.',
      aiAssisted: false
    };
  }

  const systemInstruction = `
You are a professional resume writer and career coach.
Your job is to rewrite and polish the provided text to make it more compelling, clear, and professional.

STRICT GROUNDING & ANTI-HALLUCINATION RULES:
1. Ground the rewrite ONLY in the factual claims provided in the original text.
2. DO NOT invent new metrics, numbers, percentages, company names, tools, or achievements that are not in the original text.
3. If the user did not provide a metric (e.g., "50% increase"), DO NOT make one up. Focus instead on clarity, strong action verbs, and active voice.
4. Keep the output concise and impactful.
5. Return JSON with the format:
{
  "improvedText": "Rewritten text here",
  "changesMade": "Brief summary of enhancements made (e.g. strengthened verbs, improved flow)"
}
`;

  try {
    const model = genAI.getGenerativeModel({
      model: 'gemini-3.6-flash',
      generationConfig: {
        responseMimeType: 'application/json',
        temperature: 0.3
      },
      systemInstruction
    });

    const userPrompt = `
Content Type: ${type}
Desired Tone: ${tone}
${context ? `Resume Context: ${context}\n` : ''}
Original Text: "${text}"

Please rewrite this text following the strict grounding guidelines.
`;

    const result = await model.generateContent(userPrompt);
    const response = await result.response;
    const json = cleanAndParseJson(response.text());

    return {
      improvedText: json.improvedText || text,
      changesMade: json.changesMade || 'Enhanced phrasing and professional clarity.',
      aiAssisted: true
    };
  } catch (err) {
    console.error('AI improvement failed:', err.message);
    return {
      improvedText: text,
      changesMade: `Could not reach AI service (${err.message}). Kept original text.`,
      aiAssisted: false
    };
  }
}
