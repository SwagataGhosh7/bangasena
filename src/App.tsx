import React, { useState } from 'react';
import { LanguageProvider, useLanguage } from './context/LanguageContext';
import { AuthProvider, useAuth } from './context/AuthContext';
import { Navbar } from './components/Navbar';
import { ElectoralDashboard } from './components/ElectoralDashboard';
import { SeatExplorer } from './components/SeatExplorer';
import { LiveChatRoom } from './components/LiveChatRoom';
import { VideoConference } from './components/VideoConference';
import { ProfileModal } from './components/ProfileModal';
import { FirebaseAuthGate } from './components/FirebaseAuthGate';
import { BangaSenaLogo } from './components/BangaSenaLogo';
import { DisclaimerBanner } from './components/DisclaimerBanner';
import { NewsStudio } from './components/NewsStudio';
import { GovernmentStudio } from './components/GovernmentStudio';
import { LegalHub } from './components/LegalHub';
import { AssetLicenceManager } from './components/AssetLicenceManager';

const MainAppContent: React.FC = () => {
  const { isBengali } = useLanguage();
  const { firebaseUser, isLoadingAuth, user } = useAuth();
  const userRoleCanManageAssets = () => user?.role === 'Administrator';

  const [activeTab, setActiveTab] = useState<string>('dashboard');
  const [selectedDistrictFilter, setSelectedDistrictFilter] = useState<string>('All');
  const [onlineCount, setOnlineCount] = useState<number>(4);

  const handleDistrictSelectFromDashboard = (districtName: string) => {
    setSelectedDistrictFilter(districtName);
    setActiveTab('seats');
  };

  // 1. Loading Authentication State
  if (isLoadingAuth) {
    return (
      <div className="min-h-screen bg-white flex flex-col items-center justify-center p-4 text-center">
        <BangaSenaLogo size={90} />
        <h2 className="text-xl font-black text-slate-900 mt-5 tracking-tight">
          {isBengali ? 'বঙ্গ সেনা পোর্টাল চালু হচ্ছে...' : 'Initializing Banga Sena...'}
        </h2>
        <p className="text-xs text-orange-600 mt-1 font-semibold tracking-wide">
          {isBengali ? 'ক্যাডার প্রমাণীকরণ যাচাই করা হচ্ছে' : 'Verifying Cadre Credentials'}
        </p>
        <div className="w-48 h-1.5 bg-orange-100 rounded-full mt-5 overflow-hidden">
          <div className="w-full h-full bg-gradient-to-r from-orange-500 to-amber-500 animate-pulse"></div>
        </div>
      </div>
    );
  }

  // 2. Auth Guard: No one can access the application without Firebase Authentication!
  if (!firebaseUser) {
    return <FirebaseAuthGate />;
  }

  // 3. Authenticated Cadre Application
  return (
    <div className="min-h-screen bg-[#FFFDFB] text-slate-800 flex flex-col font-sans selection:bg-orange-500 selection:text-white">
      
      {/* Top Navbar with Sign Out workflow */}
      <Navbar 
        activeTab={activeTab} 
        setActiveTab={setActiveTab} 
        onlineCount={onlineCount}
      />

      {/* Main Container */}
      <main className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 pt-6">
        <DisclaimerBanner />
        
        {/* Render Tab Content */}
        {activeTab === 'dashboard' && (
          <ElectoralDashboard 
            onSelectDistrict={handleDistrictSelectFromDashboard}
            onExploreSeats={() => setActiveTab('seats')}
          />
        )}

        {activeTab === 'seats' && (
          <SeatExplorer initialDistrict={selectedDistrictFilter} />
        )}

        {activeTab === 'chat' && (
          <LiveChatRoom />
        )}

        {activeTab === 'video' && (
          <VideoConference />
        )}

        {activeTab === 'government' && <GovernmentStudio />}
        {activeTab === 'news' && <NewsStudio />}
        {activeTab === 'legal' && <LegalHub />}
        {activeTab === 'assets' && userRoleCanManageAssets() && <AssetLicenceManager />}

      </main>

      {/* Profile & Avatar Customization Modal */}
      <ProfileModal />

      {/* Footer */}
      <footer className="bg-white border-t border-orange-100 py-8 px-4 text-center text-xs text-slate-500 mt-auto shadow-sm">
        <div className="max-w-7xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-2">
            <BangaSenaLogo size={28} withRing={false} />
            <span className="font-bold text-slate-900 text-sm">
              {isBengali ? 'বঙ্গ সেনা' : 'Banga Sena'} (WB-2026)
            </span>
            <span className="text-orange-300">|</span>
            <span className="text-orange-600 font-bold">
              {isBengali ? 'জয় বঙ্গ মাতা' : 'Jai Banga Mata'}
            </span>
          </div>

          <div className="text-slate-600 font-medium">
            {isBengali ? 'বাঙালির সাথে, বাঙালির পাশে — সর্বস্বত্ব সংরক্ষিত ২০২৬' : 'Bangalir Sathe, Bangalir Pashe — Dedicated to Bengal\'s Progress 2026'}
          </div>

          <div className="flex items-center gap-3 text-slate-500">
            <span className="flex items-center gap-1.5 font-medium bg-orange-50 px-2.5 py-1 rounded-full border border-orange-100 text-orange-700">
              <span className="w-2 h-2 rounded-full bg-emerald-500"></span>
              294 Assembly / 42 WB / 543 India
            </span>
          </div>
        </div>
      </footer>
    </div>
  );
};

export const App: React.FC = () => {
  return (
    <LanguageProvider>
      <AuthProvider>
        <MainAppContent />
      </AuthProvider>
    </LanguageProvider>
  );
};

export default App;
