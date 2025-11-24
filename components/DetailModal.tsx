import React from 'react';
import { SaaSIdea } from '../types';
import MetricsChart from './MetricsChart';
import { X, CheckCircle, Code, Briefcase, Zap, Cpu, TrendingUp, Copy } from 'lucide-react';

interface DetailModalProps {
  idea: SaaSIdea | null;
  onClose: () => void;
  onCopy: () => void;
}

const DetailModal: React.FC<DetailModalProps> = ({ idea, onClose, onCopy }) => {
  if (!idea) return null;

  const handleCopyContent = async () => {
    const content = `
SaaS Concept: ${idea.title}
Tagline: ${idea.tagline}

Description:
${idea.description}

Target Audience: ${idea.targetAudience}

White Label Strategy:
${idea.whiteLabelStrategy}

Key Features:
${idea.keyFeatures.map(f => `- ${f}`).join('\n')}

Tech Stack:
${idea.techStackRecommendation.join(', ')}
    `.trim();

    try {
        await navigator.clipboard.writeText(content);
        onCopy();
    } catch (err) {
        console.error("Failed to copy", err);
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      {/* Backdrop */}
      <div 
        className="absolute inset-0 bg-[#030712]/90 backdrop-blur-md"
        onClick={onClose}
      />
      
      {/* Modal Content - Floating Effect */}
      <div className="relative bg-slate-900/40 backdrop-blur-xl border border-white/10 w-full max-w-5xl max-h-[90vh] overflow-y-auto rounded-3xl shadow-2xl shadow-indigo-500/20 animate-float-delayed">
        
        {/* Header with gradient underline */}
        <div className="sticky top-0 bg-slate-900/95 backdrop-blur z-20 border-b border-slate-800 p-6 md:p-8 flex justify-between items-start">
          <div className="bg-gradient-to-r from-cyan-500 via-purple-500 to-indigo-500 h-[1px] absolute bottom-0 left-0 right-0 opacity-50"></div>
          <div>
            <div className="flex items-center gap-3 mb-2">
                <span className="px-2 py-0.5 rounded text-[10px] font-mono border border-cyan-500/30 text-cyan-400 bg-cyan-950/30">PROJECT_2025</span>
                <span className="h-1 w-1 rounded-full bg-slate-500"></span>
                <span className="text-slate-400 text-xs font-mono">{idea.id}</span>
            </div>
            <h2 className="text-3xl md:text-4xl font-bold text-white font-tech tracking-tight">{idea.title}</h2>
            <p className="text-indigo-400 font-medium text-lg mt-1 font-mono">{idea.tagline}</p>
          </div>
          <div className="flex items-center gap-2">
            <button 
                onClick={handleCopyContent}
                className="p-3 bg-slate-800 hover:bg-slate-700 hover:text-cyan-400 rounded-xl transition-colors text-slate-400 border border-slate-700 flex items-center gap-2 group"
                title="Copy Concept to Clipboard"
            >
                <Copy size={20} className="group-hover:scale-110 transition-transform" />
                <span className="hidden md:inline text-xs font-bold uppercase">Copy</span>
            </button>
            <button 
                onClick={onClose}
                className="p-3 bg-slate-800 hover:bg-slate-700 rounded-xl transition-colors text-slate-400 hover:text-white border border-slate-700"
            >
                <X size={20} />
            </button>
          </div>
        </div>

        <div className="p-6 md:p-8 grid grid-cols-1 lg:grid-cols-12 gap-8">
          
          {/* Main Content Column */}
          <div className="lg:col-span-8 space-y-8">
            
            <section>
              <h3 className="flex items-center gap-2 text-xl font-bold text-white mb-4 font-tech">
                <Briefcase className="text-cyan-400" size={24} /> The Concept
              </h3>
              <div className="p-6 bg-slate-800/40 rounded-2xl border border-slate-700/50">
                <p className="text-slate-300 leading-relaxed text-lg">
                    {idea.description}
                </p>
              </div>
            </section>

            <section className="relative overflow-hidden group">
              <div className="absolute inset-0 bg-gradient-to-r from-indigo-900/20 to-purple-900/20 opacity-50"></div>
              <div className="relative bg-slate-800/30 rounded-2xl p-6 border border-indigo-500/30">
                <h3 className="flex items-center gap-2 text-lg font-bold text-white mb-4 font-tech">
                  <Zap className="text-yellow-400" size={20} /> White Label Strategy
                </h3>
                <p className="text-slate-300 mb-6">
                  {idea.whiteLabelStrategy}
                </p>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
                  <div className="bg-slate-900/50 border border-slate-700 text-indigo-300 px-4 py-3 rounded-xl text-sm font-medium flex items-center gap-2">
                    <div className="w-2 h-2 rounded-full bg-indigo-500"></div> Rebrandable UI
                  </div>
                  <div className="bg-slate-900/50 border border-slate-700 text-indigo-300 px-4 py-3 rounded-xl text-sm font-medium flex items-center gap-2">
                    <div className="w-2 h-2 rounded-full bg-indigo-500"></div> Custom Domain
                  </div>
                  <div className="bg-slate-900/50 border border-slate-700 text-indigo-300 px-4 py-3 rounded-xl text-sm font-medium flex items-center gap-2">
                     <div className="w-2 h-2 rounded-full bg-indigo-500"></div> Agency Portal
                  </div>
                </div>
              </div>
            </section>

            <section>
              <h3 className="text-lg font-bold text-white mb-4 font-tech">Key Feature Set</h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {idea.keyFeatures.map((feature, idx) => (
                  <div key={idx} className="flex items-start gap-3 p-4 bg-slate-800/20 rounded-xl border border-slate-800 hover:border-slate-600 transition-colors">
                    <CheckCircle className="text-emerald-500 mt-0.5 shrink-0" size={18} />
                    <span className="text-slate-300 text-sm">{feature}</span>
                  </div>
                ))}
              </div>
            </section>
          </div>

          {/* Sidebar Column */}
          <div className="lg:col-span-4 space-y-6">
            <div className="glass-panel rounded-2xl p-6">
              <h3 className="flex items-center gap-2 text-sm font-bold text-slate-400 uppercase tracking-wider mb-4 font-tech">
                <TrendingUp size={16} /> Market Viability
              </h3>
              <MetricsChart metrics={idea.metrics} />
              <div className="text-center mt-4 pt-4 border-t border-slate-700/50">
                 <span className="text-xs font-mono text-cyan-400 bg-cyan-950/50 px-3 py-1 rounded-full border border-cyan-500/20">
                    AI PREDICTION CONFIDENCE: 98%
                 </span>
              </div>
            </div>

            <div className="glass-panel rounded-2xl p-6">
              <h3 className="flex items-center gap-2 text-sm font-bold text-slate-400 uppercase tracking-wider mb-4 font-tech">
                <Code size={16} /> Recommended Stack
              </h3>
              <div className="flex flex-wrap gap-2">
                {idea.techStackRecommendation.map((tech, idx) => (
                  <span key={idx} className="bg-slate-950 text-slate-300 border border-slate-800 px-3 py-2 rounded-lg text-xs font-mono flex items-center gap-2">
                    <Cpu size={10} className="text-purple-500"/> {tech}
                  </span>
                ))}
              </div>
            </div>

            <div className="bg-gradient-to-br from-indigo-600 to-purple-700 rounded-2xl p-6 shadow-lg shadow-indigo-500/20 text-white">
              <h3 className="text-xs font-bold text-indigo-200 uppercase tracking-wider mb-2 font-tech">Target Audience</h3>
              <p className="italic text-lg font-medium leading-snug">"{idea.targetAudience}"</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default DetailModal;