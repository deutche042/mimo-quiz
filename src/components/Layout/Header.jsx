import React, { useState } from 'react';
import { Menu, X, Settings, Key } from 'lucide-react';
import { toast } from 'react-hot-toast';

export function Header({ onSettingsClick, onHistoryClick }) {
  const [mobileMenu, setMobileMenu] = useState(false);

  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-bg-card/90 backdrop-blur-md border-b border-gray-800">
      <div className="flex items-center justify-between px-6 py-4">
        <div className="flex items-center gap-3">
          <div className="text-2xl">🏥</div>
          <h1 className="text-xl font-display font-bold text-primary">
            MedQ AI
          </h1>
        </div>

        <nav className="hidden md:flex items-center gap-4">
          <button 
            onClick={onHistoryClick}
            className="px-4 py-2 text-text-muted hover:text-primary transition-colors"
          >
            History
          </button>
          <button 
            onClick={onSettingsClick}
            className="p-2 text-text-muted hover:text-primary transition-colors"
          >
            <Settings size={20} />
          </button>
        </nav>

        <button 
          className="md:hidden p-2"
          onClick={() => setMobileMenu(!mobileMenu)}
        >
          {mobileMenu ? <X /> : <Menu />}
        </button>
      </div>

      {mobileMenu && (
        <div className="md:hidden bg-bg-card border-t border-gray-800 p-4">
          <button 
            onClick={() => { onHistoryClick(); setMobileMenu(false); }}
            className="block w-full text-left py-2 text-text-muted"
          >
            History
          </button>
          <button 
            onClick={() => { onSettingsClick(); setMobileMenu(false); }}
            className="block w-full text-left py-2 text-text-muted"
          >
            Settings
          </button>
        </div>
      )}
    </header>
  );
}