import React from 'react';
import { motion } from 'framer-motion';

export function ProgressBar({ progress, showPercentage = true }) {
  return (
    <div className="w-full">
      <div className="progress-track">
        <motion.div
          className="progress-fill"
          initial={{ width: 0 }}
          animate={{ width: `${progress}%` }}
          transition={{ duration: 0.5, ease: 'easeOut' }}
        />
      </div>
      {showPercentage && (
        <p className="text-right text-sm text-text-muted mt-1">
          {Math.round(progress)}%
        </p>
      )}
    </div>
  );
}