import { callOpenRouter } from './openrouter';

const QUESTION_MODEL = 'minimax/minimax-m2.5:free';

export async function generateMedicalQuestions(extractedContent, config) {
  const {
    subject,
    mcqCount,
    tfCount,
    saCount,
    fbCount,
    difficulty,
    language
  } = config;

  const contentSummary = extractedContent
    .map(p => `[Page ${p.page}]: ${p.fullText || ''} | Concepts: ${(p.mainConcepts || []).join(', ')}`)
    .join('\n\n');

  const prompt = `
You are an expert medical exam question writer specializing in ${subject}.

LECTURE CONTENT:
${contentSummary}

TASK: Generate exam questions STRICTLY based on the provided lecture content.

REQUIREMENTS:
- ${mcqCount} Multiple Choice Questions (MCQ) — 4 options each, mark correct answer
- ${tfCount} True/False Questions — include explanation
- ${saCount} Short Answer Questions — provide model answer
- ${fbCount} Fill in the Blank Questions — provide answer

DIFFICULTY LEVEL: ${difficulty}
LANGUAGE: ${language}

OUTPUT FORMAT (strict JSON):
{
  "subject": "${subject}",
  "totalQuestions": ${mcqCount + tfCount + saCount + fbCount},
  "questions": [
    {
      "id": 1,
      "type": "MCQ",
      "question": "Question text here?",
      "options": {
        "A": "Option A",
        "B": "Option B",
        "C": "Option C",
        "D": "Option D"
      },
      "correctAnswer": "A",
      "explanation": "Brief explanation why A is correct",
      "topic": "specific topic from lecture",
      "difficulty": "${difficulty}"
    },
    {
      "id": 2,
      "type": "TF",
      "question": "Statement here.",
      "correctAnswer": true,
      "explanation": "Why this is true/false",
      "topic": "specific topic"
    },
    {
      "id": 3,
      "type": "SA",
      "question": "Short answer question?",
      "modelAnswer": "Expected answer here",
      "topic": "specific topic"
    },
    {
      "id": 4,
      "type": "FB",
      "question": "The _____ is responsible for pumping blood.",
      "answer": "heart",
      "topic": "specific topic"
    }
  ]
}

CRITICAL: Return ONLY valid JSON. No markdown, no explanation outside JSON.
`;

  const messages = [{ role: 'user', content: prompt }];
  
  try {
    const result = await callOpenRouter(QUESTION_MODEL, messages);
    const raw = result.choices[0].message.content;

    const cleaned = raw.replace(/```json|```/g, '').trim();
    return JSON.parse(cleaned);
  } catch (err) {
    console.error('Error generating questions:', err);
    throw new Error('Failed to generate questions. Please try again.');
  }
}