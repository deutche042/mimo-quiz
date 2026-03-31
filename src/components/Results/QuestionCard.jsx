import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Eye, EyeOff, CheckCircle, XCircle } from 'lucide-react';

export function QuestionCard({ question, index }) {
  const [showAnswer, setShowAnswer] = useState(false);
  const [selected, setSelected] = useState(null);

  const typeColors = {
    MCQ: 'text-cyan-400 border-cyan-400',
    TF: 'text-purple-400 border-purple-400',
    SA: 'text-green-400 border-green-400',
    FB: 'text-yellow-400 border-yellow-400',
    CB: 'text-orange-400 border-orange-400'
  };

  const getBadgeColor = (type) => {
    const colors = {
      MCQ: 'bg-cyan-400/20 text-cyan-400 border-cyan-400',
      TF: 'bg-purple-400/20 text-purple-400 border-purple-400',
      SA: 'bg-green-400/20 text-green-400 border-green-400',
      FB: 'bg-yellow-400/20 text-yellow-400 border-yellow-400',
      CB: 'bg-orange-400/20 text-orange-400 border-orange-400'
    };
    return colors[type] || 'bg-gray-400/20 text-gray-400 border-gray-400';
  };

  return (
    <motion.div
      className="question-card"
      initial={{ opacity: 0, y: 30 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: index * 0.08 }}
    >
      <div className="flex items-center justify-between mb-4">
        <div className="flex items-center gap-3">
          <span className={`type-badge ${getBadgeColor(question.type)}`}>
            {question.type}
          </span>
          <span className="text-text-muted text-sm">Q{index + 1}</span>
        </div>
        {question.topic && (
          <span className="text-xs text-text-muted bg-bg-surface px-2 py-1 rounded">
            📚 {question.topic}
          </span>
        )}
      </div>

      <p className="text-lg font-medium mb-4">{question.question}</p>

      {question.type === 'MCQ' && question.options && (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-2 mb-4">
          {Object.entries(question.options).map(([key, value]) => (
            <motion.button
              key={key}
              className={`option-btn flex items-center gap-3 ${
                selected === key ? 'selected' : ''
              } ${
                showAnswer
                  ? key === question.correctAnswer
                    ? 'correct'
                    : 'wrong'
                  : ''
              }`}
              onClick={() => setSelected(key)}
              whileHover={{ scale: 1.01 }}
              whileTap={{ scale: 0.99 }}
            >
              <span className={`w-8 h-8 flex items-center justify-center rounded-full ${
                selected === key 
                  ? (showAnswer 
                    ? (key === question.correctAnswer ? 'bg-accent text-white' : 'bg-danger text-white')
                    : 'bg-primary text-bg-dark')
                  : 'bg-bg-surface'
              }`}>
                {key}
              </span>
              <span>{value}</span>
            </motion.button>
          ))}
        </div>
      )}

      {question.type === 'TF' && (
        <div className="flex gap-4 mb-4">
          {['True', 'False'].map((option) => (
            <motion.button
              key={option}
              className={`flex-1 py-3 rounded-lg border transition-all ${
                selected === option.toLowerCase()
                  ? showAnswer
                    ? option.toLowerCase() === String(question.correctAnswer).toLowerCase()
                      ? 'border-accent bg-accent/20 text-accent'
                      : 'border-danger bg-danger/20 text-danger'
                    : 'border-primary bg-primary/20 text-primary'
                  : 'border-gray-600 hover:border-gray-500'
              }`}
              onClick={() => setSelected(option.toLowerCase())}
              whileTap={{ scale: 0.98 }}
            >
              {option}
            </motion.button>
          ))}
        </div>
      )}

      <motion.button
        className="reveal-btn flex items-center gap-2"
        onClick={() => setShowAnswer(!showAnswer)}
        whileHover={{ scale: 1.02 }}
        whileTap={{ scale: 0.98 }}
      >
        {showAnswer ? <EyeOff size={18} /> : <Eye size={18} />}
        {showAnswer ? 'Hide Answer' : 'Reveal Answer'}
      </motion.button>

      <AnimatePresence>
        {showAnswer && (
          <motion.div
            className="answer-panel"
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
          >
            <div className="space-y-2">
              {question.type === 'MCQ' && question.correctAnswer && (
                <p className="flex items-center gap-2">
                  <CheckCircle size={18} className="text-accent" />
                  <strong>Answer:</strong> {question.correctAnswer}: {question.options[question.correctAnswer]}
                </p>
              )}
              {question.type === 'TF' && (
                <p className="flex items-center gap-2">
                  {question.correctAnswer ? 
                    <CheckCircle size={18} className="text-accent" /> : 
                    <XCircle size={18} className="text-danger" />
                  }
                  <strong>Answer:</strong> {question.correctAnswer ? 'True' : 'False'}
                </p>
              )}
              {(question.type === 'SA' || question.type === 'FB' || question.type === 'CB') && question.answer && (
                <p className="flex items-center gap-2">
                  <CheckCircle size={18} className="text-accent" />
                  <strong>Answer:</strong> {question.answer}
                </p>
              )}
              {question.type === 'SA' && question.modelAnswer && (
                <p className="mt-2 p-2 bg-bg-surface rounded">
                  <strong>Model Answer:</strong> {question.modelAnswer}
                </p>
              )}
              {question.explanation && (
                <p className="mt-2 text-text-muted">
                  <strong>Explanation:</strong> {question.explanation}
                </p>
              )}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  );
}