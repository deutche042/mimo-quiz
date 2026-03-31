import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ProgressBar } from '../Upload/ProgressBar';

const stages = {
  processing: { icon: '📄', label: 'Processing your files...', color: '#7C3AED' },
  analyzing: { icon: '🔬', label: 'AI Vision analyzing content...', color: '#00D4FF' },
  generating: { icon: '🧠', label: 'MiniMax generating questions...', color: '#10B981' },
  done: { icon: '✅', label: 'Questions ready!', color: '#10B981' },
  error: { icon: '❌', label: 'An error occurred', color: '#EF4444' }
};

export function AnimatedLoader({ stage, progress }) {
  const current = stages[stage] || stages.processing;

  return (
    <motion.div 
      className="loader-wrapper"
      initial={{ opacity: 0, scale: 0.9 }}
      animate={{ opacity: 1, scale: 1 }}
      exit={{ opacity: 0, scale: 0.9 }}
    >
      <motion.div
        className="medical-spinner mb-6"
        animate={{ rotate: 360 }}
        transition={{ duration: 2, repeat: Infinity, ease: 'linear' }}
      >
        ✚
      </motion.div>

      <AnimatePresence mode="wait">
        <motion.p
          key={stage}
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -10 }}
          style={{ color: current.color }}
          className="text-xl font-medium mb-6"
        >
          {current.icon} {current.label}
        </motion.p>
      </AnimatePresence>

      <div className="w-64">
        <ProgressBar progress={progress} />
      </div>

      <motion.p
        key={`${stage}-${progress}`}
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        className="text-3xl font-bold text-primary mt-4"
      >
        {Math.round(progress)}%
      </motion.p>

      <p className="text-text-muted text-sm mt-2">
        AI is working hard on your questions...
      </p>
    </motion.div>
  );
}