import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { QuestionCard } from './QuestionCard';

export function QuestionList({ questions }) {
  if (!questions || questions.length === 0) return null;

  const mcqQuestions = questions.filter(q => q.type === 'MCQ');
  const tfQuestions = questions.filter(q => q.type === 'TF');
  const saQuestions = questions.filter(q => q.type === 'SA');
  const fbQuestions = questions.filter(q => q.type === 'FB');

  const renderSection = (title, typeQuestions, type) => {
    if (typeQuestions.length === 0) return null;
    
    return (
      <section key={type} className="mb-8">
        <h3 className="text-xl font-bold mb-4 flex items-center gap-2">
          {type === 'MCQ' && '📝'}
          {type === 'TF' && '✓✗'}
          {type === 'SA' && '✍️'}
          {type === 'FB' && '📋'}
          <span className={`
            ${type === 'MCQ' ? 'text-cyan-400' : ''}
            ${type === 'TF' ? 'text-purple-400' : ''}
            ${type === 'SA' ? 'text-green-400' : ''}
            ${type === 'FB' ? 'text-yellow-400' : ''}
          `}>
            {title}
          </span>
          <span className="text-sm text-text-muted">({typeQuestions.length})</span>
        </h3>
        <div className="space-y-4">
          <AnimatePresence>
            {typeQuestions.map((question, idx) => (
              <QuestionCard 
                key={question.id || idx} 
                question={question} 
                index={idx}
              />
            ))}
          </AnimatePresence>
        </div>
      </section>
    );
  };

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      className="max-w-4xl mx-auto"
    >
      {renderSection('Multiple Choice Questions', mcqQuestions, 'MCQ')}
      {renderSection('True / False Questions', tfQuestions, 'TF')}
      {renderSection('Short Answer Questions', saQuestions, 'SA')}
      {renderSection('Fill in the Blank Questions', fbQuestions, 'FB')}
    </motion.div>
  );
}