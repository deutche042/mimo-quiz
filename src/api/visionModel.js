import { callOpenRouter } from './openrouter';

const VISION_MODEL = 'google/gemini-2.0-flash-exp:free';

export async function analyzeContentWithVision(pages) {
  const allExtractedContent = [];

  for (const page of pages) {
    const messages = [
      {
        role: 'user',
        content: [
          {
            type: 'image_url',
            image_url: {
              url: `data:image/jpeg;base64,${page.imageBase64}`
            }
          },
          {
            type: 'text',
            text: `You are a medical education content extractor.
Analyze this lecture slide/page and extract ALL content:
1. All text, headings, bullet points
2. Any diagrams or flowchart descriptions
3. Tables and their data
4. Key medical terms and concepts
5. Any numbered lists or definitions

Return structured content in this JSON format:
{
  "title": "slide title",
  "mainConcepts": ["concept1", "concept2"],
  "keyTerms": ["term1", "term2"],
  "fullText": "all extracted text",
  "diagrams": "description of any visual diagrams",
  "tables": "extracted table data if any"
}`
          }
        ]
      }
    ];

    try {
      const result = await callOpenRouter(VISION_MODEL, messages);
      const content = result.choices[0].message.content;

      try {
        const parsed = JSON.parse(content.replace(/```json|```/g, '').trim());
        allExtractedContent.push({ page: page.pageNumber, ...parsed });
      } catch {
        allExtractedContent.push({ page: page.pageNumber, fullText: content });
      }
    } catch (err) {
      console.error('Error analyzing page:', page.pageNumber, err);
      allExtractedContent.push({ page: page.pageNumber, fullText: '' });
    }
  }

  return allExtractedContent;
}

export async function analyzeImage(imageBase64) {
  const messages = [
    {
      role: 'user',
      content: [
        {
          type: 'image_url',
          image_url: {
            url: `data:image/jpeg;base64,${imageBase64}`
          }
        },
        {
          type: 'text',
          text: `You are a medical education content extractor.
Analyze this image and extract ALL content:
1. All text, headings, bullet points
2. Any diagrams or flowchart descriptions
3. Tables and their data
4. Key medical terms and concepts
5. Any numbered lists or definitions

Return structured content in this JSON format:
{
  "title": "content title",
  "mainConcepts": ["concept1", "concept2"],
  "keyTerms": ["term1", "term2"],
  "fullText": "all extracted text",
  "diagrams": "description of any visual diagrams",
  "tables": "extracted table data if any"
}`
        }
      ]
    }
  ];

  const result = await callOpenRouter(VISION_MODEL, messages);
  const content = result.choices[0].message.content;

  try {
    return JSON.parse(content.replace(/```json|```/g, '').trim());
  } catch {
    return { fullText: content };
  }
}