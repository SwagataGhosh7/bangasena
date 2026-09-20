import React, { useState } from 'react';
import { useAuth } from '../context/AuthContext';
import { useLanguage } from '../context/LanguageContext';
import { WEST_BENGAL_DISTRICTS } from '../data/westBengalData';
import { RoleType } from '../types';
import { BangaSenaLogo } from './BangaSenaLogo';
import { 
  LogIn, 
  UserPlus, 
  Mail, 
  Lock, 
  User, 
  MapPin, 
  AlertCircle, 
  ShieldCheck, 
  Sparkles,
  ArrowRight,
  Globe,
  Copy,
  Check,
  ExternalLink,
  HelpCircle,
  ChevronDown,
  ChevronUp,
  Info
} from 'lucide-react';

export const FirebaseAuthGate: React.FC = () => {
  const { 
    loginWithGoogle, 
    loginWithEmail, 
    signUpWithEmail,
    authError,
    authErrorCode,
    clearAuthError
  } = useAuth();
  
  const { isBengali, setLanguage, language } = useLanguage();

  const [mode, setMode] = useState<'login' | 'signup'>('login');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [fullName, setFullName] = useState('');
  const [district, setDistrict] = useState('Kolkata');
  const [role, setRole] = useState<RoleType>('Citizen');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [copiedItem, setCopiedItem] = useState<string | null>(null);
  const [showDomainHelp, setShowDomainHelp] = useState(false);

  const currentHost = typeof window !== 'undefined' ? window.location.hostname : '';
  const isUnauthorizedDomain = 
    authErrorCode === 'auth/unauthorized-domain' || 
    (authError && authError.toLowerCase().includes('unauthorized-domain'));

  const copyToClipboard = (text: string, label: string) => {
    navigator.clipboard.writeText(text);
    setCopiedItem(label);
    setTimeout(() => setCopiedItem(null), 2500);
  };

  const handleGoogleSignIn = async () => {
    try {
      setIsSubmitting(true);
      clearAuthError();
      await loginWithGoogle();
    } catch (e) {
      // Error handled in AuthContext
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    clearAuthError();
    try {
      if (mode === 'login') {
        await loginWithEmail(email, password);
      } else {
        await signUpWithEmail(email, password, fullName, district, role);
      }
    } catch (e) {
      // Error handled in AuthContext
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-white via-orange-50/40 to-white flex flex-col justify-center items-center p-4 selection:bg-orange-500 selection:text-white relative overflow-hidden">
      
      {/* Background ambient lighting */}
      <div className="absolute top-1/4 -left-32 w-96 h-96 bg-orange-400/10 rounded-full blur-3xl pointer-events-none"></div>
      <div className="absolute bottom-1/4 -right-32 w-96 h-96 bg-amber-400/10 rounded-full blur-3xl pointer-events-none"></div>

      {/* Top Language Switcher */}
      <div className="absolute top-4 right-4 sm:top-6 sm:right-6 flex items-center bg-white border border-orange-200/80 p-1 rounded-xl shadow-sm backdrop-blur">
        <button
          type="button"
          onClick={() => setLanguage('en')}
          className={`px-3 py-1 rounded-lg text-xs font-bold transition-all ${
            language === 'en'
              ? 'bg-orange-500 text-white shadow-sm'
              : 'text-slate-600 hover:text-orange-600'
          }`}
        >
          English
        </button>
        <button
          type="button"
          onClick={() => setLanguage('bn')}
          className={`px-3 py-1 rounded-lg text-xs font-bold transition-all ${
            language === 'bn'
              ? 'bg-orange-500 text-white shadow-sm'
              : 'text-slate-600 hover:text-orange-600'
          }`}
        >
          বাংলা
        </button>
      </div>

      <div className="max-w-md w-full my-auto z-10">
        
        {/* Brand Header */}
        <div className="text-center mb-6">
          <div className="inline-flex justify-center mb-3">
            <BangaSenaLogo size={76} />
          </div>
          <h1 className="text-2xl sm:text-3xl font-black text-slate-900 tracking-tight">
            {isBengali ? 'বঙ্গ সেনা' : 'Banga Sena'}
          </h1>
          <p className="text-xs sm:text-sm font-bold text-orange-600 mt-1">
            {isBengali ? 'জয় বঙ্গ মাতা | পশ্চিমবঙ্গ ২০২৬ নির্বাচনী সদর দপ্তর' : 'Jai Banga Mata | West Bengal 2026 Strategic Portal'}
          </p>
          <div className="inline-flex items-center gap-1.5 mt-2.5 bg-orange-50 border border-orange-200 px-3 py-1 rounded-full text-[11px] text-orange-800 font-medium shadow-xs">
            <ShieldCheck className="w-3.5 h-3.5 text-emerald-600" />
            <span>{isBengali ? 'সুরক্ষিত ক্যাডার লগইন ও প্রবেশদ্বার' : 'Cadre Verification Required'}</span>
          </div>
        </div>

        {/* Auth Card */}
        <div className="bg-white border border-orange-200/80 rounded-3xl p-6 sm:p-8 shadow-xl shadow-orange-950/5">
          
          {/* Tabs: Sign In vs Register */}
          <div className="grid grid-cols-2 gap-1.5 p-1.5 bg-orange-50/80 border border-orange-100 rounded-2xl mb-6 text-xs font-bold">
            <button
              type="button"
              onClick={() => {
                clearAuthError();
                setMode('login');
              }}
              className={`py-2.5 rounded-xl transition-all flex items-center justify-center gap-2 ${
                mode === 'login'
                  ? 'bg-orange-500 text-white shadow-md shadow-orange-500/25'
                  : 'text-slate-600 hover:text-orange-600'
              }`}
            >
              <LogIn className="w-4 h-4" />
              <span>{isBengali ? 'লগইন' : 'Sign In'}</span>
            </button>

            <button
              type="button"
              onClick={() => {
                clearAuthError();
                setMode('signup');
              }}
              className={`py-2.5 rounded-xl transition-all flex items-center justify-center gap-2 ${
                mode === 'signup'
                  ? 'bg-orange-500 text-white shadow-md shadow-orange-500/25'
                  : 'text-slate-600 hover:text-orange-600'
              }`}
            >
              <UserPlus className="w-4 h-4" />
              <span>{isBengali ? 'নতুন একাউন্ট' : 'Create Account'}</span>
            </button>
          </div>

          {/* Unauthorized Domain Diagnostic & Solution Box */}
          {isUnauthorizedDomain ? (
            <div className="mb-6 p-4 bg-amber-950/70 border-2 border-amber-500/80 rounded-2xl text-xs text-amber-100 shadow-xl animate-fadeIn">
              <div className="flex items-start gap-2.5 mb-2.5">
                <AlertCircle className="w-5 h-5 text-amber-400 shrink-0 mt-0.5" />
                <div>
                  <h4 className="font-bold text-white text-sm">
                    {isBengali ? 'ফায়ারবেস ডোমেইন অনুমোদন প্রয়োজন (auth/unauthorized-domain)' : 'Firebase Authorized Domain Setup Required'}
                  </h4>
                  <p className="text-[11px] text-amber-300 mt-1 leading-relaxed">
                    {isBengali
                      ? 'AI Studio URL যোগ করার পরেও ত্রুটি আসার কারণ হলো: অ্যাপটি সরাসরি ai.studio ডোমেইনে চলে না, বরং একটি ক্লাউড রান কন্টেইনারে চলে যার ডোমেইন হলো run.app (বা নির্দিষ্ট হোস্টনেম)। এছাড়া Firebase-এ https:// ছাড়া কেবল ডোমেইন নাম দিতে হয়।'
                      : 'Why this occurs: AI Studio serves the live app inside a container on run.app (not ai.studio). Firebase also requires the bare domain name without "https://".'}
                  </p>
                </div>
              </div>

              {/* Step by Step Action Box */}
              <div className="bg-slate-950/80 border border-amber-500/40 rounded-xl p-3 my-3 space-y-2.5">
                <div className="text-[11px] font-semibold text-white flex items-center justify-between">
                  <span>1. {isBengali ? 'অনুমোদনের জন্য সুপারিশকৃত ডোমেইন (সব AI Studio প্রিভিউয়ের জন্য):' : 'Add this wildcard domain in Firebase:'}</span>
                </div>

                {/* run.app copy button */}
                <div className="flex items-center justify-between bg-slate-900 px-3 py-2 rounded-lg border border-slate-700">
                  <span className="font-mono text-amber-300 font-bold text-xs">run.app</span>
                  <button
                    type="button"
                    onClick={() => copyToClipboard('run.app', 'run.app')}
                    className="flex items-center gap-1 text-[11px] bg-amber-500 hover:bg-amber-400 text-slate-950 font-bold px-2.5 py-1 rounded transition-colors"
                  >
                    {copiedItem === 'run.app' ? (
                      <>
                        <Check className="w-3.5 h-3.5 text-emerald-950" />
                        <span>{isBengali ? 'কপি হয়েছে' : 'Copied!'}</span>
                      </>
                    ) : (
                      <>
                        <Copy className="w-3.5 h-3.5" />
                        <span>{isBengali ? 'কপি' : 'Copy'}</span>
                      </>
                    )}
                  </button>
                </div>

                {/* exact hostname copy button */}
                {currentHost && (
                  <div className="space-y-1 pt-1">
                    <div className="text-[11px] font-semibold text-slate-300">
                      2. {isBengali ? 'অথবা এই নির্দিষ্ট হোস্টনেমটি যোগ করুন (https:// ছাড়া):' : 'Or add this exact host:'}
                    </div>
                    <div className="flex items-center justify-between bg-slate-900 px-3 py-2 rounded-lg border border-slate-700 gap-2">
                      <span className="font-mono text-slate-300 text-[11px] truncate">{currentHost}</span>
                      <button
                        type="button"
                        onClick={() => copyToClipboard(currentHost, 'host')}
                        className="shrink-0 flex items-center gap-1 text-[11px] bg-slate-800 hover:bg-slate-700 text-amber-400 font-semibold px-2 py-1 rounded border border-slate-600 transition-colors"
                      >
                        {copiedItem === 'host' ? (
                          <>
                            <Check className="w-3.5 h-3.5 text-emerald-400" />
                            <span>{isBengali ? 'কপি হয়েছে' : 'Copied!'}</span>
                          </>
                        ) : (
                          <>
                            <Copy className="w-3.5 h-3.5" />
                            <span>{isBengali ? 'কপি' : 'Copy'}</span>
                          </>
                        )}
                      </button>
                    </div>
                  </div>
                )}
              </div>

              {/* Direct links to Firebase Console */}
              <div className="flex flex-wrap items-center gap-2 pt-1">
                <a
                  href="https://console.firebase.google.com/project/bangasena-f0eb3/authentication/settings"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 bg-amber-500 hover:bg-amber-400 text-slate-950 font-bold rounded-xl text-xs transition-colors shadow"
                >
                  <ExternalLink className="w-3.5 h-3.5" />
                  <span>{isBengali ? 'Firebase সেটিংস খুলুন' : 'Open Firebase Console Settings'}</span>
                </a>

                <a
                  href={typeof window !== 'undefined' ? window.location.href : '#'}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 bg-slate-800 hover:bg-slate-700 text-slate-200 font-semibold rounded-xl text-xs transition-colors border border-slate-700"
                  title="Open in new tab to bypass iframe restrictions"
                >
                  <Globe className="w-3.5 h-3.5 text-amber-400" />
                  <span>{isBengali ? 'নতুন ট্যাবে খুলুন' : 'Open in New Tab'}</span>
                </a>
              </div>

              {/* Instant Workaround Hint */}
              <div className="mt-3.5 pt-3 border-t border-amber-500/30 flex items-start gap-2 text-[11px] text-amber-200">
                <Sparkles className="w-4 h-4 text-amber-400 shrink-0 mt-0.5" />
                <div>
                  <span className="font-bold text-white">
                    {isBengali ? 'তাত্ক্ষণিক বিকল্প: ' : 'Instant Solution: '}
                  </span>
                  <span>
                    {isBengali 
                      ? 'ডোমেইন পরিবর্তনের অপেক্ষায় না থেকে এখনই নিচের ইমেইল ও পাসওয়ার্ড দিয়ে সরাসরি লগইন বা রেজিস্টার করতে পারেন!' 
                      : 'You can sign up or log in immediately using Email & Password below! Email auth works without authorized domain checks.'}
                  </span>
                </div>
              </div>
            </div>
          ) : authError ? (
            /* General Error Alert Box */
            <div className="mb-5 p-3.5 bg-red-950/70 border border-red-500/40 rounded-2xl flex items-start gap-2.5 text-xs text-red-200 animate-fadeIn">
              <AlertCircle className="w-4 h-4 text-red-400 shrink-0 mt-0.5" />
              <div className="flex-1">
                <span className="font-semibold">{isBengali ? 'অথেন্টিকেশন ত্রুটি: ' : 'Authentication Notice: '}</span>
                <span>{authError}</span>
              </div>
            </div>
          ) : null}

          {/* One-Click Google Authentication */}
          <button
            type="button"
            onClick={handleGoogleSignIn}
            disabled={isSubmitting}
            className="w-full bg-white hover:bg-orange-50/60 text-slate-800 font-bold py-3 px-4 rounded-2xl border border-orange-200 transition-all flex items-center justify-center gap-3 shadow-xs hover:shadow-md disabled:opacity-50 text-xs sm:text-sm mb-2"
          >
            <svg className="w-4 h-4 shrink-0" viewBox="0 0 24 24">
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
            <span>
              {mode === 'login'
                ? (isBengali ? 'গুগল একাউন্ট দিয়ে লগইন করুন' : 'Continue with Google')
                : (isBengali ? 'গুগল দিয়ে রেজিস্টার করুন' : 'Sign up with Google')}
            </span>
          </button>

          {/* Optional Domain Help Toggle */}
          {!isUnauthorizedDomain && (
            <div className="text-center mb-4">
              <button
                type="button"
                onClick={() => setShowDomainHelp(!showDomainHelp)}
                className="text-[11px] text-slate-500 hover:text-orange-600 transition-colors inline-flex items-center gap-1"
              >
                <HelpCircle className="w-3 h-3" />
                <span>
                  {isBengali 
                    ? (showDomainHelp ? 'ডোমেইন তথ্য লুকান' : 'গুগল লগইনে কোনো সমস্যা হলে এখানে দেখুন') 
                    : (showDomainHelp ? 'Hide Authorized Domain Details' : 'Need help with Google Sign-in authorized domains?')}
                </span>
                {showDomainHelp ? <ChevronUp className="w-3 h-3" /> : <ChevronDown className="w-3 h-3" />}
              </button>

              {showDomainHelp && (
                <div className="mt-2.5 p-3 bg-orange-50 border border-orange-200 rounded-xl text-left text-xs text-slate-700 space-y-2">
                  <p className="text-[11px] text-slate-600">
                    {isBengali 
                      ? 'AI Studio প্রিভিউ কন্টেইনারে চলার কারণে Firebase Console এ run.app ডোমেইনটি অনুমোদিত থাকা প্রয়োজন।' 
                      : 'To use Google OAuth in AI Studio, add "run.app" to Firebase Console -> Authentication -> Settings -> Authorized Domains.'}
                  </p>
                  <div className="flex items-center justify-between bg-white px-2.5 py-1.5 rounded border border-orange-200">
                    <span className="font-mono text-orange-700 text-xs font-bold">run.app</span>
                    <button
                      type="button"
                      onClick={() => copyToClipboard('run.app', 'run.app-helper')}
                      className="text-[10px] bg-orange-500 hover:bg-orange-400 text-white font-bold px-2 py-0.5 rounded transition-colors"
                    >
                      {copiedItem === 'run.app-helper' ? 'Copied!' : 'Copy'}
                    </button>
                  </div>
                  <div className="flex items-center justify-between text-[11px]">
                    <a
                      href="https://console.firebase.google.com/project/bangasena-f0eb3/authentication/settings"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-orange-600 font-bold hover:underline inline-flex items-center gap-1"
                    >
                      <ExternalLink className="w-3 h-3" />
                      <span>Firebase Authorized Domains</span>
                    </a>
                    <a
                      href={typeof window !== 'undefined' ? window.location.href : '#'}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-slate-600 hover:text-slate-900 inline-flex items-center gap-1"
                    >
                      <Globe className="w-3 h-3" />
                      <span>Open in New Tab</span>
                    </a>
                  </div>
                </div>
              )}
            </div>
          )}

          {/* Divider */}
          <div className="flex items-center my-4">
            <div className="flex-1 border-t border-orange-100"></div>
            <span className="px-3 text-[11px] text-slate-400 font-bold uppercase tracking-wider">
              {isBengali ? 'অথবা ইমেইল দিয়ে' : 'or with email'}
            </span>
            <div className="flex-1 border-t border-orange-100"></div>
          </div>

          {/* Form */}
          <form onSubmit={handleSubmit} className="space-y-3.5">
            
            {/* Full Name for Registration */}
            {mode === 'signup' && (
              <div>
                <label className="block text-slate-700 text-xs font-bold mb-1">
                  {isBengali ? 'পূর্ণ নাম' : 'Full Name'}
                </label>
                <div className="relative">
                  <User className="w-4 h-4 text-slate-400 absolute left-3 top-3" />
                  <input
                    type="text"
                    required
                    value={fullName}
                    onChange={(e) => setFullName(e.target.value)}
                    placeholder={isBengali ? 'আপনার পূর্ণ নাম লিখুন' : 'e.g., Swagata Ghosh'}
                    className="w-full bg-white border border-orange-200 rounded-xl pl-9 pr-3 py-2.5 text-xs text-slate-900 placeholder-slate-400 focus:outline-none focus:border-orange-500 focus:ring-2 focus:ring-orange-500/10"
                  />
                </div>
              </div>
            )}

            {/* Email Address */}
            <div>
              <label className="block text-slate-700 text-xs font-bold mb-1">
                {isBengali ? 'ইমেইল ঠিকানা' : 'Email Address'}
              </label>
              <div className="relative">
                <Mail className="w-4 h-4 text-slate-400 absolute left-3 top-3" />
                <input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="name@example.com"
                  className="w-full bg-white border border-orange-200 rounded-xl pl-9 pr-3 py-2.5 text-xs text-slate-900 placeholder-slate-400 focus:outline-none focus:border-orange-500 focus:ring-2 focus:ring-orange-500/10"
                />
              </div>
            </div>

            {/* Password */}
            <div>
              <label className="block text-slate-700 text-xs font-bold mb-1">
                {isBengali ? 'পাসওয়ার্ড' : 'Password'}
              </label>
              <div className="relative">
                <Lock className="w-4 h-4 text-slate-400 absolute left-3 top-3" />
                <input
                  type="password"
                  required
                  minLength={6}
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="••••••••"
                  className="w-full bg-white border border-orange-200 rounded-xl pl-9 pr-3 py-2.5 text-xs text-slate-900 placeholder-slate-400 focus:outline-none focus:border-orange-500 focus:ring-2 focus:ring-orange-500/10"
                />
              </div>
            </div>

            {/* Additional Fields for Registration */}
            {mode === 'signup' && (
              <div className="grid grid-cols-2 gap-3 pt-1">
                <div>
                  <label className="block text-slate-700 text-xs font-bold mb-1">
                    {isBengali ? 'জেলা' : 'District'}
                  </label>
                  <select
                    value={district}
                    onChange={(e) => setDistrict(e.target.value)}
                    className="w-full bg-white border border-orange-200 rounded-xl px-2.5 py-2 text-xs text-slate-800 focus:outline-none focus:border-orange-500 cursor-pointer"
                  >
                    {WEST_BENGAL_DISTRICTS.map((d) => (
                      <option key={d.id} value={d.name}>
                        {isBengali ? d.nameBn : d.name}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="block text-slate-700 text-xs font-bold mb-1">
                    {isBengali ? 'দায়িত্ব / পদ' : 'Role'}
                  </label>
                  <select
                    value={role}
                    onChange={(e) => setRole(e.target.value as RoleType)}
                    className="w-full bg-white border border-orange-200 rounded-xl px-2.5 py-2 text-xs text-slate-800 focus:outline-none focus:border-orange-500 cursor-pointer"
                  >
                    <option value="Party Lead">Party Lead</option>
                    <option value="Candidate">Candidate</option>
                    <option value="Volunteer">Volunteer</option>
                    <option value="Citizen">Citizen</option>
                  </select>
                </div>
              </div>
            )}

            {/* Submit Button */}
            <button
              type="submit"
              disabled={isSubmitting}
              className="w-full bg-gradient-to-r from-orange-500 to-amber-500 hover:from-orange-600 hover:to-amber-600 text-white font-black py-3 px-4 rounded-2xl transition-all shadow-lg shadow-orange-500/25 disabled:opacity-50 text-xs sm:text-sm flex items-center justify-center gap-2 mt-4"
            >
              <span>
                {isSubmitting 
                  ? (isBengali ? 'অনুমোদন হচ্ছে...' : 'Verifying...') 
                  : mode === 'login' 
                    ? (isBengali ? 'অ্যাপে প্রবেশ করুন' : 'Sign In to Banga Sena') 
                    : (isBengali ? 'রেজিস্ট্রেশন সম্পন্ন করুন' : 'Complete Registration')}
              </span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </form>
        </div>

        {/* Footer info */}
        <p className="text-center text-[11px] text-slate-500 mt-6">
          {isBengali 
            ? 'বাঙালির অধিকার রক্ষায় ও পশ্চিমবঙ্গের ২৯৪টি বিধানসভা কেন্দ্র বিশ্লেষণে নিবেদিত।' 
            : 'Dedicated to West Bengal political strategy & 294 assembly constituency analytics.'}
        </p>
      </div>
    </div>
  );
};
