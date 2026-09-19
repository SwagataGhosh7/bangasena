import React, { useState, useRef, useEffect } from 'react';
import { useLanguage } from '../context/LanguageContext';
import { useAuth } from '../context/AuthContext';
import { 
  WEST_BENGAL_DISTRICTS, 
  LOK_SABHA_CONSTITUENCIES, 
  REGIONS_LIST 
} from '../data/westBengalData';
import { RoleType, RegionType } from '../types';
import { BangaSenaLogo } from './BangaSenaLogo';
import { 
  X, 
  User, 
  Mail, 
  Phone, 
  MapPin, 
  ShieldCheck, 
  Check, 
  Camera, 
  LogOut,
  UploadCloud,
  Calendar,
  AlertCircle
} from 'lucide-react';

export const ProfileModal: React.FC = () => {
  const { t, isBengali } = useLanguage();
  const { 
    user, 
    firebaseUser, 
    updateProfile, 
    updateAvatarFromMedia,
    isProfileModalOpen, 
    setIsProfileModalOpen, 
    logout 
  } = useAuth();

  const fileInputRef = useRef<HTMLInputElement>(null);

  const [formData, setFormData] = useState({
    fullName: user?.fullName || '',
    email: user?.email || '',
    phoneNumber: user?.phoneNumber || '',
    role: user?.role || 'Citizen',
    region: user?.region || 'Greater Kolkata',
    city: user?.city || 'Kolkata',
    district: user?.district || 'Kolkata',
    vidhanSabhaKendra: user?.vidhanSabhaKendra || 'Bhabanipur',
    lokSabhaKendra: user?.lokSabhaKendra || 'Kolkata Dakshin',
    profileImage: user?.profileImage || ''
  });

  const [isSaved, setIsSaved] = useState(false);
  const [avatarUploadMsg, setAvatarUploadMsg] = useState<string | null>(null);

  // Sync state whenever modal opens or user profile updates
  useEffect(() => {
    if (user) {
      setFormData({
        fullName: user.fullName || '',
        email: user.email || firebaseUser?.email || '',
        phoneNumber: user.phoneNumber || '',
        role: user.role || 'Citizen',
        region: user.region || 'Greater Kolkata',
        city: user.city || 'Kolkata',
        district: user.district || 'Kolkata',
        vidhanSabhaKendra: user.vidhanSabhaKendra || 'Bhabanipur',
        lokSabhaKendra: user.lokSabhaKendra || 'Kolkata Dakshin',
        profileImage: user.profileImage || ''
      });
    }
  }, [user, firebaseUser, isProfileModalOpen]);

  if (!isProfileModalOpen) return null;

  // Handler for uploading pictures directly from device/media
  const handleMediaFileSelect = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    // Check if file is image
    if (!file.type.startsWith('image/')) {
      alert(isBengali ? 'অনুগ্রহ করে একটি ছবি ফাইল নির্বাচন করুন' : 'Please select a valid image file');
      return;
    }

    const reader = new FileReader();
    reader.onload = async (event) => {
      const dataUrl = event.target?.result as string;
      if (dataUrl) {
        setFormData(prev => ({ ...prev, profileImage: dataUrl }));
        await updateAvatarFromMedia(dataUrl);
        setAvatarUploadMsg(isBengali ? 'প্রোফাইল ছবি সফলভাবে আপডেট হয়েছে' : 'Profile picture updated from media');
        setTimeout(() => setAvatarUploadMsg(null), 3000);
      }
    };
    reader.readAsDataURL(file);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    updateProfile(formData);
    setIsSaved(true);
    setTimeout(() => {
      setIsSaved(false);
      setIsProfileModalOpen(false);
    }, 1000);
  };

  return (
    <div className="fixed inset-0 z-50 bg-slate-950/80 backdrop-blur-sm flex items-center justify-center p-4 overflow-y-auto">
      <div className="bg-slate-900 border border-slate-700 rounded-2xl max-w-xl w-full p-6 shadow-2xl relative my-8">
        
        {/* Close button */}
        <button
          onClick={() => setIsProfileModalOpen(false)}
          className="absolute top-4 right-4 text-slate-400 hover:text-white bg-slate-800 p-1.5 rounded-full transition-colors"
        >
          <X className="w-5 h-5" />
        </button>

        {/* Modal Title */}
        <div className="flex items-center gap-2 mb-1">
          <BangaSenaLogo size={28} withRing={false} />
          <h3 className="text-xl font-black text-white">
            {isBengali ? 'বঙ্গ সেনা ক্যাডার প্রোফাইল' : 'Banga Sena Cadre Profile'}
          </h3>
        </div>
        <p className="text-slate-400 text-xs mb-5">
          {isBengali 
            ? 'আপনার দায়িত্বপ্রাপ্ত বিধানসভা ও লোকসভা কেন্দ্র এবং দলীয় পরিচয়' 
            : 'Constituency allocation, cadre credentials, and media avatar settings'}
        </p>

        {/* Real Authenticated Account Status & Sign Out Workflow */}
        <div className="mb-5 p-4 bg-slate-950/90 rounded-2xl border border-slate-800 flex flex-col sm:flex-row sm:items-center justify-between gap-3 shadow-inner">
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 rounded-xl bg-emerald-500/15 border border-emerald-500/30 flex items-center justify-center text-emerald-400 shrink-0">
              <ShieldCheck className="w-5 h-5" />
            </div>
            <div>
              <div className="flex items-center gap-1.5">
                <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse"></span>
                <span className="text-xs font-bold text-white">
                  {isBengali ? 'অনুমোদিত ক্যাডার অ্যাকাউন্ট' : 'Verified Cadre Account'}
                </span>
              </div>
              <span className="text-[11px] text-slate-400 block font-mono">
                {firebaseUser?.email || user?.email}
              </span>
            </div>
          </div>

          <button
            type="button"
            onClick={async () => {
              await logout();
            }}
            className="px-3.5 py-2 rounded-xl text-xs font-bold bg-red-950/60 hover:bg-red-900/90 border border-red-500/40 text-red-300 hover:text-red-100 transition-colors flex items-center justify-center gap-1.5 shadow-sm"
          >
            <LogOut className="w-4 h-4" />
            <span>{isBengali ? 'লগআউট করুন' : 'Sign Out'}</span>
          </button>
        </div>

        {/* Avatar Media Uploader Box */}
        <div className="mb-5 p-4 bg-slate-800/40 border border-slate-700/60 rounded-2xl flex flex-col sm:flex-row items-center gap-4">
          
          {/* Avatar Graphic */}
          <div className="relative group shrink-0">
            <div className="w-20 h-20 rounded-2xl overflow-hidden bg-slate-950 border-2 border-amber-500/60 shadow-lg flex items-center justify-center">
              {formData.profileImage ? (
                <img
                  src={formData.profileImage}
                  alt={formData.fullName || 'Cadre Photo'}
                  className="w-full h-full object-cover"
                />
              ) : (
                <BangaSenaLogo size={48} withRing={false} />
              )}
            </div>

            {/* Quick Camera Overlay Button */}
            <button
              type="button"
              onClick={() => fileInputRef.current?.click()}
              className="absolute -bottom-1.5 -right-1.5 bg-amber-500 hover:bg-amber-400 text-slate-950 p-2 rounded-xl shadow-md transition-transform hover:scale-110"
              title={isBengali ? 'মিডিয়া থেকে ছবি আপলোড করুন' : 'Select picture from your media'}
            >
              <Camera className="w-4 h-4" />
            </button>
          </div>

          {/* Hidden File Input for Device Media */}
          <input
            ref={fileInputRef}
            type="file"
            accept="image/*"
            onChange={handleMediaFileSelect}
            className="hidden"
          />

          <div className="flex-1 text-center sm:text-left">
            <h4 className="text-xs font-bold text-white flex items-center justify-center sm:justify-start gap-1.5">
              <span>{isBengali ? 'প্রোফাইল ছবি' : 'Profile Picture'}</span>
              <span className="text-[10px] bg-amber-500/20 text-amber-300 px-1.5 py-0.5 rounded font-medium">
                {isBengali ? 'ডিভাইস মিডিয়া' : 'Direct Media'}
              </span>
            </h4>
            <p className="text-[11px] text-slate-400 mt-1">
              {isBengali 
                ? 'আপনার ফোন বা কম্পিউটারের গ্যালারি/মিডিয়া থেকে সরাসরি ছবি নির্বাচন করে প্রোফাইল পিকচার হিসেবে যুক্ত করুন।' 
                : 'Upload or replace your cadre avatar directly by choosing an image from your device storage.'}
            </p>

            <button
              type="button"
              onClick={() => fileInputRef.current?.click()}
              className="mt-2.5 inline-flex items-center gap-1.5 px-3 py-1.5 bg-slate-800 hover:bg-slate-700 border border-slate-600 rounded-xl text-xs font-semibold text-amber-400 transition-colors"
            >
              <UploadCloud className="w-3.5 h-3.5" />
              <span>{isBengali ? 'মিডিয়া থেকে ছবি বাছুন' : 'Choose from Media'}</span>
            </button>

            {avatarUploadMsg && (
              <p className="text-[11px] text-emerald-400 font-semibold mt-1.5 flex items-center gap-1">
                <Check className="w-3 h-3" />
                <span>{avatarUploadMsg}</span>
              </p>
            )}
          </div>
        </div>

        {/* Profile Form */}
        <form onSubmit={handleSubmit} className="space-y-4 text-xs">
          
          {/* Full Name & Phone */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div>
              <label className="block text-slate-300 font-semibold mb-1">{t('fullName')}</label>
              <input
                type="text"
                required
                value={formData.fullName}
                onChange={(e) => setFormData({ ...formData, fullName: e.target.value })}
                className="w-full bg-slate-800 border border-slate-700 rounded-xl px-3 py-2 text-white focus:outline-none focus:border-amber-500"
              />
            </div>

            <div>
              <label className="block text-slate-300 font-semibold mb-1">{t('phone')}</label>
              <input
                type="text"
                value={formData.phoneNumber}
                onChange={(e) => setFormData({ ...formData, phoneNumber: e.target.value })}
                placeholder="+91..."
                className="w-full bg-slate-800 border border-slate-700 rounded-xl px-3 py-2 text-white focus:outline-none focus:border-amber-500"
              />
            </div>
          </div>

          {/* Email & Role */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div>
              <label className="block text-slate-300 font-semibold mb-1">{t('email')}</label>
              <input
                type="email"
                disabled
                value={formData.email}
                className="w-full bg-slate-950 border border-slate-800 rounded-xl px-3 py-2 text-slate-400 cursor-not-allowed"
                title="Email is synchronized with your Firebase Auth account"
              />
            </div>

            <div>
              <label className="block text-slate-300 font-semibold mb-1">{t('role')}</label>
              <select
                value={formData.role}
                onChange={(e) => setFormData({ ...formData, role: e.target.value as RoleType })}
                className="w-full bg-slate-800 border border-slate-700 rounded-xl px-3 py-2 text-white focus:outline-none focus:border-amber-500 cursor-pointer"
              >
                <option value="Party Lead">Party Lead (দলীয় নেতৃত্ব)</option>
                <option value="Candidate">Candidate (প্রার্থী)</option>
                <option value="Volunteer">Volunteer (স্বেচ্ছাসেবক)</option>
                <option value="Citizen">Citizen (নাগরিক)</option>
              </select>
            </div>
          </div>

          {/* Region & District */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div>
              <label className="block text-slate-300 font-semibold mb-1">{t('region')}</label>
              <select
                value={formData.region}
                onChange={(e) => setFormData({ ...formData, region: e.target.value as RegionType })}
                className="w-full bg-slate-800 border border-slate-700 rounded-xl px-3 py-2 text-white focus:outline-none focus:border-amber-500 cursor-pointer"
              >
                {REGIONS_LIST.map((reg) => (
                  <option key={reg} value={reg}>{reg}</option>
                ))}
              </select>
            </div>

            <div>
              <label className="block text-slate-300 font-semibold mb-1">{t('districtLabel')}</label>
              <select
                value={formData.district}
                onChange={(e) => setFormData({ ...formData, district: e.target.value })}
                className="w-full bg-slate-800 border border-slate-700 rounded-xl px-3 py-2 text-white focus:outline-none focus:border-amber-500 cursor-pointer"
              >
                {WEST_BENGAL_DISTRICTS.map((d) => (
                  <option key={d.id} value={d.name}>
                    {isBengali ? d.nameBn : d.name}
                  </option>
                ))}
              </select>
            </div>
          </div>

          {/* Vidhan Sabha & Lok Sabha */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div>
              <label className="block text-slate-300 font-semibold mb-1">{t('assemblySeat')}</label>
              <input
                type="text"
                value={formData.vidhanSabhaKendra}
                onChange={(e) => setFormData({ ...formData, vidhanSabhaKendra: e.target.value })}
                placeholder="e.g., Bhabanipur, Nandigram, Siliguri"
                className="w-full bg-slate-800 border border-slate-700 rounded-xl px-3 py-2 text-white focus:outline-none focus:border-amber-500"
              />
            </div>

            <div>
              <label className="block text-slate-300 font-semibold mb-1">{t('parliamentSeat')}</label>
              <select
                value={formData.lokSabhaKendra}
                onChange={(e) => setFormData({ ...formData, lokSabhaKendra: e.target.value })}
                className="w-full bg-slate-800 border border-slate-700 rounded-xl px-3 py-2 text-white focus:outline-none focus:border-amber-500 cursor-pointer"
              >
                {LOK_SABHA_CONSTITUENCIES.map((ls) => (
                  <option key={ls} value={ls}>{ls}</option>
                ))}
              </select>
            </div>
          </div>

          {/* Action Buttons */}
          <div className="flex items-center justify-end gap-3 pt-4 border-t border-slate-800">
            <button
              type="button"
              onClick={() => setIsProfileModalOpen(false)}
              className="bg-slate-800 hover:bg-slate-700 text-slate-300 font-bold px-4 py-2 rounded-xl text-xs transition-colors"
            >
              {t('close')}
            </button>

            <button
              type="submit"
              className="bg-gradient-to-r from-amber-500 to-orange-500 hover:from-amber-400 hover:to-orange-400 text-slate-950 font-black px-5 py-2.5 rounded-xl text-xs transition-all flex items-center gap-1.5 shadow-md shadow-amber-500/20"
            >
              {isSaved ? <Check className="w-4 h-4 text-slate-950" /> : null}
              <span>{isSaved ? t('profileUpdatedSuccess') : t('saveProfile')}</span>
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};
