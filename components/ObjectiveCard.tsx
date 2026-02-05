import React from 'react';
import { ArrowUpRight, Link as LinkIcon, AlertCircle } from 'lucide-react';
import { LearningObjective } from '../data';
import { getIconForObjective } from '../utils/iconMapper';

interface ObjectiveCardProps {
  objective: LearningObjective;
}

export const ObjectiveCard: React.FC<ObjectiveCardProps> = ({ objective }) => {
  const Icon = getIconForObjective(objective.objective);
  const isValidLink = objective.link && objective.link !== '#' && objective.link !== 'Link';

  const handleClick = (e: React.MouseEvent) => {
    if (!isValidLink) {
      e.preventDefault();
      alert(`The resource link for "${objective.objective}" has not been configured yet.`);
    }
  };

  return (
    <a 
      href={isValidLink ? objective.link : '#'}
      target={isValidLink ? "_blank" : "_self"}
      rel="noopener noreferrer"
      onClick={handleClick}
      className={`
        group relative flex flex-col p-6 rounded-2xl border shadow-sm transition-all duration-300 ease-out h-full
        ${isValidLink 
          ? 'bg-white border-slate-200 hover:shadow-lg hover:border-blue-300 cursor-pointer' 
          : 'bg-slate-50 border-slate-200 cursor-not-allowed hover:bg-slate-100'}
      `}
    >
      <div className="flex items-start justify-between mb-4">
        <div className={`
          p-3 rounded-xl transition-colors duration-300
          ${isValidLink 
            ? 'bg-slate-50 group-hover:bg-blue-50 text-slate-600 group-hover:text-blue-600' 
            : 'bg-slate-200 text-slate-400'}
        `}>
          <Icon size={24} />
        </div>
        <div className={`
          transition-opacity duration-300 transform
          ${isValidLink ? 'opacity-0 group-hover:opacity-100 group-hover:translate-x-0 translate-x-2' : 'opacity-100'}
        `}>
          {isValidLink ? (
            <ArrowUpRight size={20} className="text-blue-400" />
          ) : (
            <div title="Link missing">
              <LinkIcon size={16} className="text-slate-300" />
            </div>
          )}
        </div>
      </div>
      
      <h3 className={`
        text-sm font-medium leading-snug line-clamp-4 flex-grow
        ${isValidLink ? 'text-slate-800 group-hover:text-slate-900' : 'text-slate-500'}
      `}>
        {objective.objective}
      </h3>
      
      <div className="mt-4 pt-4 border-t border-slate-100 flex items-center justify-between">
        <span className={`
          text-xs font-semibold uppercase tracking-wider transition-colors
          ${isValidLink ? 'text-slate-500 group-hover:text-blue-600' : 'text-slate-400'}
        `}>
          {isValidLink ? 'Open Resource' : 'Coming Soon'}
        </span>
      </div>
    </a>
  );
};