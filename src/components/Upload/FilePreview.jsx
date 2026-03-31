import React from 'react';
import { X, FileText, Image as ImageIcon } from 'lucide-react';

export function FilePreview({ files, onRemove }) {
  if (!files || files.length === 0) return null;

  const getIcon = (file) => {
    const ext = file.name.split('.').pop().toLowerCase();
    if (['jpg', 'jpeg', 'png', 'webp'].includes(ext)) {
      return <ImageIcon size={20} className="text-green-400" />;
    }
    return <FileText size={20} className="text-cyan-400" />;
  };

  return (
    <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-3 mt-4">
      {files.map((file, idx) => (
        <div 
          key={idx} 
          className="relative group bg-bg-surface rounded-lg p-3 border border-gray-700 hover:border-primary transition-colors"
        >
          <button
            onClick={() => onRemove(idx)}
            className="absolute -top-2 -right-2 w-6 h-6 bg-danger rounded-full flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity"
          >
            <X size={14} className="text-white" />
          </button>
          <div className="flex items-center gap-2 mb-2">
            {getIcon(file)}
            <span className="text-xs text-text-muted truncate flex-1">{file.name}</span>
          </div>
          <p className="text-xs text-text-muted">
            {(file.size / 1024).toFixed(1)} KB
          </p>
        </div>
      ))}
    </div>
  );
}