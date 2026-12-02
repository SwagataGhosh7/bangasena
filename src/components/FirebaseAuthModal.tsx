import React, { useState } from 'react';
import { useAuth } from '../context/AuthContext';
import { useLanguage } from '../context/LanguageContext';
import { WEST_BENGAL_DISTRICTS } from '../data/westBengalData';
import { RoleType } from '../types';
import { 
  X, 
  LogIn, 
  UserPlus, 
  Mail, 
  Lock, 
  User, 
  MapPin, 
  AlertCircle, 
  ShieldCheck, 
  Sparkles,
  Check
} from 'lucide-react';

export const FirebaseAuthModal: React.FC = () => {
  const { 
    isAuthModalOpen, 
    setIsAuthModalOpen, 
    loginWithGoogle, 
    loginWithEmail, 
    signUpWithEmail,
    authError,
    clearAuthError,
    firebaseUser,
    user
  } = useAuth();
  
  const { t, isBengali } = useLanguage();

  const [mode, setMode] = useState<'login' | 'signup'>('login');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [fullName, setFullName] = useState('');
  const [district, setDistrict] = useState('Kolkata');
  const [role, setRole] = useState<RoleType>('Citizen');
  const [isSubmitting, setIsSubmitting] = useState(false);

  if (!isAuthModalOpen) return null;

  const handleGoogleSignIn = async () => {
    try {
      setIsSubmitting(true);
      await loginWithGoogle();
    } catch (e) {
      // Error handled by AuthContext state
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    try {
      if (mode === 'login') {
        await loginWithEmail(email, password);
      } else {
        await signUpWithEmail(email, password, fullName, district, role);
      }
    } catch (e) {
      // Error is set in AuthContext
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="fixed inset-0 z-50 bg-slate-950/85 backdrop-blur-sm flex items-center justify-center p-4 overflow-y-auto">
      <div className="bg-slate-900 border border-slate-700 rounded-2xl max-w-md w-full p-6 shadow-2xl relative my-8">
        
        {/* Close Button */}
        <button
          onClick={() => {
            clearAuthError();
            setIsAuthModalOpen(false);
          }}
          className="absolute top-4 right-4 text-slate-400 hover:text-white bg-slate-800 p-1.5 rounded-full transition-colors"
        >
          <X className="w-5 h-5" />
        </button>

        {/* Modal Brand Title */}
        <div className="flex items-center gap-2 mb-1">
          <div className="w-8 h-8 rounded-lg bg-amber-500 flex items-center justify-center font-black text-slate-950 text-sm">
            ব
          </div>
          <div>
            <h3 className="text-lg font-black text-white">
              {mode === 'login' 
                ? (isBengali ? 'বঙ্গ সেনা ক্যাডার লগইন' : 'Banga Sena Firebase Login') 
                : (isBengali ? 'ক্যাডার রেজিস্ট্রেশন' : 'Banga Sena Cadre Registration')}
            </h3>
            <p className="text-[11px] text-amber-400 font-medium">
              Firebase Authentication (bangasena-f0eb3)
            </p>
          </div>
        </div>

        <p className="text-slate-400 text-xs mt-2 mb-4">
          {isBengali 
            ? 'লাইভ চ্যাট, জেলা ও বুথ স্তরীয় নির্বাচনী ডাটাবেস ব্যবহারের জন্য আপনার রিয়েল অ্যাকাউন্ট তৈরি করুন বা প্রবেশ করুন।' 
            : 'Authenticate securely using Google or Firebase email credentials to participate in West Bengal 2026 civic simulations.'}
        </p>

        {/* Tab switch between Login & Signup */}
        <div className="grid grid-cols-2 gap-1 p-1 bg-slate-800/80 rounded-xl mb-4 text-xs font-semibold">
          <button
            type="button"
            onClick={() => {
              clearAuthError();
              setMode('login');
            }}
            className={`py-2 rounded-lg transition-all flex items-center justify-center gap-1.5 ${
              mode === 'login'
                ? 'bg-amber-500 text-slate-950 font-bold shadow'
                : 'text-slate-300 hover:text-white'
            }`}
          >
            <LogIn className="w-3.5 h-3.5" />
            <span>{isBengali ? 'লগইন' : 'Sign In'}</span>
          </button>

          <button
            type="button"
            onClick={() => {
              clearAuthError();
              setMode('signup');
            }}
            className={`py-2 rounded-lg transition-all flex items-center justify-center gap-1.5 ${
              mode === 'signup'
                ? 'bg-amber-500 text-slate-950 font-bold shadow'
                : 'text-slate-300 hover:text-white'
            }`}
          >
            <UserPlus className="w-3.5 h-3.5" />
            <span>{isBengali ? 'নতুন সদস্য' : 'Register'}</span>
          </button>
        </div>

        {/* Error Alert Box */}
        {authError && (
          <div className="mb-4 p-3 bg-red-950/60 border border-red-500/40 rounded-xl flex items-start gap-2 text-xs text-red-200">
            <AlertCircle className="w-4 h-4 text-red-400 shrink-0 mt-0.5" />
            <div className="flex-1">
              <span className="font-semibold">{isBengali ? 'প্রবেশে ত্রুটি:' : 'Authentication Error:'} </span>
              <span>{authError}</span>
            </div>
          </div>
        )}

        {/* One-Click Google Authentication */}
        <button
          type="button"
          onClick={handleGoogleSignIn}
          disabled={isSubmitting}
          className="w-full bg-white hover:bg-slate-100 text-slate-900 font-bold py-2.5 px-4 rounded-xl text-xs flex items-center justify-center gap-2.5 transition-colors shadow-md disabled:opacity-60 mb-4"
        >
          <svg className="w-4 h-4" viewBox="0 0 24 24">
            <path
              fill="#4285F4"
              d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"
            />
            <path
              fill="#34A853"
              d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"
            />
            <path
              fill="#FBBC05"
              d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.06H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.94l2.85-2.22.81-.63z"
            />
            <path
              fill="#EA4335"
              d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.06l3.66 2.84c.87-2.6 3.3-4.52 6.16-4.52z"
            />
          </svg>
          <span>{isBengali ? 'Google দিয়ে সরাসরি প্রবেশ করুন' : 'Continue with Google'}</span>
        </button>

        <div className="flex items-center my-4">
          <div className="flex-grow border-t border-slate-700"></div>
          <span className="flex-shrink mx-3 text-[10px] uppercase font-bold text-slate-500">
            {isBengali ? 'অথবা ইমেইল দিয়ে' : 'Or with Email'}
          </span>
          <div className="flex-grow border-t border-slate-700"></div>
        </div>

        {/* Email & Password Form */}
        <form onSubmit={handleSubmit} className="space-y-3 text-xs">
          {mode === 'signup' && (
            <div>
              <label className="block text-slate-300 font-semibold mb-1">
                {isBengali ? 'সম্পূর্ণ নাম' : 'Full Name'}
              </label>
              <div className="relative">
                <User className="w-4 h-4 text-slate-400 absolute left-3 top-2.5" />
                <input
                  type="text"
                  required
                  value={fullName}
                  onChange={(e) => setFullName(e.target.value)}
                  placeholder={isBengali ? 'যেমন: সুভাষিশ ঘোষ' : 'e.g., Subhasish Ghosh'}
                  className="w-full bg-slate-800 border border-slate-700 rounded-xl pl-9 pr-3 py-2 text-white focus:outline-none focus:border-amber-500"
                />
              </div>
            </div>
          )}

          <div>
            <label className="block text-slate-300 font-semibold mb-1">
              {isBengali ? 'ইমেইল ঠিকানা' : 'Email Address'}
            </label>
            <div className="relative">
              <Mail className="w-4 h-4 text-slate-400 absolute left-3 top-2.5" />
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="cadre@bangasena.wb.org"
                className="w-full bg-slate-800 border border-slate-700 rounded-xl pl-9 pr-3 py-2 text-white focus:outline-none focus:border-amber-500"
              />
            </div>
          </div>

          <div>
            <label className="block text-slate-300 font-semibold mb-1">
              {isBengali ? 'পাসওয়ার্ড' : 'Password'}
            </label>
            <div className="relative">
              <Lock className="w-4 h-4 text-slate-400 absolute left-3 top-2.5" />
              <input
                type="password"
                required
                minLength={6}
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="••••••••"
                className="w-full bg-slate-800 border border-slate-700 rounded-xl pl-9 pr-3 py-2 text-white focus:outline-none focus:border-amber-500"
              />
            </div>
          </div>

          {mode === 'signup' && (
            <div className="grid grid-cols-2 gap-2 pt-1">
              <div>
                <label className="block text-slate-300 font-semibold mb-1">
                  {isBengali ? 'জেলা' : 'District'}
                </label>
                <select
                  value={district}
                  onChange={(e) => setDistrict(e.target.value)}
                  className="w-full bg-slate-800 border border-slate-700 rounded-xl px-2.5 py-2 text-white text-xs focus:outline-none focus:border-amber-500 cursor-pointer"
                >
                  {WEST_BENGAL_DISTRICTS.map((d) => (
                    <option key={d.id} value={d.name}>
                      {isBengali ? d.nameBn : d.name}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label className="block text-slate-300 font-semibold mb-1">
                  {isBengali ? 'দায়িত্ব / ভূমিকা' : 'Cadre Role'}
                </label>
                <select
                  value={role}
                  onChange={(e) => setRole(e.target.value as RoleType)}
                  className="w-full bg-slate-800 border border-slate-700 rounded-xl px-2.5 py-2 text-white text-xs focus:outline-none focus:border-amber-500 cursor-pointer"
                >
                  <option value="Volunteer">Volunteer (স্বেচ্ছাসেবক)</option>
                  <option value="Candidate">Candidate (প্রার্থী)</option>
                  <option value="Party Lead">Party Lead (দলীয় নেতা)</option>
                  <option value="Citizen">Citizen (নাগরিক)</option>
                </select>
              </div>
            </div>
          )}

          <button
            type="submit"
            disabled={isSubmitting}
            className="w-full mt-3 bg-amber-500 hover:bg-amber-400 text-slate-950 font-bold py-2.5 rounded-xl text-xs transition-colors flex items-center justify-center gap-1.5 shadow-lg shadow-amber-500/20 disabled:opacity-50"
          >
            {isSubmitting ? (
              <span>{isBengali ? 'প্রক্রিয়াধীন...' : 'Authenticating...'}</span>
            ) : (
              <>
                <ShieldCheck className="w-4 h-4" />
                <span>
                  {mode === 'login' 
                    ? (isBengali ? 'Firebase অ্যাকাউন্টে প্রবেশ করুন' : 'Sign In with Firebase')
                    : (isBengali ? 'অ্যাকাউন্ট তৈরি করুন' : 'Create Banga Sena Account')}
                </span>
              </>
            )}
          </button>
        </form>

        {/* Current User Status info */}
        {firebaseUser && (
          <div className="mt-4 p-2.5 bg-emerald-950/40 border border-emerald-500/30 rounded-xl text-[11px] text-emerald-300 flex items-center justify-between">
            <div className="flex items-center gap-1.5 truncate">
              <span className="w-2 h-2 rounded-full bg-emerald-400"></span>
              <span className="truncate">Active: {firebaseUser.email}</span>
            </div>
            <span className="font-mono text-[10px] text-emerald-400">Verified</span>
          </div>
        )}

      </div>
    </div>
  );
};
