import React from 'react';
import { SaaSIdea, DifficultyLevel } from '../types';
import { ArrowRight, Layers, Target, Lock, Database } from 'lucide-react';

interface IdeaCardProps {
  idea: SaaSIdea;
  onClick: (idea: SaaSIdea) => void;
  index: number;
}

const IdeaCard: React.FC<IdeaCardProps> = ({ idea, onClick, index }) => {
  const difficultyColor = {
    [DifficultyLevel.Easy]: 'text-emerald-400 border-emerald-500/30 bg-emerald-500/10',
    [DifficultyLevel.Medium]: 'text-amber-400 border-amber-500/30 bg-amber-500/10',
    [DifficultyLevel.Hard]: 'text-rose-400 border-rose-500/30 bg-rose-500/10',
  };

  return (
    <div 
      onClick={() => onClick(idea)}
      className="group relative h-full animate-float hover:z-30"
      style={{ animationDelay: `${index * 0.2}s` }}
    >
      {/* Glow Effect behind card */}
      <div className="absolute -inset-0.5 bg-gradient-to-r from-cyan-500 to-purple-600 rounded-2xl opacity-0 group-hover:opacity-30 blur transition duration-500"></div>
      
      <div className="relative h-full glass-panel rounded-2xl p-6 transition-all duration-300 flex flex-col justify-between">
        <div>
          {/* Header Badge Row */}
          <div className="flex justify-between items-start mb-5">
            <span className={`px-3 py-1 rounded-full text-[10px] uppercase tracking-wider font-bold border ${difficultyColor[idea.difficulty]}`}>
              {idea.difficulty} Build
            </span>
            <div className="flex items-center gap-2">
                 <span className="h-1.5 w-1.5 rounded-full bg-cyan-400 animate-pulse"></span>
                 <span className="text-slate-400 text-xs font-mono uppercase">
                  {idea.marketSize}
                </span>
            </div>
           
          </div>
          
          <h3 className="text-2xl font-bold text-white mb-2 font-tech group-hover:text-cyan-400 transition-colors">
            {idea.title}
          </h3>
          <p className="text-indigo-300 text-sm font-medium mb-4">{idea.tagline}</p>
          
          <div className="w-full h-px bg-slate-700/50 mb-4"></div>

          <p className="text-slate-400 text-sm mb-6 leading-relaxed line-clamp-3">
            {idea.description}
          </p>

          <div className="flex flex-wrap gap-2 mb-4">
            {/* White Label Tag with Tooltip */}
            <div className="relative group/tooltip z-20">
              <span className="inline-flex items-center gap-1.5 text-xs font-mono text-slate-300 bg-slate-800/80 px-2.5 py-1.5 rounded-lg border border-slate-700/50 cursor-help hover:border-purple-500/50 hover:text-white transition-colors">
                <Layers size={12} className="text-purple-400" /> White Label
              </span>
              
              {/* Tooltip Popup */}
              <div className="absolute bottom-full left-0 mb-3 w-64 p-3 bg-[#0f172a] border border-purple-500/30 rounded-xl shadow-2xl shadow-purple-900/20 opacity-0 invisible group-hover/tooltip:opacity-100 group-hover/tooltip:visible transition-all duration-300 z-50 pointer-events-none transform translate-y-2 group-hover/tooltip:translate-y-0">
                  <div className="flex items-center gap-2 mb-2 border-b border-white/5 pb-2">
                      <Layers size={12} className="text-purple-400" />
                      <span className="text-[10px] font-bold text-white uppercase tracking-wider">Strategy Insight</span>
                  </div>
                  <p className="text-slate-400 text-[11px] leading-relaxed">
                      {idea.whiteLabelStrategy.length > 100 
                          ? `${idea.whiteLabelStrategy.substring(0, 100)}...` 
                          : idea.whiteLabelStrategy}
                  </p>
                  {/* Arrow */}
                  <div className="absolute -bottom-1 left-4 w-2 h-2 bg-[#0f172a] border-r border-b border-purple-500/30 transform rotate-45"></div>
              </div>
            </div>

            {idea.whiteLabelStrategy.includes("Agency") && (
               <span className="inline-flex items-center gap-1.5 text-xs font-mono text-slate-300 bg-slate-800/80 px-2.5 py-1.5 rounded-lg border border-slate-700/50">
               <Lock size={12} className="text-amber-400" /> Agency Mode
             </span>
            )}
            <span className="inline-flex items-center gap-1.5 text-xs font-mono text-slate-300 bg-slate-800/80 px-2.5 py-1.5 rounded-lg border border-slate-700/50">
               <Database size={12} className="text-cyan-400" /> No-Code
             </span>
          </div>
        </div>

        <div className="flex items-center justify-between mt-4 pt-4 border-t border-slate-700/50">
           <span className="text-xs text-slate-500 font-mono">ID: {idea.id.slice(0,8)}...</span>
           <div className="flex items-center text-cyan-400 text-xs font-bold uppercase tracking-wider group-hover:translate-x-1 transition-transform">
            Execute Strategy <ArrowRight size={14} className="ml-2" />
          </div>
        </div>
      </div>
    </div>
  );
};

export default IdeaCard;