import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Toaster, toast } from 'react-hot-toast';
import { Landing } from './pages/Landing';
import { Dashboard } from './pages/Dashboard';
import { Header } from './components/Layout/Header';
import { SettingsModal } from './components/UI/SettingsModal';
import { HistoryPanel } from './components/UI/HistoryPanel';
import { QuestionList } from './components/Results/QuestionList';
import { ExportPanel } from './components/Results/ExportPanel';

function App() {
  const [page, setPage] = useState('landing');
  const [settingsOpen, setSettingsOpen] = useState(false);
  const [historyOpen, setHistoryOpen] = useState(false);
  const [restoredSession, setRestoredSession] = useState(null);

  useEffect(() => {
    const hasApiKey = localStorage.getItem('openrouter_api_key');
    if (!hasApiKey && !process.env.REACT_APP_OPENROUTER_API_KEY) {
      setTimeout(() => {
        toast.error('Please configure your OpenRouter API key to get started', {
          duration: 5000,
          icon: '🔑',
        });
      }, 2000);
    }
  }, []);

  const handleGetStarted = () => {
    const hasApiKey = localStorage.getItem('openrouter_api_key') || process.env.REACT_APP_OPENROUTER_API_KEY;
    if (!hasApiKey) {
      setSettingsOpen(true);
      toast.error('API key required before generating questions');
      return;
    }
    setPage('dashboard');
  };

  const handleRestoreSession = (session) => {
    setRestoredSession(session);
    setHistoryOpen(false);
  };

  const handleNewGeneration = () => {
    setRestoredSession(null);
  };

  if (restoredSession) {
    return (
      <div className="min-h-screen bg-bg-dark">
        <Header 
          onSettingsClick={() => setSettingsOpen(true)} 
          onHistoryClick={() => setHistoryOpen(true)}
        />
        
        <div className="min-h-screen bg-bg-dark pt-24 pb-32">
          <div className="max-w-4xl mx-auto px-6">
            <motion.div
              initial={{ opacity: 0, y: -20 }}
              animate={{ opacity: 1, y: 0 }}
              className="mb-8 text-center"
            >
              <h1 className="text-3xl font-display font-bold mb-2">
                📚 {restoredSession.subject}
              </h1>
              <p className="text-text-muted">
                {restoredSession.questionCount} questions from previous session
              </p>
            </motion.div>

            <QuestionList questions={restoredSession.questions} />
            <ExportPanel questions={restoredSession.questions} subject={restoredSession.subject} />
          </div>
        </div>

        <div className="fixed top-24 right-6">
          <button
            onClick={handleNewGeneration}
            className="px-4 py-2 bg-primary text-bg-dark font-bold rounded-lg hover:opacity-90"
          >
            + New Generation
          </button>
        </div>

        <SettingsModal isOpen={settingsOpen} onClose={() => setSettingsOpen(false)} />
        <HistoryPanel 
          isOpen={historyOpen} 
          onClose={() => setHistoryOpen(false)} 
          onRestore={handleRestoreSession}
        />
        <Toaster position="top-right" />
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-bg-dark">
      {page !== 'landing' && (
        <Header 
          onSettingsClick={() => setSettingsOpen(true)} 
          onHistoryClick={() => setHistoryOpen(true)}
        />
      )}

      {page === 'landing' ? (
        <Landing onGetStarted={handleGetStarted} />
      ) : (
        <Dashboard />
      )}

      <SettingsModal isOpen={settingsOpen} onClose={() => setSettingsOpen(false)} />
      <HistoryPanel 
        isOpen={historyOpen} 
        onClose={() => setHistoryOpen(false)} 
        onRestore={handleRestoreSession}
      />
      
      <Toaster 
        position="top-right"
        toastOptions={{
          style: {
            background: '#111827',
            color: '#F9FAFB',
            border: '1px solid #374151',
          },
        }}
      />
    </div>
  );
}

export default App;