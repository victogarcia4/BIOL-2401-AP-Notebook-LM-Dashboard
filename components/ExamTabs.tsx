import React from 'react';
import { ExamSection } from '../data';

interface ExamTabsProps {
  exams: ExamSection[];
  activeExamId: string;
  onSelectExam: (id: string) => void;
}

export const ExamTabs: React.FC<ExamTabsProps> = ({ exams, activeExamId, onSelectExam }) => {
  return (
    <div className="flex overflow-x-auto pb-2 scrollbar-hide gap-2 md:gap-4 mb-8">
      {exams.map((exam) => (
        <button
          key={exam.id}
          onClick={() => onSelectExam(exam.id)}
          className={`
            px-5 py-2.5 rounded-full text-sm font-medium whitespace-nowrap transition-all duration-200
            ${activeExamId === exam.id 
              ? 'bg-slate-900 text-white shadow-md transform scale-105' 
              : 'bg-white text-slate-600 border border-slate-200 hover:bg-slate-50 hover:border-slate-300'}
          `}
        >
          {exam.title}
        </button>
      ))}
    </div>
  );
};