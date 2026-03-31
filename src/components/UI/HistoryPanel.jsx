import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Trash2, BookOpen, Calendar, FileText } from 'lucide-react';

export function HistoryPanel({ isOpen, onClose, onRestore }) {
  const [sessions, setSessions] = useState([]);

  useEffect(() => {
    if (isOpen) {
      loadSessions();
    }
  }, [isOpen]);

  const loadSessions = () => {
    try {
      const saved = JSON.parse(localStorage.getItem('medq_sessions') || '[]');
      setSessions(saved);
    } catch (e) {
      setSessions([]);
    }
  };

  const deleteSession = (id) => {
    const updated = sessions.filter(s => s.id !== id);
    localStorage.setItem('medq_sessions', JSON.stringify(updated));
    setSessions(updated);
  };

  const clearAll = () => {
    localStorage.removeItem('medq_sessions');
    setSessions([]);
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-50 flex items-center justify-end"
        >
          <motion.div
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ type: 'spring', damping: 25 }}
            className="w-full max-w-md bg-bg-card border-l border-gray-800 h-full overflow-y-auto"
          >
            <div className="p-6">
              <div className="flex items-center justify-between mb-6">
                <h2 className="text-xl font-bold">📚 History</h2>
                <button
                  onClick={onClose}
                  className="p-2 hover:bg-bg-surface rounded-lg transition-colors"
                >
                  <X size={20} />
                </button>
              </div>

              {sessions.length === 0 ? (
                <div className="text-center py-12 text-text-muted">
                  <FileText size={48} className="mx-auto mb-4 opacity-30" />
                  <p>No history yet</p>
                  <p className="text-sm">Your generated questions will appear here</p>
                </div>
              ) : (
                <>
                  <div className="flex justify-between items-center mb-4">
                    <span className="text-text-muted text-sm">
                      {sessions.length} session(s)
                    </span>
                    <button
                      onClick={clearAll}
                      className="text-sm text-danger hover:underline"
                    >
                      Clear All
                    </button>
                  </div>

                  <div className="space-y-4">
                    {sessions.map((session) => (
                      <motion.div
                        key={session.id}
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        className="bg-bg-surface border border-gray-700 rounded-xl p-4 hover:border-primary/50 transition-colors"
                      >
                        <div className="flex justify-between items-start mb-2">
                          <h3 className="font-bold flex items-center gap-2">
                            <BookOpen size={16} className="text-primary" />
                            {session.subject}
                          </h3>
                          <button
                            onClick={() => deleteSession(session.id)}
                            className="p-1 text-text-muted hover:text-danger transition-colors"
                          >
                            <Trash2 size={16} />
                          </button>
                        </div>

                        <div className="text-sm text-text-muted space-y-1 mb-3">
                          <p className="flex items-center gap-2">
                            <FileText size={14} />
                            {session.fileName || 'Unknown file'}
                          </p>
                          <p className="flex items-center gap-2">
                            <Calendar size={14} />
                            {new Date(session.date).toLocaleDateString()}
                          </p>
                          <p className="flex items-center gap-2">
                            ❓ {session.questionCount} questions
                          </p>
                        </div>

                        {session.questions && session.questions.length > 0 && (
                          <button
                            onClick={() => onRestore(session)}
                            className="w-full py-2 bg-primary/20 text-primary rounded-lg hover:bg-primary/30 transition-colors text-sm font-medium"
                          >
                            View Questions
                          </button>
                        )}
                      </motion.div>
                    ))}
                  </div>
                </>
              )}
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}