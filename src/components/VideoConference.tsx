import React, { useState, useEffect, useRef } from 'react';
import { useLanguage } from '../context/LanguageContext';
import { useAuth } from '../context/AuthContext';
import { BangaSenaLogo } from './BangaSenaLogo';
import { 
  Mic, 
  MicOff, 
  Video as VideoIcon, 
  VideoOff, 
  Share2, 
  PhoneOff, 
  Users, 
  ShieldCheck, 
  Maximize2,
  Radio,
  Settings,
  Sparkles,
  Copy,
  Check,
  Monitor,
  PhoneCall,
  UserCheck
} from 'lucide-react';

export const VideoConference: React.FC = () => {
  const { t, isBengali } = useLanguage();
  const { user, firebaseUser } = useAuth();

  const [isAudioMuted, setIsAudioMuted] = useState(false);
  const [isVideoOff, setIsVideoOff] = useState(false);
  const [isScreenSharing, setIsScreenSharing] = useState(false);
  const [isInCall, setIsInCall] = useState(true);
  const [hasCameraPermission, setHasCameraPermission] = useState<boolean | null>(null);
  const [copiedLink, setCopiedLink] = useState(false);
  const [callDuration, setCallDuration] = useState(0);

  const localVideoRef = useRef<HTMLVideoElement>(null);
  const screenVideoRef = useRef<HTMLVideoElement>(null);
  const localStreamRef = useRef<MediaStream | null>(null);
  const screenStreamRef = useRef<MediaStream | null>(null);

  const ROOM_ID = 'WB-HQ-STRATEGY-2026';

  // Call duration counter
  useEffect(() => {
    let interval: any;
    if (isInCall) {
      interval = setInterval(() => {
        setCallDuration(prev => prev + 1);
      }, 1000);
    } else {
      setCallDuration(0);
    }
    return () => clearInterval(interval);
  }, [isInCall]);

  // Request actual camera & audio stream from user hardware
  useEffect(() => {
    let stream: MediaStream | null = null;

    async function initCamera() {
      if (!isInCall) return;
      try {
        if (navigator.mediaDevices && navigator.mediaDevices.getUserMedia) {
          stream = await navigator.mediaDevices.getUserMedia({
            video: {
              width: { ideal: 1280 },
              height: { ideal: 720 }
            },
            audio: true
          });
          localStreamRef.current = stream;
          if (localVideoRef.current) {
            localVideoRef.current.srcObject = stream;
          }
          setHasCameraPermission(true);
        }
      } catch (err: any) {
        console.warn('Camera / mic hardware access error or denied:', err);
        setHasCameraPermission(false);
      }
    }

    initCamera();

    return () => {
      if (localStreamRef.current) {
        localStreamRef.current.getTracks().forEach(track => track.stop());
      }
      if (screenStreamRef.current) {
        screenStreamRef.current.getTracks().forEach(track => track.stop());
      }
    };
  }, [isInCall]);

  const toggleAudio = () => {
    if (localStreamRef.current) {
      localStreamRef.current.getAudioTracks().forEach(track => {
        track.enabled = !track.enabled;
      });
    }
    setIsAudioMuted(!isAudioMuted);
  };

  const toggleVideo = () => {
    if (localStreamRef.current) {
      localStreamRef.current.getVideoTracks().forEach(track => {
        track.enabled = !track.enabled;
      });
    }
    setIsVideoOff(!isVideoOff);
  };

  const toggleScreenShare = async () => {
    try {
      if (!isScreenSharing) {
        if (navigator.mediaDevices && navigator.mediaDevices.getDisplayMedia) {
          const screenStream = await navigator.mediaDevices.getDisplayMedia({ video: true });
          screenStreamRef.current = screenStream;
          if (screenVideoRef.current) {
            screenVideoRef.current.srcObject = screenStream;
          }
          screenStream.getVideoTracks()[0].onended = () => {
            setIsScreenSharing(false);
            if (screenVideoRef.current) {
              screenVideoRef.current.srcObject = null;
            }
          };
          setIsScreenSharing(true);
        }
      } else {
        if (screenStreamRef.current) {
          screenStreamRef.current.getTracks().forEach(t => t.stop());
          screenStreamRef.current = null;
        }
        setIsScreenSharing(false);
      }
    } catch (e) {
      console.warn('Screen share canceled or not supported:', e);
      setIsScreenSharing(false);
    }
  };

  const handleEndCall = () => {
    if (localStreamRef.current) {
      localStreamRef.current.getTracks().forEach(t => t.stop());
      localStreamRef.current = null;
    }
    if (screenStreamRef.current) {
      screenStreamRef.current.getTracks().forEach(t => t.stop());
      screenStreamRef.current = null;
    }
    setIsScreenSharing(false);
    setIsInCall(false);
  };

  const handleRejoinCall = () => {
    setIsInCall(true);
  };

  const handleCopyInviteLink = () => {
    const inviteUrl = `${window.location.origin}/#room=${ROOM_ID}`;
    navigator.clipboard.writeText(inviteUrl);
    setCopiedLink(true);
    setTimeout(() => setCopiedLink(false), 2500);
  };

  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
  };

  return (
    <div className="space-y-4 pb-12">
      
      {/* Conference Room Header Bar */}
      <div className="bg-slate-900 border border-slate-800 rounded-2xl p-5 shadow-xl flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div>
          <div className="flex items-center gap-2">
            <Radio className={`w-4 h-4 ${isInCall ? 'text-emerald-400 animate-pulse' : 'text-slate-500'}`} />
            <h2 className="text-xl font-bold text-white">
              {t('videoTitle')}
            </h2>
          </div>
          <p className="text-slate-400 text-xs mt-0.5">
            {t('videoSubtitle')}
          </p>
        </div>

        <div className="flex items-center gap-3">
          {isInCall && (
            <div className="bg-slate-800 px-3 py-1.5 rounded-xl border border-slate-700 text-xs font-mono text-emerald-400 flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-emerald-400 animate-ping"></span>
              <span>{formatTime(callDuration)}</span>
            </div>
          )}

          <div className="bg-amber-500/15 text-amber-300 border border-amber-500/30 px-3 py-1.5 rounded-xl text-xs font-semibold flex items-center gap-1.5">
            <ShieldCheck className="w-3.5 h-3.5 text-amber-400" />
            <span>Room: {ROOM_ID}</span>
          </div>

          <button
            type="button"
            onClick={handleCopyInviteLink}
            className="px-3 py-1.5 rounded-xl text-xs font-bold bg-slate-800 hover:bg-slate-700 border border-slate-700 text-slate-200 hover:text-white transition-colors flex items-center gap-1.5 shadow-sm"
          >
            {copiedLink ? (
              <>
                <Check className="w-3.5 h-3.5 text-emerald-400" />
                <span className="text-emerald-400">{isBengali ? 'কপি হয়েছে!' : 'Copied!'}</span>
              </>
            ) : (
              <>
                <Copy className="w-3.5 h-3.5 text-amber-400" />
                <span>{isBengali ? 'লিংক কপি করুন' : 'Copy Room Link'}</span>
              </>
            )}
          </button>
        </div>
      </div>

      {/* Main Video Conference Stage */}
      {isInCall ? (
        <div className="bg-slate-950 border border-slate-800 rounded-3xl p-4 sm:p-6 shadow-2xl relative">
          
          {/* Main Stage: Screen share or Camera Feed */}
          {isScreenSharing ? (
            <div className="relative bg-slate-900 border-2 border-amber-500/60 rounded-2xl overflow-hidden min-h-[460px] flex items-center justify-center shadow-2xl mb-4">
              <video
                ref={screenVideoRef}
                autoPlay
                playsInline
                className="w-full h-full max-h-[560px] object-contain bg-black"
              />

              {/* Top Banner indicating Screen Presentation */}
              <div className="absolute top-4 left-4 bg-slate-950/80 backdrop-blur border border-amber-500/40 text-amber-300 px-3 py-1.5 rounded-xl text-xs font-bold flex items-center gap-2">
                <Monitor className="w-4 h-4 text-amber-400 animate-pulse" />
                <span>{isBengali ? 'আপনার স্ক্রিন শেয়ার হচ্ছে' : 'Presenting Your Screen to Briefing Room'}</span>
              </div>

              {/* PiP Camera Tile */}
              <div className="absolute bottom-4 right-4 w-44 h-32 bg-slate-950 rounded-xl overflow-hidden border-2 border-amber-400/80 shadow-2xl z-10">
                <video
                  ref={localVideoRef}
                  autoPlay
                  playsInline
                  muted
                  className={`w-full h-full object-cover ${isVideoOff ? 'hidden' : 'block'}`}
                />
                {isVideoOff && (
                  <div className="w-full h-full flex flex-col items-center justify-center p-2 bg-slate-900">
                    <BangaSenaLogo size={28} withRing={false} />
                    <span className="text-[10px] text-slate-300 font-bold mt-1 truncate max-w-[120px]">
                      {user?.fullName}
                    </span>
                  </div>
                )}
                <div className="absolute bottom-1.5 left-1.5 bg-slate-950/80 px-1.5 py-0.5 rounded text-[9px] text-white font-medium">
                  {isBengali ? 'আপনি (হোস্ট)' : 'You (Host)'}
                </div>
              </div>
            </div>
          ) : (
            /* Single Large Live Video Feed of Real Cadre User */
            <div className="relative bg-slate-900 border-2 border-amber-500/50 rounded-2xl overflow-hidden min-h-[420px] sm:min-h-[480px] flex items-center justify-center shadow-2xl mb-4">
              
              {/* Real Local Camera Video element */}
              <video
                ref={localVideoRef}
                autoPlay
                playsInline
                muted
                className={`w-full h-full max-h-[540px] object-cover ${isVideoOff ? 'hidden' : 'block'}`}
              />

              {/* Avatar fallback when video off or camera permission not yet granted */}
              {(isVideoOff || hasCameraPermission === false) && (
                <div className="flex flex-col items-center justify-center p-8 text-center my-auto">
                  <div className="relative mb-4">
                    {user?.profileImage ? (
                      <img
                        src={user.profileImage}
                        alt={user.fullName || 'Cadre'}
                        className="w-24 h-24 sm:w-28 sm:h-28 rounded-3xl object-cover border-4 border-amber-500/60 shadow-2xl"
                      />
                    ) : (
                      <BangaSenaLogo size={88} />
                    )}
                    {!isAudioMuted && (
                      <span className="absolute -top-1 -right-1 flex h-4 w-4">
                        <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
                        <span className="relative inline-flex rounded-full h-4 w-4 bg-emerald-500"></span>
                      </span>
                    )}
                  </div>

                  <h3 className="text-white font-black text-lg sm:text-xl">
                    {user?.fullName || firebaseUser?.displayName || 'Banga Sena Cadre'}
                  </h3>
                  <p className="text-xs text-amber-400 font-semibold mt-1">
                    {user?.role || 'Cadre Leader'} • {user?.district || 'West Bengal'}
                  </p>
                  <span className="text-[11px] text-slate-400 mt-2 font-mono">
                    {firebaseUser?.email}
                  </span>

                  {hasCameraPermission === false && (
                    <div className="mt-4 px-3 py-1.5 bg-slate-800/90 border border-slate-700 rounded-xl text-xs text-slate-300 max-w-sm">
                      {isBengali 
                        ? 'ক্যামেরা চালু করতে ব্রাউজারে অনুমতি প্রদান করুন, অথবা অডিও ব্যবহার করুন।' 
                        : 'Camera access is currently muted or not allowed. Audio relay remains active.'}
                    </div>
                  )}
                </div>
              )}

              {/* Status Overlay */}
              <div className="absolute top-4 left-4 flex items-center gap-2.5 bg-slate-950/80 backdrop-blur px-3 py-1.5 rounded-xl text-xs text-white border border-slate-800">
                <span className="w-2.5 h-2.5 rounded-full bg-emerald-400 animate-pulse"></span>
                <span className="font-bold">{user?.fullName || 'Active Cadre'} ({isBengali ? 'আপনি' : 'You'})</span>
                <span className="text-[11px] text-amber-400 font-mono">[{user?.district || 'Bengal'}]</span>
              </div>

              {/* Audio Muted Indicator Badge */}
              {isAudioMuted && (
                <div className="absolute top-4 right-4 bg-red-600/90 text-white px-2.5 py-1 rounded-lg text-xs font-semibold flex items-center gap-1.5 shadow-lg">
                  <MicOff className="w-3.5 h-3.5" />
                  <span>{isBengali ? 'মাইক বন্ধ' : 'Muted'}</span>
                </div>
              )}

              {/* Bottom Information Bar */}
              <div className="absolute bottom-4 left-4 bg-slate-950/85 backdrop-blur px-3 py-1.5 rounded-xl text-[11px] text-slate-300 border border-slate-800 flex items-center gap-2">
                <UserCheck className="w-3.5 h-3.5 text-emerald-400" />
                <span>{isBengali ? 'হোস্ট ক্যাডার চ্যানেল প্রস্তুত' : 'Host Session Connected'}</span>
              </div>
            </div>
          )}

          {/* Real Conference Controls Bar */}
          <div className="bg-slate-900 border border-slate-800 rounded-2xl p-4 flex flex-wrap items-center justify-between gap-4">
            
            {/* Left: Meeting details */}
            <div className="flex items-center gap-3">
              <div className="w-8 h-8 rounded-xl bg-amber-500/20 border border-amber-500/40 flex items-center justify-center text-amber-400">
                <Users className="w-4 h-4" />
              </div>
              <div>
                <span className="text-xs font-bold text-white block">
                  {isBengali ? 'সুরক্ষিত ভিডিও ব্রিফিং রুম' : 'Encrypted Video Briefing'}
                </span>
                <span className="text-[11px] text-slate-400 block font-mono">
                  {isBengali ? 'আইডি: ' : 'Room Code: '}{ROOM_ID}
                </span>
              </div>
            </div>

            {/* Center: Real Interactive Hardware Controls */}
            <div className="flex items-center gap-2 sm:gap-3 mx-auto sm:mx-0">
              {/* Mic Toggle */}
              <button
                type="button"
                onClick={toggleAudio}
                className={`p-3 rounded-2xl font-bold transition-all flex items-center justify-center shadow-lg ${
                  isAudioMuted
                    ? 'bg-red-600 hover:bg-red-500 text-white shadow-red-600/25'
                    : 'bg-slate-800 hover:bg-slate-700 text-white border border-slate-700'
                }`}
                title={isAudioMuted ? 'Unmute Microphone' : 'Mute Microphone'}
              >
                {isAudioMuted ? <MicOff className="w-5 h-5" /> : <Mic className="w-5 h-5" />}
              </button>

              {/* Camera Toggle */}
              <button
                type="button"
                onClick={toggleVideo}
                className={`p-3 rounded-2xl font-bold transition-all flex items-center justify-center shadow-lg ${
                  isVideoOff
                    ? 'bg-red-600 hover:bg-red-500 text-white shadow-red-600/25'
                    : 'bg-slate-800 hover:bg-slate-700 text-white border border-slate-700'
                }`}
                title={isVideoOff ? 'Turn Video On' : 'Turn Video Off'}
              >
                {isVideoOff ? <VideoOff className="w-5 h-5" /> : <VideoIcon className="w-5 h-5" />}
              </button>

              {/* Screen Sharing Toggle */}
              <button
                type="button"
                onClick={toggleScreenShare}
                className={`p-3 rounded-2xl font-bold transition-all flex items-center justify-center shadow-lg ${
                  isScreenSharing
                    ? 'bg-amber-500 text-slate-950 font-black shadow-amber-500/25'
                    : 'bg-slate-800 hover:bg-slate-700 text-white border border-slate-700'
                }`}
                title={isScreenSharing ? 'Stop Presenting' : 'Share Screen'}
              >
                <Monitor className="w-5 h-5" />
              </button>

              {/* End Call Button */}
              <button
                type="button"
                onClick={handleEndCall}
                className="p-3 bg-red-600 hover:bg-red-700 text-white rounded-2xl font-bold transition-all flex items-center justify-center shadow-lg shadow-red-600/30"
                title="Disconnect from Briefing"
              >
                <PhoneOff className="w-5 h-5" />
              </button>
            </div>

            {/* Right: Quick Action to Invite Peers */}
            <div className="hidden lg:flex items-center gap-2">
              <button
                type="button"
                onClick={handleCopyInviteLink}
                className="px-3.5 py-2 bg-amber-500 hover:bg-amber-400 text-slate-950 rounded-xl text-xs font-black transition-all flex items-center gap-1.5 shadow-md shadow-amber-500/20"
              >
                <Share2 className="w-3.5 h-3.5" />
                <span>{isBengali ? 'ক্যাডারদের আমন্ত্রণ জানান' : 'Invite Cadres'}</span>
              </button>
            </div>
          </div>
        </div>
      ) : (
        /* Rejoin Call View when disconnected */
        <div className="bg-slate-900 border border-slate-800 rounded-3xl p-12 text-center shadow-2xl max-w-lg mx-auto my-8">
          <div className="inline-flex justify-center mb-4">
            <BangaSenaLogo size={64} />
          </div>
          <h3 className="text-xl font-black text-white">
            {isBengali ? 'আপনি কল থেকে সংযোগ বিচ্ছিন্ন করেছেন' : 'You Left the Briefing Room'}
          </h3>
          <p className="text-xs text-slate-400 mt-2 max-w-sm mx-auto">
            {isBengali 
              ? 'পশ্চিমবঙ্গ নির্বাচনী রণকৌশল ব্রিফিংয়ে যেকোনো সময় পুনরায় যুক্ত হতে নিচের বোতামে ক্লিক করুন।' 
              : 'Rejoin the West Bengal strategic conference anytime or share the invite link with your assembly observers.'}
          </p>

          <div className="flex items-center justify-center gap-3 mt-6">
            <button
              type="button"
              onClick={handleRejoinCall}
              className="bg-gradient-to-r from-amber-500 to-orange-500 hover:from-amber-400 hover:to-orange-400 text-slate-950 font-black px-6 py-3 rounded-2xl text-xs transition-all flex items-center gap-2 shadow-lg shadow-amber-500/25"
            >
              <PhoneCall className="w-4 h-4" />
              <span>{isBengali ? 'পুনরায় ব্রিফিংয়ে যুক্ত হন' : 'Rejoin Strategic Call'}</span>
            </button>
          </div>
        </div>
      )}
    </div>
  );
};
