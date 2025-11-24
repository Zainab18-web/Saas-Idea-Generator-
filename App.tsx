import React, { useState, useEffect, useRef } from 'react';
import { generateTrendingSaaSIdeas } from './services/geminiService';
import { SaaSIdea } from './types';
import IdeaCard from './components/IdeaCard';
import DetailModal from './components/DetailModal';
import LoginScreen from './components/LoginScreen';
import { Sparkles, RefreshCw, Cpu, Search, User, LogOut, Settings, CreditCard, Shield, ChevronDown, Zap, CheckCircle, AlertCircle, Info } from 'lucide-react';

export interface UserProfile {
  name: string;
  email: string;
  type: 'admin' | 'user' | 'guest';
}

interface Toast {
  message: string;
  type: 'success' | 'error' | 'info';
}

const App: React.FC = () => {
  const [user, setUser] = useState<UserProfile | null>(null);
  const [ideas, setIdeas] = useState<SaaSIdea[]>([]);
  const [loading, setLoading] = useState<boolean>(false);
  const [selectedIdea, setSelectedIdea] = useState<SaaSIdea | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [keyword, setKeyword] = useState<string>("");
  const [showProfile, setShowProfile] = useState<boolean>(false);
  const [toast, setToast] = useState<Toast | null>(null);
  const profileRef = useRef<HTMLDivElement>(null);

  const showNotification = (message: string, type: 'success' | 'error' | 'info' = 'success') => {
    setToast({ message, type });
    setTimeout(() => setToast(null), 3000);
  };

  const fetchIdeas = async (searchKeyword?: string) => {
    setLoading(true);
    setError(null);
    try {
      const generatedIdeas = await generateTrendingSaaSIdeas(searchKeyword);
      setIdeas(generatedIdeas);
    } catch (err) {
      setError("Failed to generate ideas. Please check your API configuration or try again.");
      showNotification("Generation failed. Please try again.", "error");
    } finally {
      setLoading(false);
    }
  };

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    if (!keyword.trim()) {
      showNotification("Please enter a keyword first.", "info");
      return;
    }
    fetchIdeas(keyword);
  };

  const handleLogout = () => {
    setUser(null);
    setShowProfile(false);
    setIdeas([]);
    setKeyword("");
    showNotification("Session terminated securely.", "info");
  };

  const handleSettingsClick = () => {
    showNotification("Settings panel is restricted in Demo Mode.", "info");
    setShowProfile(false);
  };

  const handleBillingClick = () => {
    showNotification("Billing portal connection established.", "success");
    // Simulate navigation delay
    setTimeout(() => {
        showNotification("No active invoices found.", "info");
    }, 1500);
    setShowProfile(false);
  };

  // Close profile dropdown when clicking outside
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (profileRef.current && !profileRef.current.contains(event.target as Node)) {
        setShowProfile(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, []);

  // Initial fetch on login
  useEffect(() => {
    if (user && ideas.length === 0) {
        fetchIdeas();
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [user]);

  if (!user) {
    return <LoginScreen onLogin={(profile) => setUser(profile)} />;
  }

  return (
    <div className="min-h-screen bg-[#030712] text-slate-200 selection:bg-cyan-500/30 selection:text-cyan-200 overflow-x-hidden">
      
      {/* Dynamic Background */}
      <div className="fixed inset-0 pointer-events-none z-0">
        <div className="absolute top-[-10%] left-[-10%] w-[50vw] h-[50vw] bg-indigo-600/10 rounded-full blur-[128px] animate-drift"></div>
        <div className="absolute bottom-[-10%] right-[-10%] w-[50vw] h-[50vw] bg-purple-600/10 rounded-full blur-[128px] animate-drift" style={{ animationDelay: '5s'}}></div>
        <div className="absolute top-[20%] right-[20%] w-[20vw] h-[20vw] bg-cyan-600/5 rounded-full blur-[100px] animate-pulse"></div>
        {/* Grid Overlay */}
        <div className="absolute inset-0 bg-[url('https://grainy-gradients.vercel.app/noise.svg')] opacity-20"></div>
      </div>

      {/* Toast Notification */}
      {toast && (
        <div className="fixed bottom-8 right-8 z-[100] animate-float">
            <div className={`flex items-center gap-3 px-6 py-4 rounded-xl border backdrop-blur-xl shadow-2xl ${
                toast.type === 'success' ? 'bg-emerald-950/80 border-emerald-500/30 text-emerald-200' :
                toast.type === 'error' ? 'bg-rose-950/80 border-rose-500/30 text-rose-200' :
                'bg-slate-900/80 border-slate-700 text-slate-200'
            }`}>
                {toast.type === 'success' && <CheckCircle size={20} className="text-emerald-400" />}
                {toast.type === 'error' && <AlertCircle size={20} className="text-rose-400" />}
                {toast.type === 'info' && <Info size={20} className="text-cyan-400" />}
                <span className="font-medium text-sm">{toast.message}</span>
            </div>
        </div>
      )}

      <nav className="fixed top-0 w-full z-40 bg-[#030712]/80 backdrop-blur-md border-b border-white/5 px-6 py-4 flex justify-between items-center">
        <div className="flex items-center gap-2">
            <Cpu className="text-cyan-400" />
            <span className="font-tech font-bold text-white tracking-tight">SaaS Vision <span className="text-purple-500">2025</span></span>
        </div>
        
        <div className="flex items-center gap-6">
            <div className="hidden md:flex items-center gap-2 text-xs font-mono text-slate-500">
                <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse"></span>
                SYSTEM ONLINE
            </div>

            {/* User Profile Section */}
            <div className="relative" ref={profileRef}>
                <button 
                    onClick={() => setShowProfile(!showProfile)}
                    className={`h-10 w-10 md:h-auto md:w-auto md:pl-3 md:pr-4 md:py-1.5 rounded-full md:rounded-xl bg-slate-800/50 border flex items-center gap-3 transition-all duration-300 group ${showProfile ? 'border-cyan-400 shadow-[0_0_15px_rgba(34,211,238,0.3)]' : 'border-slate-700 hover:border-slate-600'}`}
                >
                    <div className={`h-8 w-8 rounded-full flex items-center justify-center text-white text-xs font-bold shadow-lg ${user.type === 'admin' ? 'bg-gradient-to-tr from-indigo-500 to-cyan-500 shadow-indigo-500/20' : user.type === 'guest' ? 'bg-slate-600' : 'bg-gradient-to-tr from-purple-500 to-pink-500'}`}>
                        <User size={14} />
                    </div>
                    <div className="hidden md:block text-left">
                        <p className="text-xs font-bold text-white leading-none">{user.name}</p>
                        <p className="text-[10px] text-slate-400 leading-none mt-1 capitalize">{user.type} Access</p>
                    </div>
                    <ChevronDown size={14} className={`hidden md:block text-slate-400 transition-transform duration-300 ${showProfile ? 'rotate-180' : ''}`} />
                </button>

                {/* Dropdown Menu */}
                {showProfile && (
                    <div className="absolute right-0 top-14 w-72 bg-[#0f172a]/95 backdrop-blur-2xl border border-slate-700 rounded-2xl shadow-2xl shadow-black/50 z-50 animate-float overflow-hidden origin-top-right ring-1 ring-white/10">
                        {/* Header */}
                        <div className="p-5 border-b border-slate-800 relative">
                             <div className="absolute inset-0 bg-gradient-to-r from-indigo-500/10 to-cyan-500/10"></div>
                             <div className="relative flex items-center gap-3">
                                <div className={`h-10 w-10 rounded-full border flex items-center justify-center ${user.type === 'admin' ? 'bg-slate-800 border-slate-700 text-indigo-400' : 'bg-slate-800 border-slate-700 text-slate-300'}`}>
                                    {user.type === 'admin' ? <Shield size={20} /> : <User size={20} />}
                                </div>
                                <div className="overflow-hidden">
                                    <h4 className="text-white font-bold font-tech text-sm truncate">{user.name}</h4>
                                    <p className="text-[10px] text-slate-400 font-mono truncate">{user.email}</p>
                                </div>
                             </div>
                        </div>

                        {/* Status */}
                        <div className="px-5 py-3 bg-slate-900/50 border-b border-slate-800">
                            <div className="flex items-center justify-between">
                                <span className="text-[10px] uppercase font-bold text-slate-500 tracking-wider">Current Plan</span>
                                {user.type === 'guest' ? (
                                   <span className="inline-flex items-center gap-1.5 px-2 py-0.5 rounded text-[10px] font-bold bg-slate-700/50 text-slate-300 border border-slate-600/50">
                                     TRIAL MODE
                                   </span>
                                ) : (
                                  <span className="inline-flex items-center gap-1.5 px-2 py-0.5 rounded text-[10px] font-bold bg-indigo-500/20 text-indigo-300 border border-indigo-500/30">
                                    <Sparkles size={10} /> VISIONARY PRO
                                  </span>
                                )}
                            </div>
                        </div>

                        {/* Actions */}
                        <div className="p-2 space-y-1">
                            {user.type !== 'guest' && (
                              <>
                                <button 
                                    onClick={handleSettingsClick}
                                    className="w-full flex items-center gap-3 px-4 py-2.5 text-sm text-slate-300 hover:bg-slate-800 hover:text-white rounded-lg transition-colors group"
                                >
                                    <Settings size={16} className="text-slate-500 group-hover:text-cyan-400 transition-colors" /> 
                                    <span>Settings</span>
                                </button>
                                <button 
                                    onClick={handleBillingClick}
                                    className="w-full flex items-center gap-3 px-4 py-2.5 text-sm text-slate-300 hover:bg-slate-800 hover:text-white rounded-lg transition-colors group"
                                >
                                    <CreditCard size={16} className="text-slate-500 group-hover:text-cyan-400 transition-colors" /> 
                                    <span>Billing</span>
                                </button>
                              </>
                            )}
                            
                            {user.type === 'guest' && (
                                <button 
                                    onClick={() => showNotification("Upgrade redirecting...", "info")}
                                    className="w-full flex items-center gap-3 px-4 py-2.5 text-sm text-amber-300 hover:bg-amber-950/30 rounded-lg transition-colors group border border-amber-500/20 bg-amber-500/10"
                                >
                                  <Zap size={16} className="text-amber-400" />
                                  <span>Upgrade to Pro</span>
                                </button>
                            )}

                            <div className="h-px bg-slate-800 my-1 mx-2"></div>

                            <button 
                                onClick={handleLogout}
                                className="w-full flex items-center gap-3 px-4 py-2.5 text-sm text-rose-400 hover:bg-rose-950/20 hover:text-rose-300 rounded-lg transition-colors group"
                            >
                                <LogOut size={16} className="text-rose-500/70 group-hover:text-rose-400 transition-colors" /> 
                                <span>{user.type === 'guest' ? 'Exit Demo' : 'Disconnect Session'}</span>
                            </button>
                        </div>
                    </div>
                )}
            </div>
        </div>
      </nav>

      <main className="relative z-10 container mx-auto px-4 pt-32 pb-12 max-w-7xl">
        
        {/* Header Section */}
        <div className="text-center mb-16 space-y-6 animate-float">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-indigo-950/30 border border-indigo-500/30 backdrop-blur-md">
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-cyan-400 opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2 w-2 bg-cyan-500"></span>
            </span>
            <span className="text-[10px] font-bold text-cyan-300 uppercase tracking-widest font-tech">AI-Powered Forecasting // V2.5</span>
          </div>
          
          <h1 className="text-5xl md:text-8xl font-bold tracking-tight text-white font-tech leading-none">
            FUTURE <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 via-indigo-400 to-purple-400">SAAS</span>
          </h1>
          
          <p className="max-w-2xl mx-auto text-lg text-slate-400 font-light">
            Generate white-label ready, mass-market application concepts powered by Gemini 2.5 Flash. 
            <span className="block text-indigo-400 mt-2 font-mono text-sm">NO API KEYS REQUIRED FOR END USERS</span>
          </p>

          {/* Search/Generate Interface */}
          <div className="max-w-xl mx-auto mt-8 relative group z-20">
             <div className="absolute -inset-1 bg-gradient-to-r from-cyan-500 to-purple-600 rounded-2xl blur opacity-25 group-hover:opacity-75 transition duration-1000 group-hover:duration-200"></div>
             <form onSubmit={handleSearch} className="relative flex items-center bg-slate-900 border border-slate-700 rounded-xl overflow-hidden shadow-2xl">
                <div className="pl-4 text-slate-500">
                    <Search size={20} />
                </div>
                <input 
                    type="text" 
                    value={keyword}
                    onChange={(e) => setKeyword(e.target.value)}
                    placeholder="Enter industry (e.g., Healthcare, Real Estate, Fitness)..."
                    className="w-full bg-transparent border-none text-white px-4 py-4 focus:ring-0 placeholder:text-slate-600 font-mono"
                />
                <button 
                    type="submit"
                    disabled={loading}
                    className="bg-indigo-600 hover:bg-indigo-500 text-white px-6 py-4 font-bold font-tech tracking-wide transition-all flex items-center gap-2"
                >
                    {loading ? <RefreshCw className="animate-spin" /> : <Sparkles size={18} />}
                    <span className="hidden sm:inline">GENERATE</span>
                </button>
             </form>
          </div>
        </div>

        {/* Content Area */}
        {error && (
            <div className="max-w-lg mx-auto bg-red-950/30 border border-red-500/30 text-red-200 p-4 rounded-lg text-center mb-8 backdrop-blur-sm">
                {error}
            </div>
        )}

        {loading ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {[...Array(6)].map((_, i) => (
              <div key={i} className="h-96 rounded-2xl bg-slate-800/20 border border-white/5 animate-pulse p-6 flex flex-col gap-4 backdrop-blur-sm">
                <div className="h-4 w-1/4 bg-slate-700/50 rounded"></div>
                <div className="h-8 w-3/4 bg-slate-700/50 rounded"></div>
                <div className="space-y-2">
                    <div className="h-3 w-full bg-slate-700/30 rounded"></div>
                    <div className="h-3 w-5/6 bg-slate-700/30 rounded"></div>
                    <div className="h-3 w-4/6 bg-slate-700/30 rounded"></div>
                </div>
                <div className="mt-auto h-12 w-full bg-slate-800/50 rounded border border-white/5"></div>
              </div>
            ))}
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 perspective-1000">
             {ideas.map((idea, index) => (
               <IdeaCard 
                key={idea.id} 
                idea={idea} 
                index={index}
                onClick={setSelectedIdea}
               />
             ))}
          </div>
        )}

        {/* Empty State */}
        {!loading && ideas.length === 0 && !error && (
            <div className="text-center py-20 text-slate-500">
                <div className="w-20 h-20 mx-auto bg-slate-800/50 rounded-full flex items-center justify-center mb-6 animate-float">
                    <Cpu size={32} className="opacity-50" />
                </div>
                <p className="font-mono text-sm">System Ready. Awaiting Input.</p>
            </div>
        )}

        {/* Footer Metrics Summary */}
        {!loading && ideas.length > 0 && (
          <div className="mt-24 border-t border-slate-800/50 pt-12 grid grid-cols-2 md:grid-cols-4 gap-8 text-center relative">
             <div className="absolute top-0 left-1/2 -translate-x-1/2 -translate-y-1/2 bg-[#030712] px-4 text-slate-600 font-mono text-xs">
                SESSION_METRICS
             </div>
             <div>
                <p className="text-4xl font-bold text-white font-tech">{ideas.length}</p>
                <p className="text-[10px] text-indigo-400 uppercase tracking-widest mt-2 font-mono">Concepts Generated</p>
             </div>
             <div>
                <p className="text-4xl font-bold text-transparent bg-clip-text bg-gradient-to-b from-white to-slate-500 font-tech">2025</p>
                <p className="text-[10px] text-indigo-400 uppercase tracking-widest mt-2 font-mono">Target Horizon</p>
             </div>
             <div>
                <p className="text-4xl font-bold text-white flex items-center justify-center gap-2 font-tech">
                   A+
                </p>
                <p className="text-[10px] text-indigo-400 uppercase tracking-widest mt-2 font-mono">Market Fit Score</p>
             </div>
             <div>
                <p className="text-4xl font-bold text-white font-tech">100%</p>
                <p className="text-[10px] text-indigo-400 uppercase tracking-widest mt-2 font-mono">White Label Ready</p>
             </div>
          </div>
        )}

      </main>

      {/* Modal */}
      <DetailModal 
        idea={selectedIdea} 
        onClose={() => setSelectedIdea(null)} 
        onCopy={() => showNotification("Concept copied to clipboard!", "success")}
      />
    </div>
  );
};

export default App;