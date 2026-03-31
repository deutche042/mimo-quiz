import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { toast } from 'react-hot-toast';
import { DropZone } from '../components/Upload/DropZone';
import { FilePreview } from '../components/Upload/FilePreview';
import { QuestionConfig, defaultConfig } from '../components/Configure/QuestionConfig';
import { AnimatedLoader } from '../components/UI/AnimatedLoader';
import { GlowButton } from '../components/UI/GlowButton';
import { QuestionList } from '../components/Results/QuestionList';
import { ExportPanel } from '../components/Results/ExportPanel';
import { useQuestionGenerator } from '../hooks/useQuestionGenerator';

export function Dashboard() {
  const [files, setFiles] = useState([]);
  const [config, setConfig] = useState(defaultConfig);
  const { generate, stage, progress, results, error, reset, uploadedFiles } = useQuestionGenerator();

  const handleFilesAccepted = (acceptedFiles) => {
    setFiles(prev => [...prev, ...acceptedFiles]);
  };

  const handleRemoveFile = (idx) => {
    setFiles(prev => prev.filter((_, i) => i !== idx));
  };

  const handleGenerate = async () => {
    if (files.length === 0) {
      toast.error('Please upload at least one file');
      return;
    }

    const apiKey = localStorage.getItem('openrouter_api_key') || process.env.REACT_APP_OPENROUTER_API_KEY;
    if (!apiKey) {
      toast.error('Please configure your OpenRouter API key first');
      return;
    }

    try {
      await generate(files, config);
      toast.success('Questions generated successfully!');
    } catch (err) {
      toast.error(err.message || 'Failed to generate questions');
    }
  };

  const handleNewGeneration = () => {
    setFiles([]);
    reset();
  };

  if (stage === 'done' && results) {
    return (
      <div className="min-h-screen bg-bg-dark pt-24 pb-32">
        <div className="max-w-4xl mx-auto px-6">
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            className="mb-8 text-center"
          >
            <h1 className="text-3xl font-display font-bold mb-2">
              🎉 Questions Generated!
            </h1>
            <p className="text-text-muted">
              {results.totalQuestions} questions for {results.subject}
            </p>
          </motion.div>

          <QuestionList questions={results.questions} />

          <ExportPanel questions={results.questions} subject={results.subject} />

          <div className="absolute top-24 right-6">
            <GlowButton onClick={handleNewGeneration} className="text-sm py-2 px-4">
              + New Generation
            </GlowButton>
          </div>
        </div>
      </div>
    );
  }

  if (stage !== 'idle' && stage !== 'error') {
    return (
      <div className="min-h-screen bg-bg-dark pt-24">
        <AnimatedLoader stage={stage} progress={progress} />
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-bg-dark pt-24 pb-20">
      <div className="max-w-5xl mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-8"
        >
          <h1 className="text-3xl font-display font-bold mb-2">
            Generate Questions
          </h1>
          <p className="text-text-muted">
            Upload your lecture materials and let AI create exam questions
          </p>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <div>
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              className="mb-6"
            >
              <h2 className="text-xl font-bold mb-4">📤 Upload Files</h2>
              <DropZone onFilesAccepted={handleFilesAccepted} />
              <FilePreview files={files} onRemove={handleRemoveFile} />
            </motion.div>
          </div>

          <div>
            <QuestionConfig config={config} onChange={setConfig} />

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3 }}
              className="mt-6"
            >
              <GlowButton 
                onClick={handleGenerate} 
                disabled={files.length === 0}
                className="w-full text-lg"
              >
                🚀 Generate Questions
              </GlowButton>
            </motion.div>
          </div>
        </div>

        {error && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="mt-6 p-4 bg-danger/20 border border-danger/50 rounded-lg"
          >
            <p className="text-danger">{error}</p>
          </motion.div>
        )}
      </div>
    </div>
  );
}