import React, { useState } from 'react';
import { Fingerprint, Scan, ShieldCheck, ArrowRight, Cpu, UserPlus, LogIn, User, AlertTriangle } from 'lucide-react';
import { UserProfile } from '../App';

interface LoginScreenProps {
  onLogin: (profile: UserProfile) => void;
}

const LoginScreen: React.FC<LoginScreenProps> = ({ onLogin }) => {
  const [loading, setLoading] = useState(false);
  const [step, setStep] = useState<'auth' | 'verify'>('auth');
  const [mode, setMode] = useState<'login' | 'register'>('login');
  const [error, setError] = useState<string | null>(null);
  
  // Form State
  const [formData, setFormData] = useState({
    name: 'Admin User',
    email: 'admin@saas2025.vision',
    password: 'password123'
  });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
    if (error) setError(null);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);

    // Basic Validation
    if (!formData.email || !formData.password) {
        setError("All fields are required for secure access.");
        return;
    }
    if (mode === 'register' && !formData.name) {
        setError("Identity Name required for new protocols.");
        return;
    }
    if (formData.password.length < 6) {
        setError("Passcode must be at least 6 characters.");
        return;
    }

    setLoading(true);
    // Simulate auth delay
    setTimeout(() => {
        setStep('verify');
        setTimeout(() => {
            const profile: UserProfile = {
                name: mode === 'login' ? 'Verified User' : formData.name,
                email: formData.email,
                type: formData.email.includes('admin') ? 'admin' : 'user'
            };
            onLogin(profile);
        }, 1500);
    }, 1500);
  };

  const handleGuestAccess = () => {
    setLoading(true);
    setTimeout(() => {
        setStep('verify');
        setTimeout(() => {
            onLogin({
                name: 'Guest User',
                email: 'guest@temp.session',
                type: 'guest'
            });
        }, 1200);
    }, 800);
  };

  const toggleMode = () => {
    setMode(mode === 'login' ? 'register' : 'login');
    setError(null);
    // Reset defaults for demo purposes when switching
    if (mode === 'login') {
        setFormData({ name: '', email: '', password: '' });
    } else {
        setFormData({ name: 'Admin User', email: 'admin@saas2025.vision', password: 'password123' });
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-[#030712] overflow-hidden">
      {/* Background Ambience */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-indigo-600/20 rounded-full blur-[100px] animate-drift"></div>
        <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-cyan-600/10 rounded-full blur-[100px] animate-drift" style={{ animationDelay: '-5s' }}></div>
      </div>

      {/* Main Card */}
      <div className="relative z-10 w-full max-w-md p-4">
        <div className="absolute inset-0 bg-gradient-to-r from-indigo-500 via-purple-500 to-cyan-500 rounded-2xl blur opacity-30 animate-pulse"></div>
        
        <div className="relative bg-slate-900/80 backdrop-blur-xl border border-white/10 rounded-2xl p-8 shadow-2xl">
          <div className="flex justify-center mb-6">
            <div className="h-16 w-16 bg-gradient-to-br from-indigo-500 to-cyan-500 rounded-xl flex items-center justify-center shadow-lg shadow-indigo-500/30 animate-float">
              <Cpu className="text-white h-8 w-8" />
            </div>
          </div>

          <div className="text-center mb-8">
            <h1 className="text-2xl font-bold text-white font-tech tracking-tight mb-2">SaaS Vision 2025</h1>
            <p className="text-slate-400 text-xs uppercase tracking-widest">Secure Access Terminal</p>
          </div>

          {step === 'auth' ? (
            <div className="space-y-6">
               {/* Toggle Tabs */}
               <div className="flex p-1 bg-slate-950/80 rounded-lg border border-slate-800">
                  <button 
                    onClick={() => setMode('login')}
                    className={`flex-1 flex items-center justify-center gap-2 py-2 rounded-md text-xs font-bold uppercase tracking-wider transition-all ${mode === 'login' ? 'bg-slate-800 text-white shadow-sm' : 'text-slate-500 hover:text-slate-300'}`}
                  >
                    <LogIn size={14} /> Login
                  </button>
                  <button 
                    onClick={() => setMode('register')}
                    className={`flex-1 flex items-center justify-center gap-2 py-2 rounded-md text-xs font-bold uppercase tracking-wider transition-all ${mode === 'register' ? 'bg-indigo-600 text-white shadow-sm' : 'text-slate-500 hover:text-slate-300'}`}
                  >
                    <UserPlus size={14} /> Sign Up
                  </button>
               </div>
               
               {error && (
                   <div className="bg-red-500/10 border border-red-500/30 text-red-200 px-4 py-2 rounded-lg text-xs flex items-center gap-2 animate-bounce">
                       <AlertTriangle size={14} /> {error}
                   </div>
               )}

              <form onSubmit={handleSubmit} className="space-y-4">
                {mode === 'register' && (
                    <div className="space-y-1">
                        <label className="text-[10px] uppercase tracking-wider text-slate-500 font-semibold ml-1">Full Name</label>
                        <div className="relative group">
                            <input 
                                type="text" 
                                name="name"
                                required
                                value={formData.name}
                                onChange={handleChange}
                                placeholder="Enter your full name"
                                className="w-full bg-slate-950/50 border border-slate-700 rounded-lg px-4 py-3 text-white focus:outline-none focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500 transition-all font-mono text-sm"
                            />
                            <div className="absolute right-3 top-3 text-slate-600 group-focus-within:text-indigo-400">
                                <User size={18} />
                            </div>
                        </div>
                    </div>
                )}

                <div className="space-y-1">
                  <label className="text-[10px] uppercase tracking-wider text-slate-500 font-semibold ml-1">Identity Key (Email)</label>
                  <div className="relative group">
                    <input 
                      type="email" 
                      name="email"
                      required
                      value={formData.email}
                      onChange={handleChange}
                      placeholder="user@example.com"
                      className="w-full bg-slate-950/50 border border-slate-700 rounded-lg px-4 py-3 text-white focus:outline-none focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500 transition-all font-mono text-sm"
                    />
                    <div className="absolute right-3 top-3 text-slate-600 group-focus-within:text-indigo-400">
                      <Fingerprint size={18} />
                    </div>
                  </div>
                </div>

                <div className="space-y-1">
                  <label className="text-[10px] uppercase tracking-wider text-slate-500 font-semibold ml-1">Passcode</label>
                  <div className="relative group">
                    <input 
                      type="password" 
                      name="password"
                      required
                      value={formData.password}
                      onChange={handleChange}
                      placeholder="••••••••"
                      className="w-full bg-slate-950/50 border border-slate-700 rounded-lg px-4 py-3 text-white focus:outline-none focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500 transition-all font-mono text-sm"
                    />
                    <div className="absolute right-3 top-3 text-slate-600 group-focus-within:text-indigo-400">
                      <ShieldCheck size={18} />
                    </div>
                  </div>
                </div>

                <button 
                  type="submit"
                  disabled={loading}
                  className={`w-full font-bold py-3 px-4 rounded-lg shadow-lg flex items-center justify-center gap-2 transition-all transform hover:scale-[1.02] active:scale-[0.98] ${mode === 'login' ? 'bg-gradient-to-r from-indigo-600 to-cyan-600 hover:from-indigo-500 hover:to-cyan-500 text-white' : 'bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-500 hover:to-pink-500 text-white'}`}
                >
                  {loading ? (
                      <span className="flex items-center gap-2">
                          <span className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin"></span>
                          Processing...
                      </span>
                  ) : (
                      <>
                          {mode === 'login' ? 'Initialize Session' : 'Create Account'} <ArrowRight size={18} />
                      </>
                  )}
                </button>
              </form>

              <div className="relative">
                 <div className="absolute inset-0 flex items-center">
                    <div className="w-full border-t border-slate-800"></div>
                 </div>
                 <div className="relative flex justify-center text-xs uppercase">
                    <span className="bg-[#0b1221] px-2 text-slate-600">Or Access As Visitor</span>
                 </div>
              </div>

              <button 
                type="button"
                onClick={handleGuestAccess}
                disabled={loading}
                className="w-full bg-slate-800/50 hover:bg-slate-800 text-slate-400 hover:text-white font-mono text-sm py-2.5 px-4 rounded-lg border border-slate-700 transition-colors flex items-center justify-center gap-2"
              >
                Continue as Guest
              </button>

            </div>
          ) : (
            <div className="text-center py-8 space-y-4">
                <div className="relative mx-auto w-20 h-20">
                    <div className="absolute inset-0 rounded-full border-2 border-indigo-500/30 animate-ping"></div>
                    <div className="absolute inset-0 rounded-full border-2 border-cyan-400 border-t-transparent animate-spin"></div>
                    <div className="absolute inset-0 flex items-center justify-center">
                        <Scan className="text-white w-8 h-8 animate-pulse" />
                    </div>
                </div>
                <h3 className="text-xl font-tech text-white">
                    {mode === 'login' ? 'Verifying Credentials...' : 'Registering Account...'}
                </h3>
                <p className="text-indigo-400 text-sm font-mono">Access Granted. Loading Dashboard.</p>
            </div>
          )}
        </div>
        
        <div className="mt-6 text-center">
            <p className="text-slate-600 text-[10px] font-mono">ENCRYPTED CONNECTION // PROTOCOL V.2025</p>
        </div>
      </div>
    </div>
  );
};

export default LoginScreen;