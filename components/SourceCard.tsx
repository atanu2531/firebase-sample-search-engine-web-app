import React from 'react';
import { Source } from '../types';
import { ExternalLinkIcon } from './Icons';

interface SourceCardProps {
  source: Source;
  index: number;
}

export const SourceCard: React.FC<SourceCardProps> = ({ source, index }) => {
  return (
    <a 
      href={source.url} 
      target="_blank" 
      rel="noopener noreferrer"
      className="flex flex-col p-3 rounded-lg bg-slate-900 border border-slate-800 hover:border-indigo-500/50 hover:bg-slate-800/80 transition-all duration-200 group min-w-[160px] max-w-[200px] h-full"
    >
      <div className="flex items-center gap-2 mb-2">
        <div className="w-5 h-5 rounded-full overflow-hidden bg-slate-800 shrink-0">
            <img 
                src={`https://www.google.com/s2/favicons?domain=${source.domain}&sz=32`} 
                alt="favicon" 
                className="w-full h-full object-cover opacity-80 group-hover:opacity-100 transition-opacity"
                onError={(e) => { (e.target as HTMLImageElement).style.display = 'none' }}
            />
        </div>
        <span className="text-xs text-slate-400 font-medium truncate">{source.domain}</span>
      </div>
      <h4 className="text-sm text-slate-200 font-medium line-clamp-2 leading-tight group-hover:text-indigo-300 transition-colors mb-2">
        {source.title}
      </h4>
      <div className="mt-auto pt-2 flex items-center justify-between text-[10px] text-slate-500 uppercase tracking-wider">
        <span>Source {index + 1}</span>
        <ExternalLinkIcon className="w-3 h-3 opacity-0 group-hover:opacity-100 transition-opacity" />
      </div>
    </a>
  );
};