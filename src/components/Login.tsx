import React from 'react';
import { 
  Lock, 
  User, 
  ShieldCheck, 
  ChevronRight, 
  LogIn,
  Info
} from 'lucide-react';

interface LoginProps {
  onLogin: () => void;
}

export const Login: React.FC<LoginProps> = ({ onLogin }) => {
  return (
    <div className="min-h-screen bg-neutral-100 technical-grid flex items-center justify-center p-6">
      <div className="w-full max-w-md">
        <div className="bg-white rounded-2xl shadow-2xl border border-neutral-200 overflow-hidden">
          <div className="bg-neutral-900 p-8 text-white relative overflow-hidden">
            <div className="absolute top-0 right-0 w-32 h-32 bg-[#0d631b]/20 rounded-full blur-2xl -mr-16 -mt-16"></div>
            <div className="relative z-10">
              <h1 className="text-2xl font-headline font-bold tracking-tight">CeresAnalytics</h1>
              <p className="text-[10px] text-[#88d982] font-bold uppercase tracking-[0.2em] mt-1">Autonomous Network Access</p>
            </div>
          </div>
          
          <div className="p-8 space-y-6">
            <div className="space-y-2">
              <label className="text-[10px] font-bold text-neutral-400 uppercase tracking-wider">Operator ID</label>
              <div className="relative">
                <User className="absolute left-3 top-1/2 -translate-y-1/2 text-neutral-400 w-4 h-4" />
                <input 
                  className="w-full pl-10 pr-4 py-3 bg-neutral-50 border border-neutral-100 rounded-lg text-sm focus:ring-1 focus:ring-[#0d631b] transition-all" 
                  placeholder="Enter your ID" 
                  type="text" 
                />
              </div>
            </div>

            <div className="space-y-2">
              <div className="flex justify-between items-center">
                <label className="text-[10px] font-bold text-neutral-400 uppercase tracking-wider">Access Token</label>
                <button className="text-[10px] font-bold text-[#0d631b] uppercase hover:underline">Forgot?</button>
              </div>
              <div className="relative">
                <Lock className="absolute left-3 top-1/2 -translate-y-1/2 text-neutral-400 w-4 h-4" />
                <input 
                  className="w-full pl-10 pr-4 py-3 bg-neutral-50 border border-neutral-100 rounded-lg text-sm focus:ring-1 focus:ring-[#0d631b] transition-all" 
                  placeholder="••••••••" 
                  type="password" 
                />
              </div>
            </div>

            <div className="flex items-center gap-2 py-2">
              <input 
                className="w-4 h-4 rounded border-neutral-300 text-[#0d631b] focus:ring-[#0d631b]" 
                id="remember" 
                type="checkbox" 
              />
              <label className="text-xs text-neutral-500" htmlFor="remember">Keep session active for 24h</label>
            </div>

            <button 
              onClick={onLogin}
              className="w-full flex items-center justify-center gap-2 py-4 bg-[#0d631b] text-white font-bold rounded-xl shadow-lg shadow-green-900/20 hover:opacity-90 transition-all active:scale-[0.98]"
            >
              <LogIn className="w-5 h-5" />
              Authorize Access
            </button>

            <div className="pt-6 border-t border-neutral-100">
              <div className="flex items-center gap-3 p-4 bg-neutral-50 rounded-lg border border-neutral-100">
                <ShieldCheck className="w-5 h-5 text-[#0d631b]" />
                <div className="flex-grow">
                  <p className="text-[10px] font-bold text-[#1a1c1c] uppercase tracking-tighter">Secure Environment</p>
                  <p className="text-[10px] text-neutral-500">End-to-end encrypted connection</p>
                </div>
                <Info className="w-4 h-4 text-neutral-300" />
              </div>
            </div>
          </div>
        </div>
        
        <div className="mt-8 flex justify-between items-center px-4">
          <p className="text-[10px] text-neutral-400 font-bold uppercase tracking-widest">v2.4.1-stable</p>
          <div className="flex gap-4">
            <button className="text-[10px] text-neutral-400 font-bold uppercase hover:text-neutral-600">Privacy</button>
            <button className="text-[10px] text-neutral-400 font-bold uppercase hover:text-neutral-600">Terms</button>
          </div>
        </div>
      </div>
    </div>
  );
};
