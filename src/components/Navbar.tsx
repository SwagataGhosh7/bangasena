import React from 'react';
import { useLanguage } from '../context/LanguageContext';
import { useAuth } from '../context/AuthContext';
import { BangaSenaLogo } from './BangaSenaLogo';
import { 
  BarChart3, 
  MapPin, 
  MessageSquare, 
  Video, 
  Database, 
  User, 
  ShieldCheck, 
  Languages, 
  Radio,
  LogOut
} from 'lucide-react';
import { RoleType } from '../types';

interface NavbarProps {
  activeTab: string;
  setActiveTab: (tab: string) => void;
  onlineCount: number;
  unreadCount?: number;
}

export const Navbar: React.FC<NavbarProps> = ({ 
  activeTab, 
  setActiveTab, 
  onlineCount,
  unreadCount = 0 
}) => {
  const { language, setLanguage, t, isBengali } = useLanguage();
  const { 
    user, 
    firebaseUser, 
    setIsProfileModalOpen, 
    logout 
  } = useAuth();

  const getRoleBadgeColor = (role?: RoleType) => {
    switch (role) {
      case 'Party Lead':
        return 'bg-amber-500/20 text-amber-300 border-amber-500/40';
      case 'Candidate':
        return 'bg-emerald-500/20 text-emerald-300 border-emerald-500/40';
      case 'Volunteer':
        return 'bg-blue-500/20 text-blue-300 border-blue-500/40';
      default:
        return 'bg-slate-700 text-slate-300 border-slate-600';
    }
  };

  const navItems = [
    { id: 'dashboard', label: t('navDashboard'), icon: BarChart3 },
    { id: 'seats', label: t('navSeats'), icon: MapPin },
    { id: 'chat', label: t('navChat'), icon: MessageSquare, badge: unreadCount > 0 ? unreadCount : undefined },
    { id: 'video', label: t('navVideo'), icon: Video },
    { id: 'schemas', label: t('navSchemas'), icon: Database },
  ];

  return (
    <header className="sticky top-0 z-50 bg-slate-900 border-b border-slate-800 shadow-xl">
      {/* Top Banner with Slogans & Regional Bengali Pride */}
      <div className="bg-gradient-to-r from-amber-600 via-amber-500 to-amber-600 text-slate-950 font-semibold px-4 py-1 text-xs flex justify-between items-center shadow-inner">
        <div className="flex items-center gap-3 tracking-wide">
          <span className="font-bold flex items-center gap-1">
            <span className="inline-block w-2 h-2 rounded-full bg-red-600 animate-pulse"></span>
            {isBengali ? 'জয় বঙ্গ মাতা' : 'Jai Banga Mata'}
          </span>
          <span className="hidden sm:inline text-amber-950">|</span>
          <span className="hidden sm:inline text-slate-900">
            {isBengali ? 'বাঙালির সাথে, বাঙালির পাশে' : 'Bangalir Sathe, Bangalir Pashe'}
          </span>
        </div>

        {/* Live Network & User Status */}
        <div className="flex items-center gap-3">
          <div className="flex items-center gap-1 text-[11px] text-slate-900 bg-amber-400/80 px-2 py-0.5 rounded-full font-medium">
            <Radio className="w-3 h-3 text-red-600 animate-pulse" />
            <span>Live Relay: {onlineCount} Active</span>
          </div>

          <div className="hidden md:flex items-center gap-1.5 text-[11px] text-slate-900 font-semibold bg-amber-400/90 px-2 py-0.5 rounded">
            <span className="w-2 h-2 rounded-full bg-emerald-700 animate-pulse"></span>
            <span>{firebaseUser?.email || user?.email || 'Authenticated Cadre'}</span>
          </div>
        </div>
      </div>

      {/* Main Navbar */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16 gap-4">
          
          {/* Logo & Brand Identity */}
          <div 
            onClick={() => setActiveTab('dashboard')}
            className="flex items-center gap-3 cursor-pointer group shrink-0"
          >
            {/* Banga Sena Royal Tiger Emblem */}
            <BangaSenaLogo size={42} />

            <div>
              <div className="flex items-center gap-2">
                <h1 className="text-lg sm:text-xl font-black tracking-tight text-white group-hover:text-amber-400 transition-colors">
                  {isBengali ? 'বঙ্গ সেনা' : 'Banga Sena'}
                </h1>
                <span className="text-[10px] bg-amber-500/20 text-amber-300 font-mono px-1.5 py-0.5 rounded border border-amber-500/30 font-semibold">
                  2026 HQ
                </span>
              </div>
              <p className="text-[11px] text-slate-400 hidden sm:block">
                {isBengali ? 'পশ্চিমবঙ্গ নির্বাচনী রণকৌশল ও ক্যাডার প্ল্যাটফর্ম' : 'West Bengal Strategic Political Tech HQ'}
              </p>
            </div>
          </div>

          {/* Navigation Links */}
          <nav className="hidden lg:flex items-center gap-1">
            {navItems.map((item) => {
              const Icon = item.icon;
              const isActive = activeTab === item.id;
              return (
                <button
                  key={item.id}
                  onClick={() => setActiveTab(item.id)}
                  className={`relative flex items-center gap-2 px-3.5 py-2 rounded-lg text-xs font-semibold transition-all ${
                    isActive
                      ? 'bg-amber-500/15 text-amber-400 border border-amber-500/30 shadow-sm'
                      : 'text-slate-300 hover:text-white hover:bg-slate-800/80 border border-transparent'
                  }`}
                >
                  <Icon className={`w-4 h-4 ${isActive ? 'text-amber-400' : 'text-slate-400'}`} />
                  <span>{item.label}</span>
                  {item.badge && (
                    <span className="ml-1 px-1.5 py-0.2 bg-amber-500 text-slate-950 text-[10px] font-bold rounded-full">
                      {item.badge}
                    </span>
                  )}
                </button>
              );
            })}
          </nav>

          {/* Right Action Tools: Language Toggle & User Profile */}
          <div className="flex items-center gap-3">
            
            {/* Bilingual Toggle: EN | বাংলা */}
            <div className="flex items-center bg-slate-800 p-1 rounded-lg border border-slate-700">
              <button
                type="button"
                onClick={() => setLanguage('en')}
                className={`px-2 py-1 rounded text-xs font-bold transition-all ${
                  language === 'en'
                    ? 'bg-amber-500 text-slate-950 shadow'
                    : 'text-slate-400 hover:text-white'
                }`}
                title="Switch to English"
              >
                EN
              </button>
              <button
                type="button"
                onClick={() => setLanguage('bn')}
                className={`px-2 py-1 rounded text-xs font-bold transition-all ${
                  language === 'bn'
                    ? 'bg-amber-500 text-slate-950 shadow'
                    : 'text-slate-400 hover:text-white'
                }`}
                title="বাংলা ভাষায় দেখুন"
              >
                বাংলা
              </button>
            </div>

            {/* Sign Out Workflow */}
            <button
              type="button"
              onClick={async () => {
                await logout();
              }}
              className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-bold transition-all bg-red-950/40 hover:bg-red-900/70 border border-red-500/30 text-red-300 hover:text-red-100 shadow-sm"
              title={isBengali ? 'লগআউট করুন' : 'Sign Out of Banga Sena'}
            >
              <LogOut className="w-3.5 h-3.5" />
              <span className="hidden sm:inline">{isBengali ? 'লগআউট' : 'Sign Out'}</span>
            </button>

            {/* Cadre Profile Avatar & Role */}
            <div 
              onClick={() => setIsProfileModalOpen(true)}
              className="flex items-center gap-2 pl-2 border-l border-slate-800 cursor-pointer group"
              title={isBengali ? 'প্রোফাইল ও ছবি পরিবর্তন করুন' : 'View Profile & Update Avatar'}
            >
              <div className="relative">
                {user?.profileImage ? (
                  <img
                    src={user.profileImage}
                    alt={user.fullName || 'Cadre Avatar'}
                    className="w-9 h-9 rounded-full object-cover border-2 border-amber-500/50 group-hover:border-amber-400 transition-colors"
                  />
                ) : (
                  <div className="w-9 h-9 rounded-full bg-amber-500/20 border-2 border-amber-500/50 flex items-center justify-center text-amber-400 font-black text-xs group-hover:border-amber-400 transition-colors">
                    {user?.fullName?.charAt(0) || 'ব'}
                  </div>
                )}
                <span className="absolute bottom-0 right-0 w-2.5 h-2.5 bg-emerald-500 border-2 border-slate-900 rounded-full"></span>
              </div>

              <div className="hidden sm:block text-left">
                <div className="text-xs font-bold text-white group-hover:text-amber-400 transition-colors flex items-center gap-1">
                  <span>{user?.fullName?.split(' ')[0] || 'Cadre'}</span>
                  {user?.isVerified && (
                    <ShieldCheck className="w-3.5 h-3.5 text-amber-400" />
                  )}
                </div>
                <div className="text-[10px]">
                  <span className={`inline-block px-1 rounded text-[9px] border font-medium ${getRoleBadgeColor(user?.role)}`}>
                    {user?.role}
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Mobile Sub Navigation Bar */}
        <div className="lg:hidden flex items-center justify-between overflow-x-auto py-2 border-t border-slate-800/80 gap-2 no-scrollbar">
          {navItems.map((item) => {
            const Icon = item.icon;
            const isActive = activeTab === item.id;
            return (
              <button
                key={item.id}
                onClick={() => setActiveTab(item.id)}
                className={`flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg text-xs font-semibold whitespace-nowrap shrink-0 transition-all ${
                  isActive
                    ? 'bg-amber-500/20 text-amber-400 border border-amber-500/30'
                    : 'text-slate-400 hover:text-white'
                }`}
              >
                <Icon className="w-3.5 h-3.5" />
                <span>{item.label}</span>
              </button>
            );
          })}
        </div>
      </div>
    </header>
  );
};
