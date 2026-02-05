import React from 'react';
import { Search } from 'lucide-react';

interface HeaderProps {
  searchTerm: string;
  onSearch: (term: string) => void;
}

export const Header: React.FC<HeaderProps> = ({ searchTerm, onSearch }) => {
  return (
    <header className="sticky top-0 z-50 bg-white/90 backdrop-blur-md border-b border-slate-200 shadow-sm">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 flex flex-col md:flex-row items-center justify-between gap-4 md:gap-8">
        <div className="flex items-center space-x-4 cursor-pointer w-full md:w-auto" onClick={() => onSearch('')}>
          <div className="h-16 w-16 flex-shrink-0 overflow-hidden rounded-full border-2 border-slate-200 bg-slate-100 flex items-center justify-center">
            <img 
              src="https://upload.wikimedia.org/wikipedia/commons/thumb/2/22/Da_Vinci_Vitruve_Luc_Viatour.jpg/240px-Da_Vinci_Vitruve_Luc_Viatour.jpg" 
              alt="Vitruvian Man" 
              className="h-20 w-20 object-cover object-top opacity-90"
            />
          </div>
          <div className="flex flex-col">
            <h1 className="text-3xl font-extrabold text-slate-900 leading-tight">BIOL 2401</h1>
            <p className="text-lg font-bold text-slate-700 leading-tight">Anatomy and Physiology NOTEBOOK LM Dashboard</p>
            <p className="text-sm font-medium text-slate-500 italic mt-1">by Dr. Victor Garcia Martinez</p>
          </div>
        </div>
        
        <div className="flex items-center w-full md:w-auto">
          <div className="relative group w-full">
            <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
              <Search className="h-6 w-6 text-slate-400" />
            </div>
            <input
              type="text"
              value={searchTerm}
              onChange={(e) => onSearch(e.target.value)}
              placeholder="Search topics..."
              className="block w-full md:w-80 pl-12 pr-4 py-3 border-2 border-slate-200 rounded-full leading-5 bg-slate-50 text-slate-900 placeholder-slate-400 focus:outline-none focus:bg-white focus:ring-2 focus:ring-slate-400 focus:border-transparent text-lg transition-all shadow-sm"
            />
          </div>
        </div>
      </div>
    </header>
  );
};