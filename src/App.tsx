import React, { useState } from 'react';
import { LanguageProvider, useLanguage } from './context/LanguageContext';
import { AuthProvider, useAuth } from './context/AuthContext';
import { Navbar } from './components/Navbar';
import { ElectoralDashboard } from './components/ElectoralDashboard';
import { SeatExplorer } from './components/SeatExplorer';
import { LiveChatRoom } from './components/LiveChatRoom';
import { VideoConference } from './components/VideoConference';
import { SchemaViewer } from './components/SchemaViewer';
import { ProfileModal } from './components/ProfileModal';
import { FirebaseAuthGate } from './components/FirebaseAuthGate';
import { BangaSenaLogo } from './components/BangaSenaLogo';

const MainAppContent: React.FC = () => {
  const { isBengali } = useLanguage();
  const { firebaseUser, isLoadingAuth } = useAuth();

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
      <div className="min-h-screen bg-slate-950 flex flex-col items-center justify-center p-4 text-center">
        <BangaSenaLogo size={80} />
        <h2 className="text-xl font-bold text-white mt-4 tracking-tight">
          {isBengali ? 'বঙ্গ সেনা পোর্টাল চালু হচ্ছে...' : 'Initializing Banga Sena...'}
        </h2>
        <p className="text-xs text-amber-400 mt-1 font-mono">
          {isBengali ? 'ক্যাডার প্রমাণীকরণ যাচাই করা হচ্ছে' : 'Verifying Cadre Credentials'}
        </p>
        <div className="w-40 h-1 bg-slate-800 rounded-full mt-5 overflow-hidden">
          <div className="w-full h-full bg-amber-500 animate-pulse"></div>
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
    <div className="min-h-screen bg-slate-950 text-slate-100 flex flex-col font-sans selection:bg-amber-500 selection:text-slate-950">
      
      {/* Top Navbar with Sign Out workflow */}
      <Navbar 
        activeTab={activeTab} 
        setActiveTab={setActiveTab} 
        onlineCount={onlineCount}
      />

      {/* Main Container */}
      <main className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 pt-6">
        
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

        {activeTab === 'schemas' && (
          <SchemaViewer />
        )}

      </main>

      {/* Profile & Avatar Customization Modal */}
      <ProfileModal />

      {/* Footer */}
      <footer className="bg-slate-900 border-t border-slate-800 py-8 px-4 text-center text-xs text-slate-400 mt-auto">
        <div className="max-w-7xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-2">
            <BangaSenaLogo size={28} withRing={false} />
            <span className="font-bold text-white text-sm">
              {isBengali ? 'বঙ্গ সেনা' : 'Banga Sena'} (WB-2026)
            </span>
            <span className="text-slate-500">|</span>
            <span className="text-amber-400 font-medium">
              {isBengali ? 'জয় বঙ্গ মাতা' : 'Jai Banga Mata'}
            </span>
          </div>

          <div className="text-slate-400">
            {isBengali ? 'বাঙালির সাথে, বাঙালির পাশে — সর্বস্বত্ব সংরক্ষিত ২০২৬' : 'Bangalir Sathe, Bangalir Pashe — Dedicated to Bengal\'s Progress 2026'}
          </div>

          <div className="flex items-center gap-3 text-slate-500">
            <span className="flex items-center gap-1">
              <span className="w-2 h-2 rounded-full bg-emerald-400"></span>
              294 VS & 42 LS Active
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
