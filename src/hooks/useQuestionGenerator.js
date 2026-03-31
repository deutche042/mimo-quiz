import { useState } from 'react';
import { processPDF } from '../utils/pdfProcessor';
import { processPPTX } from '../utils/pptxProcessor';
import { processDOCX } from '../utils/docxProcessor';
import { processImage } from '../utils/imageProcessor';
import { analyzeContentWithVision, analyzeImage } from '../api/visionModel';
import { generateMedicalQuestions } from '../api/questionModel';

export function useQuestionGenerator() {
  const [stage, setStage] = useState('idle');
  const [progress, setProgress] = useState(0);
  const [results, setResults] = useState(null);
  const [error, setError] = useState(null);
  const [uploadedFiles, setUploadedFiles] = useState([]);

  async function generate(files, config) {
    try {
      setError(null);
      setStage('processing');
      setProgress(10);
      setUploadedFiles(files);

      let allPages = [];
      
      for (const file of files) {
        const ext = file.name.split('.').pop().toLowerCase();
        if (ext === 'pdf') {
          allPages.push(...await processPDF(file));
        } else if (ext === 'pptx') {
          allPages.push(...await processPPTX(file));
        } else if (ext === 'docx') {
          allPages.push(await processDOCX(file));
        } else {
          allPages.push(await processImage(file));
        }
      }
      
      setProgress(35);

      setStage('analyzing');
      let extractedContent = [];
      
      const pagesWithImages = allPages.filter(p => p.imageBase64);
      if (pagesWithImages.length > 0) {
        extractedContent = await analyzeContentWithVision(pagesWithImages);
      } else {
        extractedContent = allPages.map((p, idx) => ({
          page: idx + 1,
          fullText: p.text,
          mainConcepts: [],
          keyTerms: []
        }));
      }
      
      setProgress(65);

      setStage('generating');
      const questions = await generateMedicalQuestions(extractedContent, config);
      
      setProgress(100);
      setResults(questions);
      setStage('done');

      saveSession({
        id: Date.now().toString(),
        date: new Date().toISOString(),
        subject: config.subject,
        fileName: files.map(f => f.name).join(', '),
        questionCount: questions.totalQuestions,
        questions: questions.questions
      });

      return questions;
    } catch (err) {
      console.error('Generation error:', err);
      setError(err.message);
      setStage('error');
      return null;
    }
  }

  function saveSession(session) {
    try {
      const sessions = JSON.parse(localStorage.getItem('medq_sessions') || '[]');
      sessions.unshift(session);
      localStorage.setItem('medq_sessions', JSON.stringify(sessions.slice(0, 50)));
    } catch (e) {
      console.error('Failed to save session:', e);
    }
  }

  function reset() {
    setStage('idle');
    setProgress(0);
    setResults(null);
    setError(null);
  }

  return { generate, stage, progress, results, error, reset, uploadedFiles };
}