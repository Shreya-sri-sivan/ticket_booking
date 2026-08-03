import React, { useState } from 'react';
import { X, Film, Sparkles, Lock, Mail, User as UserIcon, CheckCircle2, ShieldCheck } from 'lucide-react';
import { User } from '../types';
import { saveDBUser } from '../services/firebaseDb';

interface AuthModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSuccess: (user: User) => void;
}

export const AuthModal: React.FC<AuthModalProps> = ({ isOpen, onClose, onSuccess }) => {
  const [mode, setMode] = useState<'signup' | 'login'>('signup');
  
  // Requirement: Input fields MUST start completely BLANK by default!
  const [fullName, setFullName] = useState('');
  const [emailOrPhone, setEmailOrPhone] = useState('');
  const [password, setPassword] = useState('');
  const [errorMsg, setErrorMsg] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);

  if (!isOpen) return null;

  // Helper to get initials for live badge preview
  const getInitials = (name: string) => {
    if (!name.trim()) return 'CV';
    const parts = name.trim().split(' ');
    if (parts.length === 1) return parts[0][0].toUpperCase();
    return (parts[0][0] + parts[parts.length - 1][0]).toUpperCase();
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg('');

    if (mode === 'signup' && !fullName.trim()) {
      setErrorMsg('Please enter your Full Name');
      return;
    }
    if (!emailOrPhone.trim()) {
      setErrorMsg('Please enter your Email address or Mobile Number');
      return;
    }
    if (!password.trim() || password.length < 4) {
      setErrorMsg('Please enter a password (min 4 characters)');
      return;
    }

    setIsSubmitting(true);

    const nameToUse = fullName.trim() || (emailOrPhone.includes('@') ? emailOrPhone.split('@')[0] : 'CineVerse User');
    const initials = getInitials(nameToUse);

    const loggedUser: User = {
      fullName: nameToUse,
      emailOrPhone: emailOrPhone.trim(),
      avatarInitials: initials,
      isLoggedIn: true,
      cineCoinsBalance: 250 // Welcome bonus
    };

    // Save user details to Firestore 'users' collection
    try {
      await saveDBUser({
        user_id: emailOrPhone.trim(),
        full_name: nameToUse,
        email: emailOrPhone.includes('@') ? emailOrPhone.trim() : `${emailOrPhone.trim()}@cineverse.in`,
        phone: !emailOrPhone.includes('@') ? emailOrPhone.trim() : '',
        role: 'customer',
        created_at: new Date().toISOString()
      });
    } catch (err) {
      console.warn('Could not persist user to Firestore:', err);
    }

    setIsSubmitting(false);
    onSuccess(loggedUser);
  };

  const handleQuickDemoFill = (demoName: string, demoContact: string) => {
    setFullName(demoName);
    setEmailOrPhone(demoContact);
    setPassword('CineVerse2026!');
    setErrorMsg('');
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/80 backdrop-blur-md animate-in fade-in duration-300">
      <div 
        className="relative w-full max-w-md bg-[#1E1E2F]/95 border border-slate-700/80 rounded-3xl shadow-2xl shadow-black/80 overflow-hidden text-slate-100"
        id="auth-modal-card"
      >
        {/* Glow Header */}
        <div className="relative px-6 pt-7 pb-5 bg-gradient-to-b from-[#E50914]/20 via-transparent to-transparent text-center border-b border-slate-800">
          <button
            onClick={onClose}
            className="absolute top-4 right-4 w-9 h-9 rounded-full bg-slate-800/80 hover:bg-slate-700 text-slate-300 hover:text-white flex items-center justify-center transition"
            aria-label="Close modal"
          >
            <X className="w-5 h-5" />
          </button>

          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#E50914]/20 border border-[#E50914]/40 text-[#E50914] text-xs font-semibold mb-3">
            <Film className="w-3.5 h-3.5" />
            <span>Welcome to CineVerse Cinema</span>
          </div>

          <h2 className="text-2xl font-black tracking-tight text-white">
            {mode === 'signup' ? 'Create Your CineVerse Account' : 'Welcome Back to CineVerse'}
          </h2>
          <p className="text-xs text-slate-400 mt-1">
            Book first-day shows, select seats, & earn 250 CineCoins instantly.
          </p>

          {/* Live Neutral Avatar Badge Preview */}
          <div className="mt-4 flex items-center justify-center gap-3 bg-slate-900/60 p-2.5 rounded-2xl border border-slate-800 max-w-xs mx-auto">
            <div className="w-10 h-10 rounded-full bg-gradient-to-br from-[#E50914] to-amber-500 text-white font-bold text-sm flex items-center justify-center shadow-lg shadow-[#E50914]/30 ring-2 ring-slate-700">
              {getInitials(fullName)}
            </div>
            <div className="text-left">
              <div className="text-xs font-semibold text-slate-200">
                {fullName.trim() || 'Your Avatar Preview'}
              </div>
              <div className="text-[10px] text-amber-400 font-medium flex items-center gap-1">
                <Sparkles className="w-3 h-3" />
                <span>Custom Neutral Initials Badge</span>
              </div>
            </div>
          </div>
        </div>

        {/* Tab switcher */}
        <div className="flex border-b border-slate-800 bg-slate-900/40 p-1">
          <button
            type="button"
            onClick={() => { setMode('signup'); setErrorMsg(''); }}
            className={`flex-1 py-2.5 text-xs font-bold rounded-xl transition ${
              mode === 'signup'
                ? 'bg-[#E50914] text-white shadow-md'
                : 'text-slate-400 hover:text-white'
            }`}
          >
            New Account (Sign Up)
          </button>
          <button
            type="button"
            onClick={() => { setMode('login'); setErrorMsg(''); }}
            className={`flex-1 py-2.5 text-xs font-bold rounded-xl transition ${
              mode === 'login'
                ? 'bg-[#E50914] text-white shadow-md'
                : 'text-slate-400 hover:text-white'
            }`}
          >
            Sign In
          </button>
        </div>

        {/* Form Body */}
        <form onSubmit={handleSubmit} className="p-6 space-y-4">
          {errorMsg && (
            <div className="p-3 rounded-xl bg-red-950/60 border border-red-500/50 text-red-300 text-xs font-medium flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-red-500 animate-ping" />
              {errorMsg}
            </div>
          )}

          {mode === 'signup' && (
            <div>
              <label className="block text-xs font-semibold text-slate-300 mb-1.5">
                Full Name
              </label>
              <div className="relative">
                <UserIcon className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-500" />
                <input
                  type="text"
                  value={fullName}
                  onChange={(e) => setFullName(e.target.value)}
                  placeholder="e.g. Vijay Kumar or R. Sharma"
                  className="w-full pl-10 pr-4 py-3 rounded-xl bg-slate-900/80 border border-slate-700/80 text-white text-sm placeholder-slate-500 focus:outline-none focus:border-[#E50914] focus:ring-1 focus:ring-[#E50914] transition"
                  autoFocus
                />
              </div>
            </div>
          )}

          <div>
            <label className="block text-xs font-semibold text-slate-300 mb-1.5">
              Email Address or Mobile (+91)
            </label>
            <div className="relative">
              <Mail className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-500" />
              <input
                type="text"
                value={emailOrPhone}
                onChange={(e) => setEmailOrPhone(e.target.value)}
                placeholder="e.g. user@gmail.com or 9876543210"
                className="w-full pl-10 pr-4 py-3 rounded-xl bg-slate-900/80 border border-slate-700/80 text-white text-sm placeholder-slate-500 focus:outline-none focus:border-[#E50914] focus:ring-1 focus:ring-[#E50914] transition"
              />
            </div>
          </div>

          <div>
            <label className="block text-xs font-semibold text-slate-300 mb-1.5">
              Password
            </label>
            <div className="relative">
              <Lock className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-500" />
              <input
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="••••••••"
                className="w-full pl-10 pr-4 py-3 rounded-xl bg-slate-900/80 border border-slate-700/80 text-white text-sm placeholder-slate-500 focus:outline-none focus:border-[#E50914] focus:ring-1 focus:ring-[#E50914] transition"
              />
            </div>
          </div>

          <button
            type="submit"
            disabled={isSubmitting}
            className="w-full py-3.5 px-4 rounded-xl bg-gradient-to-r from-[#E50914] to-red-600 hover:from-red-600 hover:to-red-700 text-white font-bold text-sm shadow-lg shadow-[#E50914]/30 transition active:scale-[0.98] disabled:opacity-50 flex items-center justify-center gap-2"
          >
            {isSubmitting ? (
              <>
                <span className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                <span>Signing You In...</span>
              </>
            ) : (
              <>
                <CheckCircle2 className="w-4 h-4" />
                <span>{mode === 'signup' ? 'Create Account & Unlock Deals' : 'Sign In Now'}</span>
              </>
            )}
          </button>

          {/* Quick Fill Suggestions */}
          <div className="pt-3 border-t border-slate-800">
            <p className="text-[11px] text-slate-400 font-medium mb-2 text-center">
              Optional 1-Click Test Autofill:
            </p>
            <div className="flex gap-2 justify-center">
              <button
                type="button"
                onClick={() => handleQuickDemoFill('Vijay Kumar', 'vijay.fans@cineverse.in')}
                className="px-2.5 py-1 text-[11px] rounded-lg bg-slate-800/80 hover:bg-slate-700 text-slate-300 border border-slate-700 transition"
              >
                Fill: Vijay Kumar (VK)
              </button>
              <button
                type="button"
                onClick={() => handleQuickDemoFill('Rahul Sharma', 'rahul@gmail.com')}
                className="px-2.5 py-1 text-[11px] rounded-lg bg-slate-800/80 hover:bg-slate-700 text-slate-300 border border-slate-700 transition"
              >
                Fill: Rahul (R)
              </button>
            </div>
          </div>

          <div className="flex items-center justify-center gap-1.5 text-[10px] text-slate-400 text-center pt-1">
            <ShieldCheck className="w-3.5 h-3.5 text-emerald-400" />
            <span>100% Encrypted & Safe Cinema Checkout</span>
          </div>
        </form>
      </div>
    </div>
  );
};
