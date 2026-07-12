import React, { useState } from 'react';
import { Header } from './components/Header';
import { ExamTabs } from './components/ExamTabs';
import { ObjectiveCard } from './components/ObjectiveCard';
import { courseData } from './data';
import { BookOpen } from 'lucide-react';

const App: React.FC = () => {
  const [activeExamId, setActiveExamId] = useState(courseData[0].id);
  const [searchTerm, setSearchTerm] = useState('');

  // Search Logic
  const activeExam = courseData.find(e => e.id === activeExamId) || courseData[0];
  
  const displayedObjectives = searchTerm.trim() 
    ? courseData.flatMap(exam => exam.objectives).filter(obj => 
        obj.objective.toLowerCase().includes(searchTerm.toLowerCase())
      )
    : activeExam.objectives;

  const pageTitle = searchTerm.trim() 
    ? `Search Results for "${searchTerm}"` 
    : activeExam.title;

  return (
    <div className="min-h-screen bg-slate-50 font-sans text-slate-900 selection:bg-blue-100 selection:text-blue-900">
      <Header searchTerm={searchTerm} onSearch={setSearchTerm} />
      
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
        
        {/* Intro Banner */}
        {!searchTerm && (
          <div className="mb-12 bg-white rounded-3xl p-8 border border-slate-200 shadow-md flex items-start space-x-6">
             <div className="p-3 bg-blue-50 rounded-2xl text-blue-600 hidden sm:block shrink-0">
               <BookOpen size={32} />
             </div>
             <div>
               <h2 className="text-3xl font-extrabold text-slate-800 mb-3">Welcome to your Learning Dashboard</h2>
               <p className="text-lg text-slate-600 leading-relaxed max-w-5xl font-medium">
                 This dashboard provides direct access to your Notebook LM resources for BIOL 2401. 
                 Select an exam module below to view the specific learning objectives and their corresponding study materials.
               </p>
             </div>
          </div>
        )}

        {/* Navigation - Hidden during search */}
        {!searchTerm && (
          <div className="sticky top-32 z-40 bg-slate-50/95 backdrop-blur-sm py-4 -mx-4 px-4 sm:mx-0 sm:px-0">
              <ExamTabs 
                exams={courseData} 
                activeExamId={activeExamId} 
                onSelectExam={setActiveExamId} 
              />
          </div>
        )}

        {/* Content Grid */}
        <div className="animate-in fade-in slide-in-from-bottom-4 duration-500">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between mb-8 gap-4">
            <h3 className="text-4xl font-extrabold text-slate-900 tracking-tight">
              {pageTitle}
            </h3>
            <span className="self-start sm:self-center text-base font-semibold text-slate-500 bg-slate-100 px-4 py-1.5 rounded-full">
              {displayedObjectives.length} {displayedObjectives.length === 1 ? 'Objective' : 'Objectives'}
            </span>
          </div>

          {displayedObjectives.length > 0 ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
              {displayedObjectives.map((objective) => (
                <ObjectiveCard key={objective.id} objective={objective} />
              ))}
            </div>
          ) : (
            <div className="text-center py-20">
              <p className="text-xl text-slate-500 font-medium">No learning objectives found matching your search.</p>
              <button 
                onClick={() => setSearchTerm('')}
                className="mt-6 text-lg text-blue-600 hover:text-blue-800 font-bold underline decoration-2 underline-offset-4"
              >
                Clear Search
              </button>
            </div>
          )}
        </div>

        {/* Footer */}
        <footer className="mt-24 border-t border-slate-200 pt-12 pb-16 flex flex-col items-center justify-center text-slate-500">
          <div className="flex flex-col items-center space-y-4 mb-6">
            <div className="h-20 w-20 rounded-full border-2 border-slate-200 shadow-md overflow-hidden bg-slate-100 flex items-center justify-center transition-transform hover:scale-105 duration-300">
              <img 
                src="/VHGM%20pic%20foto.PNG" 
                alt="Dr. Victor Garcia Martinez" 
                className="h-full w-full object-cover object-center"
              />
            </div>
            <div className="text-center">
              <p className="text-base font-bold text-slate-700">
                Built by{' '}
                <a 
                  href="https://48hours.live" 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="text-blue-600 hover:text-blue-800 transition-colors underline decoration-2 underline-offset-4 font-extrabold"
                >
                  Dr. Victor Garcia M @48hours.live
                </a>
              </p>
            </div>
          </div>
          <p className="font-medium text-xs text-slate-400">&copy; {new Date().getFullYear()} BIOL 2401 Course Materials. All rights reserved.</p>
        </footer>
      </main>
    </div>
  );
};

export default App;