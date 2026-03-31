import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Key, CheckCircle, AlertCircle } from 'lucide-react';
import { toast } from 'react-hot-toast';

export function SettingsModal({ isOpen, onClose }) {
  const [apiKey, setApiKey] = useState('');
  const [saved, setSaved] = useState(false);
  const [status, setStatus] = useState('');

  useEffect(() => {
    if (isOpen) {
      const savedKey = localStorage.getItem('openrouter_api_key') || '';
      setApiKey(savedKey);
      setSaved(!!savedKey);
    }
  }, [isOpen]);

  const handleSave = () => {
    if (!apiKey.trim()) {
      toast.error('Please enter an API key');
      return;
    }
    localStorage.setItem('openrouter_api_key', apiKey.trim());
    setSaved(true);
    toast.success('API key saved successfully!');
  };

  const handleClear = () => {
    localStorage.removeItem('openrouter_api_key');
    setApiKey('');
    setSaved(false);
    toast.success('API key cleared');
  };

  const testConnection = async () => {
    setStatus('testing');
    try {
      const response = await fetch('https://openrouter.ai/api/v1/models', {
        headers: {
          'Authorization': `Bearer ${apiKey}`,
        }
      });
      if (response.ok) {
        setStatus('success');
        toast.success('Connection successful!');
      } else {
        setStatus('error');
        toast.error('Invalid API key');
      }
    } catch (err) {
      setStatus('error');
      toast.error('Connection failed');
    }
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/70 backdrop-blur-sm"
        >
          <motion.div
            initial={{ scale: 0.9, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            exit={{ scale: 0.9, opacity: 0 }}
            className="bg-bg-card border border-gray-700 rounded-2xl p-6 w-full max-w-md"
          >
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-xl font-bold flex items-center gap-2">
                <Key size={20} className="text-primary" />
                API Settings
              </h2>
              <button
                onClick={onClose}
                className="p-2 hover:bg-bg-surface rounded-lg transition-colors"
              >
                <X size={20} />
              </button>
            </div>

            <p className="text-text-muted text-sm mb-4">
              Enter your OpenRouter API key to use the AI features. 
              Get your free key at{' '}
              <a 
                href="https://openrouter.ai" 
                target="_blank" 
                rel="noopener noreferrer"
                className="text-primary hover:underline"
              >
                openrouter.ai
              </a>
            </p>

            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium mb-2">
                  OpenRouter API Key
                </label>
                <input
                  type="password"
                  value={apiKey}
                  onChange={(e) => {
                    setApiKey(e.target.value);
                    setSaved(false);
                  }}
                  placeholder="sk-or-..."
                  className="w-full p-3 bg-bg-surface border border-gray-600 rounded-lg focus:border-primary focus:outline-none font-mono text-sm"
                />
              </div>

              {saved && (
                <div className="flex items-center gap-2 text-accent text-sm">
                  <CheckCircle size={16} />
                  API key is saved
                </div>
              )}

              <div className="flex gap-3">
                <button
                  onClick={handleSave}
                  className="flex-1 py-3 bg-primary text-bg-dark font-bold rounded-lg hover:opacity-90 transition-opacity"
                >
                  Save API Key
                </button>
                <button
                  onClick={testConnection}
                  disabled={!apiKey || status === 'testing'}
                  className="py-3 px-4 bg-bg-surface border border-gray-600 rounded-lg hover:border-primary transition-colors disabled:opacity-50"
                >
                  {status === 'testing' ? '...' : 'Test'}
                </button>
                <button
                  onClick={handleClear}
                  disabled={!saved}
                  className="py-3 px-4 bg-danger/20 text-danger border border-danger/50 rounded-lg hover:bg-danger/30 transition-colors disabled:opacity-50"
                >
                  Clear
                </button>
              </div>

              {status === 'success' && (
                <div className="flex items-center gap-2 text-accent text-sm">
                  <CheckCircle size={16} /> Connection verified!
                </div>
              )}
              {status === 'error' && (
                <div className="flex items-center gap-2 text-danger text-sm">
                  <AlertCircle size={16} /> Invalid API key
                </div>
              )}
            </div>

            <div className="mt-6 p-4 bg-bg-surface rounded-lg">
              <h3 className="font-bold mb-2">Free Models Used:</h3>
              <ul className="text-sm text-text-muted space-y-1">
                <li>• Vision: google/gemini-2.0-flash-exp:free</li>
                <li>• Questions: minimax/minimax-m2.5:free</li>
              </ul>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}