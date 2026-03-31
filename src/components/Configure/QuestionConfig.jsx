import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { medicalSubjects, labelMap } from '../../constants/medicalSubjects';

const defaultConfig = {
  subject: 'Anatomy',
  mcqCount: 10,
  tfCount: 5,
  saCount: 3,
  fbCount: 2,
  difficulty: 'medium',
  language: 'english'
};

export function QuestionConfig({ config, onChange }) {
  const difficultyOptions = ['easy', 'medium', 'hard'];
  const languageOptions = ['english', 'arabic'];

  const totalQuestions = 
    config.mcqCount + 
    config.tfCount + 
    config.saCount + 
    config.fbCount;

  return (
    <motion.div 
      className="config-panel"
      layout
    >
      <h3 className="text-lg font-bold mb-4 flex items-center gap-2">
        ⚙️ Question Configuration
      </h3>

      <div className="mb-6">
        <label className="block text-sm font-medium text-text-muted mb-2">
          🏥 Medical Subject
        </label>
        <select
          value={config.subject}
          onChange={(e) => onChange({ ...config, subject: e.target.value })}
          className="w-full p-3 bg-bg-surface border border-gray-600 rounded-lg text-text-primary focus:border-primary focus:outline-none"
        >
          {medicalSubjects.map(subj => (
            <option key={subj} value={subj}>{subj}</option>
          ))}
        </select>
      </div>

      <div className="space-y-4 mb-6">
        {['mcqCount', 'tfCount', 'saCount', 'fbCount'].map((key) => (
          <div key={key} className="slider-row">
            <label className="w-24 text-sm">{labelMap[key]}</label>
            <input
              type="range"
              min={0}
              max={20}
              value={config[key]}
              onChange={(e) => onChange({ ...config, [key]: parseInt(e.target.value) })}
              className="flex-1"
            />
            <span className="w-8 text-center font-bold text-primary">{config[key]}</span>
          </div>
        ))}
      </div>

      <div className="mb-6">
        <label className="block text-sm font-medium text-text-muted mb-2">
          🎯 Difficulty
        </label>
        <div className="flex gap-2">
          {difficultyOptions.map(d => (
            <motion.button
              key={d}
              onClick={() => onChange({ ...config, difficulty: d })}
              whileTap={{ scale: 0.95 }}
              className={`flex-1 py-2 px-4 rounded-lg border transition-all ${
                config.difficulty === d
                  ? d === 'easy' ? 'border-green-400 bg-green-400/20 text-green-400'
                  : d === 'medium' ? 'border-yellow-400 bg-yellow-400/20 text-yellow-400'
                  : 'border-red-400 bg-red-400/20 text-red-400'
                  : 'border-gray-600 text-text-muted hover:border-gray-500'
              }`}
            >
              {d.charAt(0).toUpperCase() + d.slice(1)}
            </motion.button>
          ))}
        </div>
      </div>

      <div className="mb-6">
        <label className="block text-sm font-medium text-text-muted mb-2">
          🌐 Language
        </label>
        <div className="flex gap-2">
          {languageOptions.map(lang => (
            <motion.button
              key={lang}
              onClick={() => onChange({ ...config, language: lang })}
              whileTap={{ scale: 0.95 }}
              className={`flex-1 py-2 px-4 rounded-lg border transition-all ${
                config.language === lang
                  ? 'border-primary bg-primary/20 text-primary'
                  : 'border-gray-600 text-text-muted hover:border-gray-500'
              }`}
            >
              {lang === 'english' ? '🇬🇧 English' : '🇸🇦 Arabic'}
            </motion.button>
          ))}
        </div>
      </div>

      <div className="total-display">
        <span>Total Questions:</span>
        <AnimatePresence mode="wait">
          <motion.span
            key={totalQuestions}
            initial={{ scale: 1.3, color: '#00D4FF' }}
            animate={{ scale: 1, color: '#F9FAFB' }}
            exit={{ scale: 1 }}
            className="total-count"
          >
            {totalQuestions}
          </motion.span>
        </AnimatePresence>
      </div>
    </motion.div>
  );
}

export { defaultConfig };