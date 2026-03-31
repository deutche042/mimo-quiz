import React from 'react';
import { medicalSubjects } from '../../constants/medicalSubjects';
import { BookOpen } from 'lucide-react';

export function Sidebar({ selectedSubject, onSubjectSelect }) {
  return (
    <aside className="w-64 bg-bg-card border-r border-gray-800 p-4 h-[calc(100vh-73px)] overflow-y-auto fixed left-0 top-[73px]">
      <h3 className="text-sm font-bold text-text-muted uppercase tracking-wider mb-4">
        Medical Subjects
      </h3>
      <div className="space-y-1">
        {medicalSubjects.map(subject => (
          <button
            key={subject}
            onClick={() => onSubjectSelect(subject)}
            className={`sidebar-item w-full ${selectedSubject === subject ? 'active' : ''}`}
          >
            <BookOpen size={18} />
            <span className="text-sm">{subject}</span>
          </button>
        ))}
      </div>
    </aside>
  );
}