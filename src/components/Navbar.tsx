import React from 'react';
import { useLanguage } from '../context/LanguageContext';
import { useAuth } from '../context/AuthContext';
import { BangaSenaLogo } from './BangaSenaLogo';
import { 
  BarChart3, 
  MapPin, 
  MessageSquare, 
  Video, 
  User, 
  ShieldCheck, 
  Languages, 
  Radio,
  LogOut,
  Newspaper,
  Landmark,
  Scale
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
      case 'Administrator':
        return 'bg-red-50 text-red-700 border-red-200';
      case 'Party Lead':
        return 'bg-orange-50 text-orange-700 border-orange-200';
      case 'Candidate':
        return 'bg-emerald-50 text-emerald-700 border-emerald-200';
      case 'Volunteer':
        return 'bg-blue-50 text-blue-700 border-blue-200';
      default:
        return 'bg-slate-100 text-slate-700 border-slate-200';
    }
  };

  const navItems = [
    { id: 'dashboard', label: t('navDashboard'), icon: BarChart3 },
    { id: 'seats', label: t('navSeats'), icon: MapPin },
    { id: 'government', label: isBengali ? 'সরকার গঠন' : 'Government', icon: Landmark },
    { id: 'news', label: isBengali ? 'সংবাদ স্টুডিও' : 'News Studio', icon: Newspaper },
    { id: 'chat', label: t('navChat'), icon: MessageSquare, badge: unreadCount > 0 ? unreadCount : undefined },
    { id: 'video', label: t('navVideo'), icon: Video },
    { id: 'legal', label: isBengali ? 'আইন ও উৎস' : 'Legal & Sources', icon: Scale },
  ];
  const accessibleNavItems = user?.role === 'Administrator'
    ? [...navItems, { id: 'assets', label: isBengali ? 'সম্পদ লাইসেন্স' : 'Asset Licenses', icon: ShieldCheck }]
    : navItems;

  return (
    <header className="sticky top-0 z-50 bg-white/95 backdrop-blur border-b border-orange-100 shadow-sm">
      {/* Top Banner with Slogans & Regional Bengali Pride */}
      <div className="bg-gradient-to-r from-orange-600 via-orange-500 to-amber-500 text-white font-semibold px-4 py-1.5 text-xs flex justify-between items-center shadow-inner">
        <div className="flex items-center gap-3 tracking-wide">
          <span className="font-bold flex items-center gap-1.5">
            <span className="inline-block w-2 h-2 rounded-full bg-white animate-pulse"></span>
            {isBengali ? 'জয় বঙ্গ মাতা' : 'Jai Banga Mata'}
          </span>
          <span className="hidden sm:inline text-orange-200">|</span>
          <span className="hidden sm:inline text-orange-50">
            {isBengali ? 'বাঙালির সাথে, বাঙালির পাশে' : 'Bangalir Sathe, Bangalir Pashe'}
          </span>
        </div>

        {/* Live Network & User Status */}
        <div className="flex items-center gap-3">
          <div className="flex items-center gap-1 text-[11px] text-white bg-black/15 px-2.5 py-0.5 rounded-full font-medium backdrop-blur-xs">
            <Radio className="w-3 h-3 text-white animate-pulse" />
            <span>Live Relay: {onlineCount} Active</span>
          </div>

          <div className="hidden md:flex items-center gap-1.5 text-[11px] text-white font-semibold bg-black/15 px-2.5 py-0.5 rounded backdrop-blur-xs">
            <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse"></span>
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
                <h1 className="text-lg sm:text-xl font-black tracking-tight text-slate-900 group-hover:text-orange-600 transition-colors">
                  {isBengali ? 'বঙ্গ সেনা' : 'Banga Sena'}
                </h1>
                <span className="text-[10px] bg-orange-50 text-orange-700 font-mono px-1.5 py-0.5 rounded border border-orange-200 font-bold">
                  2026 HQ
                </span>
              </div>
              <p className="text-[11px] text-slate-500 hidden sm:block font-medium">
                {isBengali ? 'পশ্চিমবঙ্গ নির্বাচনী রণকৌশল ও ক্যাডার প্ল্যাটফর্ম' : 'West Bengal Strategic Political Tech HQ'}
              </p>
            </div>
          </div>

          {/* Navigation Links */}
          <nav className="hidden lg:flex items-center gap-1.5">
            {accessibleNavItems.map((item) => {
              const Icon = item.icon;
              const isActive = activeTab === item.id;
              return (
                <button
                  key={item.id}
                  onClick={() => setActiveTab(item.id)}
                  className={`relative flex items-center gap-2 px-3.5 py-2 rounded-xl text-xs font-bold transition-all ${
                    isActive
                      ? 'bg-orange-500 text-white shadow-md shadow-orange-500/25'
                      : 'text-slate-600 hover:text-orange-600 hover:bg-orange-50/80 border border-transparent'
                  }`}
                >
                  <Icon className={`w-4 h-4 ${isActive ? 'text-white' : 'text-slate-500'}`} />
                  <span>{item.label}</span>
                  {item.badge && (
                    <span className={`ml-1 px-1.5 py-0.2 text-[10px] font-bold rounded-full ${
                      isActive ? 'bg-white text-orange-600' : 'bg-orange-500 text-white'
                    }`}>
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
            <div className="flex items-center bg-orange-50/70 p-1 rounded-xl border border-orange-200/80">
              <button
                type="button"
                onClick={() => setLanguage('en')}
                className={`px-2.5 py-1 rounded-lg text-xs font-bold transition-all ${
                  language === 'en'
                    ? 'bg-orange-500 text-white shadow-sm'
                    : 'text-slate-600 hover:text-orange-600'
                }`}
                title="Switch to English"
              >
                EN
              </button>
              <button
                type="button"
                onClick={() => setLanguage('bn')}
                className={`px-2.5 py-1 rounded-lg text-xs font-bold transition-all ${
                  language === 'bn'
                    ? 'bg-orange-500 text-white shadow-sm'
                    : 'text-slate-600 hover:text-orange-600'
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
              className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-bold transition-all bg-red-50 hover:bg-red-100 border border-red-200 text-red-600 hover:text-red-700 shadow-xs"
              title={isBengali ? 'লগআউট করুন' : 'Sign Out of Banga Sena'}
            >
              <LogOut className="w-3.5 h-3.5" />
              <span className="hidden sm:inline">{isBengali ? 'লগআউট' : 'Sign Out'}</span>
            </button>

            {/* Cadre Profile Avatar & Role */}
            <div 
              onClick={() => setIsProfileModalOpen(true)}
              className="flex items-center gap-2 pl-2 border-l border-orange-100 cursor-pointer group"
              title={isBengali ? 'প্রোফাইল ও ছবি পরিবর্তন করুন' : 'View Profile & Update Avatar'}
            >
              <div className="relative">
                {user?.profileImage ? (
                  <img
                    src={user.profileImage}
                    alt={user.fullName || 'Cadre Avatar'}
                    className="w-9 h-9 rounded-full object-cover border-2 border-orange-400 group-hover:border-orange-500 transition-colors shadow-xs"
                  />
                ) : (
                  <div className="w-9 h-9 rounded-full bg-orange-100 border-2 border-orange-300 flex items-center justify-center text-orange-600 font-black text-xs group-hover:border-orange-500 transition-colors">
                    {user?.fullName?.charAt(0) || 'ব'}
                  </div>
                )}
                <span className="absolute bottom-0 right-0 w-2.5 h-2.5 bg-emerald-500 border-2 border-white rounded-full"></span>
              </div>

              <div className="hidden sm:block text-left">
                <div className="text-xs font-bold text-slate-900 group-hover:text-orange-600 transition-colors flex items-center gap-1">
                  <span>{user?.fullName?.split(' ')[0] || 'Cadre'}</span>
                  {user?.isVerified && (
                    <ShieldCheck className="w-3.5 h-3.5 text-orange-600" />
                  )}
                </div>
                <div className="text-[10px]">
                  <span className={`inline-block px-1.5 py-0.2 rounded text-[9px] border font-semibold ${getRoleBadgeColor(user?.role)}`}>
                    {user?.role}
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Mobile Sub Navigation Bar */}
        <div className="lg:hidden flex items-center justify-between overflow-x-auto py-2 border-t border-orange-100 gap-2 no-scrollbar">
          {accessibleNavItems.map((item) => {
            const Icon = item.icon;
            const isActive = activeTab === item.id;
            return (
              <button
                key={item.id}
                onClick={() => setActiveTab(item.id)}
                className={`flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-bold whitespace-nowrap shrink-0 transition-all ${
                  isActive
                    ? 'bg-orange-500 text-white shadow-sm'
                    : 'text-slate-600 hover:text-orange-600 hover:bg-orange-50'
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
