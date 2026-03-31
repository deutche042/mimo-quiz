import React from 'react';
import { useDropzone } from 'react-dropzone';
import { motion, AnimatePresence } from 'framer-motion';
import { Upload, FileText, File, Image } from 'lucide-react';

export function DropZone({ onFilesAccepted }) {
  const { getRootProps, getInputProps, isDragActive, acceptedFiles } = useDropzone({
    accept: {
      'application/pdf': ['.pdf'],
      'application/vnd.openxmlformats-officedocument.presentationml.presentation': ['.pptx'],
      'application/vnd.openxmlformats-officedocument.wordprocessingml.document': ['.docx'],
      'image/*': ['.jpg', '.jpeg', '.png', '.webp']
    },
    onDrop: onFilesAccepted,
    multiple: true
  });

  const getFileIcon = (file) => {
    const ext = file.name.split('.').pop().toLowerCase();
    if (ext === 'pdf') return <FileText className="text-red-400" />;
    if (ext === 'pptx') return <FileText className="text-orange-400" />;
    if (ext === 'docx') return <FileText className="text-blue-400" />;
    return <Image className="text-green-400" />;
  };

  return (
    <motion.div
      {...getRootProps()}
      animate={{
        borderColor: isDragActive ? '#00D4FF' : '#374151',
        boxShadow: isDragActive ? '0 0 30px rgba(0,212,255,0.4)' : 'none',
        scale: isDragActive ? 1.02 : 1
      }}
      className="dropzone-container"
    >
      <input {...getInputProps()} />
      <AnimatePresence mode="wait">
        {isDragActive ? (
          <motion.div 
            key="active" 
            initial={{ opacity: 0, scale: 0.8 }} 
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0 }}
          >
            <div className="text-6xl mb-4 animate-bounce">⚡</div>
            <div className="text-cyan-400 text-xl font-bold">Release to Upload!</div>
            <p className="text-text-muted mt-2">Files will be processed immediately</p>
          </motion.div>
        ) : (
          <motion.div 
            key="idle" 
            initial={{ opacity: 0 }} 
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
          >
            <div className="text-6xl mb-4">📤</div>
            <p className="text-xl font-medium mb-2">
              Drop lecture files here or <span className="text-cyan-400 cursor-pointer hover:underline">browse</span>
            </p>
            <p className="text-text-muted">PDF · PPTX · DOCX · JPG · PNG</p>
          </motion.div>
        )}
      </AnimatePresence>

      {acceptedFiles.length > 0 && (
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="mt-6 pt-6 border-t border-gray-700"
        >
          <p className="text-sm text-text-muted mb-3">Uploaded files:</p>
          <div className="space-y-2">
            {acceptedFiles.map((file, idx) => (
              <div key={idx} className="flex items-center gap-3 p-2 bg-bg-surface rounded-lg">
                {getFileIcon(file)}
                <span className="text-sm truncate flex-1">{file.name}</span>
                <span className="text-xs text-text-muted">
                  {(file.size / 1024).toFixed(1)} KB
                </span>
              </div>
            ))}
          </div>
        </motion.div>
      )}
    </motion.div>
  );
}