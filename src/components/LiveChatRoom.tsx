import React, { useState, useEffect, useRef } from 'react';
import { useLanguage } from '../context/LanguageContext';
import { useAuth } from '../context/AuthContext';
import { BangaSenaLogo } from './BangaSenaLogo';
import { ChatMessage, OnlineUser } from '../types';
import { subscribeToLiveChat, sendLiveChatMessage, SyncEngine } from '../lib/firestoreChat';
import { 
  Send, 
  Hash, 
  Users, 
  Pin, 
  Radio, 
  Sparkles, 
  ShieldCheck, 
  MessageSquare,
  Clock,
  MapPin,
  ExternalLink,
  AlertTriangle
} from 'lucide-react';

interface LiveChatRoomProps {
  onUnreadChange?: (count: number) => void;
}

const CHANNELS = [
  { id: 'general-discussions', name: 'general-discussions', nameBn: 'সার্বিক-বার্তালাপ', desc: 'Party-wide announcements & strategy' },
  { id: 'district-coordination', name: 'district-coordination', nameBn: 'জেলা-সমন্বয়-কক্ষ', desc: 'District presidents & coordinators' },
  { id: 'youth-wing', name: 'youth-wing', nameBn: 'যুব-সেনা-সেল', desc: 'Student wing & digital volunteers' },
  { id: 'electoral-strategy', name: 'electoral-strategy', nameBn: 'নির্বাচনী-রণকৌশল', desc: 'Booth level data & intelligence' },
];

export const LiveChatRoom: React.FC<LiveChatRoomProps> = () => {
  const { t, isBengali } = useLanguage();
  const { user } = useAuth();

  const [activeChannel, setActiveChannel] = useState('general-discussions');
  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const [inputText, setInputText] = useState('');
  const [onlineUsers, setOnlineUsers] = useState<OnlineUser[]>([]);
  const [isConnected, setIsConnected] = useState(false);
  const [isConnecting, setIsConnecting] = useState(true);
  const [isSending, setIsSending] = useState(false);
  const [syncEngine, setSyncEngine] = useState<SyncEngine>('websocket');
  const [firestoreError, setFirestoreError] = useState<string | null>(null);
  const [isFirestoreActive, setIsFirestoreActive] = useState(false);

  const socketRef = useRef<WebSocket | null>(null);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  // Auto scroll to bottom
  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  // Subscribe to real-time Cloud Firestore channel synchronization
  useEffect(() => {
    const unsubscribeFirestore = subscribeToLiveChat(
      activeChannel,
      (firestoreMsgs) => {
        if (firestoreMsgs.length > 0) {
          setMessages(firestoreMsgs);
        }
      },
      (status) => {
        setSyncEngine(status.engine);
        if (status.engine === 'firestore') {
          setIsFirestoreActive(true);
          setIsConnected(true);
          setIsConnecting(false);
          setFirestoreError(null);
        } else {
          setIsFirestoreActive(false);
          if (status.firestoreError) {
            setFirestoreError(status.firestoreError);
          }
        }
      }
    );

    // Also fetch initial seed/cached messages from HTTP API in parallel
    fetch(`/api/chat/messages?channel=${encodeURIComponent(activeChannel)}`)
      .then(res => res.json())
      .then(data => {
        if (Array.isArray(data?.messages) && data.messages.length > 0) {
          setMessages(prev => {
            // Keep existing messages if already loaded from Firestore
            if (prev.length > 0) return prev;
            return data.messages;
          });
        }
      })
      .catch(() => {});

    return () => {
      unsubscribeFirestore();
    };
  }, [activeChannel]);

  // Connect to WebSocket server for local / container runtime
  useEffect(() => {
    let ws: WebSocket;
    let reconnectTimeout: any;

    const connectWebSocket = () => {
      setIsConnecting(true);
      const protocol = window.location.protocol === 'https:' ? 'wss:' : 'ws:';
      const wsUrl = `${protocol}//${window.location.host}/ws`;

      try {
        ws = new WebSocket(wsUrl);
        socketRef.current = ws;

        ws.onopen = () => {
          setIsConnected(true);
          setIsConnecting(false);

          // Announce user joining
          ws.send(JSON.stringify({
            type: 'join',
            uid: user?.uid,
            name: user?.fullName,
            role: user?.role,
            district: user?.district,
            avatar: user?.profileImage,
            channel: activeChannel
          }));
        };

        ws.onmessage = (event) => {
          try {
            const data = JSON.parse(event.data);

            if (data.type === 'history') {
              setMessages(data.messages || []);
            } else if (data.type === 'new_message') {
              if (data.channel === activeChannel) {
                setMessages(prev => {
                  if (prev.some(m => m.id === data.message.id)) return prev;
                  return [...prev, data.message];
                });
              }
            } else if (data.type === 'presence_update') {
              setOnlineUsers(data.users || []);
            }
          } catch (err) {
            console.error('Error parsing WebSocket message:', err);
          }
        };

        ws.onclose = () => {
          setIsConnected(false);
          setIsConnecting(true);
          // Attempt reconnect after 3 seconds
          reconnectTimeout = setTimeout(connectWebSocket, 3000);
        };

        ws.onerror = (err) => {
          console.warn('WebSocket connection attempt encountered error, fallback active:', err);
          setIsConnected(false);
          setIsConnecting(false);
        };
      } catch (err) {
        console.warn('WebSocket constructor error, fallback active:', err);
        setIsConnected(false);
        setIsConnecting(false);
        reconnectTimeout = setTimeout(connectWebSocket, 4000);
      }
    };

    connectWebSocket();

    return () => {
      clearTimeout(reconnectTimeout);
      if (socketRef.current) {
        socketRef.current.close();
      }
    };
  }, [user]);

  // Background polling fallback when WebSocket is not connected
  useEffect(() => {
    if (isConnected) return;

    const interval = setInterval(() => {
      fetch(`/api/chat/messages?channel=${encodeURIComponent(activeChannel)}`)
        .then(res => res.json())
        .then(data => {
          if (Array.isArray(data?.messages)) {
            setMessages(data.messages);
          }
        })
        .catch(() => {});
    }, 3500);

    return () => clearInterval(interval);
  }, [isConnected, activeChannel]);

  // Switch channel handler
  const handleSelectChannel = (channelId: string) => {
    setActiveChannel(channelId);
    if (socketRef.current && socketRef.current.readyState === WebSocket.OPEN) {
      socketRef.current.send(JSON.stringify({
        type: 'switch_channel',
        channel: channelId
      }));
    }
  };

  // Send message handler (Supports Cloud Firestore, WebSocket, and HTTP REST fallback)
  const handleSendMessage = async (e?: React.FormEvent) => {
    if (e) e.preventDefault();
    if (!inputText.trim() || isSending) return;

    const textToSend = inputText.trim();
    setInputText('');
    setIsSending(true);

    const payload = {
      channel: activeChannel,
      senderUid: user?.uid || 'guest-cadre',
      senderName: user?.fullName || 'Banga Sena Cadre',
      senderRole: user?.role || 'Volunteer',
      senderDistrict: user?.district || 'Kolkata',
      senderAvatar: user?.profileImage,
      text: textToSend
    };

    try {
      // 1. If Cloud Firestore is active, dispatch for instant multi-user synchronization
      if (isFirestoreActive) {
        await sendLiveChatMessage(activeChannel, payload);
      }

      // 2. If WebSocket is connected, broadcast to socket clients
      if (socketRef.current && socketRef.current.readyState === WebSocket.OPEN) {
        socketRef.current.send(JSON.stringify({ type: 'message', ...payload }));
      } else {
        // 3. Dispatch to HTTP endpoint fallback
        fetch('/api/chat/messages', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ type: 'message', ...payload })
        })
          .then(res => res.json())
          .then(data => {
            if (data?.message && !isFirestoreActive) {
              setMessages(prev => {
                if (prev.some(m => m.id === data.message.id)) return prev;
                return [...prev, data.message];
              });
            }
          })
          .catch(() => {});
      }

      // If neither Firestore nor WebSocket is confirmed active, add local optimistic message
      if (!isFirestoreActive && (!socketRef.current || socketRef.current.readyState !== WebSocket.OPEN)) {
        const localMsg: ChatMessage = {
          id: `local-${Date.now()}`,
          channel: activeChannel,
          senderUid: user?.uid || 'guest-cadre',
          senderName: user?.fullName || 'Banga Sena Cadre',
          senderRole: user?.role || 'Volunteer',
          senderDistrict: user?.district || 'Kolkata',
          senderAvatar: user?.profileImage,
          text: textToSend,
          timestamp: Date.now()
        };
        setMessages(prev => [...prev, localMsg]);
      }
    } catch (err) {
      console.warn('Message send error:', err);
    } finally {
      setIsSending(false);
    }
  };

  const getRoleBadgeStyle = (role: string) => {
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

  return (
    <div className="space-y-4 pb-12">
      
      {/* Live Chat Header */}
      <div className="bg-slate-900 border border-slate-800 rounded-2xl p-5 shadow-xl flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div>
          <div className="flex items-center gap-2">
            <Radio className={`w-4 h-4 ${isFirestoreActive || isConnected ? 'text-emerald-400 animate-pulse' : 'text-amber-400'}`} />
            <h2 className="text-xl font-bold text-white">
              {t('liveChatTitle')}
            </h2>
          </div>
          <p className="text-slate-400 text-xs mt-0.5">
            {t('liveChatSubtitle')}
          </p>
        </div>

        {/* Relay Status Indicator & Diagnostic info */}
        <div className="flex flex-wrap items-center gap-2">
          <div className="flex items-center gap-1.5 text-[11px] text-slate-400 bg-slate-950/70 border border-slate-800 px-3 py-1 rounded-full">
            <ShieldCheck className="w-3.5 h-3.5 text-amber-400 shrink-0" />
            <span>{t('noApiKeyNeeded')}</span>
          </div>

          <span className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold ${
            isFirestoreActive
              ? 'bg-emerald-500/15 text-emerald-400 border border-emerald-500/30'
              : isConnected
              ? 'bg-emerald-500/15 text-emerald-400 border border-emerald-500/30'
              : 'bg-amber-500/15 text-amber-400 border border-amber-500/30'
          }`}>
            <span className={`w-2 h-2 rounded-full ${isFirestoreActive || isConnected ? 'bg-emerald-400 animate-pulse' : 'bg-amber-400'}`}></span>
            <span>
              {isFirestoreActive 
                ? t('firestoreConnectedStatus') 
                : isConnected 
                ? t('connectedStatus') 
                : t('httpFallbackStatus')}
            </span>
          </span>
        </div>
      </div>

      {/* Main Chat Interface Layout */}
      <div className="grid grid-cols-1 lg:grid-cols-4 gap-4 h-[650px]">
        
        {/* Left Sidebar: Channels List */}
        <div className="lg:col-span-1 bg-slate-900 border border-slate-800 rounded-2xl p-4 shadow-xl flex flex-col justify-between">
          <div>
            <span className="text-xs font-bold uppercase tracking-wider text-slate-400 block mb-3">
              {t('channels')}
            </span>

            <div className="space-y-1.5">
              {CHANNELS.map((ch) => {
                const isActive = ch.id === activeChannel;
                return (
                  <button
                    key={ch.id}
                    onClick={() => handleSelectChannel(ch.id)}
                    className={`w-full flex items-center justify-between px-3 py-2.5 rounded-xl text-xs font-semibold transition-all text-left ${
                      isActive
                        ? 'bg-amber-500 text-slate-950 font-bold shadow-md shadow-amber-500/20'
                        : 'text-slate-300 hover:bg-slate-800 hover:text-white'
                    }`}
                  >
                    <div className="flex items-center gap-2 truncate">
                      <Hash className={`w-4 h-4 shrink-0 ${isActive ? 'text-slate-950' : 'text-slate-400'}`} />
                      <span className="truncate">{isBengali ? ch.nameBn : ch.name}</span>
                    </div>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Active Online Cadres in Channel */}
          <div className="mt-4 pt-4 border-t border-slate-800">
            <div className="flex items-center justify-between text-xs text-slate-400 font-bold uppercase tracking-wider mb-2">
              <span className="flex items-center gap-1.5">
                <Users className="w-3.5 h-3.5 text-amber-400" />
                {t('onlineCadres')}
              </span>
              <span className="text-amber-400">{onlineUsers.length || 1}</span>
            </div>

            <div className="max-h-36 overflow-y-auto space-y-2 pr-1 text-xs">
              {onlineUsers.length > 0 ? (
                onlineUsers.map((u, i) => (
                  <div key={i} className="flex items-center justify-between text-slate-300 bg-slate-800/60 px-2 py-1 rounded-lg">
                    <div className="flex items-center gap-2 truncate">
                      <span className="w-2 h-2 rounded-full bg-emerald-400 shrink-0"></span>
                      <span className="truncate font-medium">{u.name}</span>
                    </div>
                    <span className="text-[10px] text-slate-400 font-mono shrink-0">
                      {u.district}
                    </span>
                  </div>
                ))
              ) : (
                <div className="flex items-center justify-between text-slate-300 bg-slate-800/60 px-2 py-1 rounded-lg">
                  <div className="flex items-center gap-2 truncate">
                    <span className="w-2 h-2 rounded-full bg-emerald-400 shrink-0"></span>
                    <span className="truncate font-medium">{user?.fullName || 'Active Cadre'}</span>
                  </div>
                  <span className="text-[10px] text-slate-400 font-mono shrink-0">
                    {user?.district || 'Kolkata'}
                  </span>
                </div>
              )}
            </div>
          </div>
        </div>

        {/* Center: Live Messages Feed */}
        <div className="lg:col-span-3 bg-slate-900 border border-slate-800 rounded-2xl shadow-xl flex flex-col overflow-hidden">
          
          {/* Active Channel Header Bar */}
          <div className="bg-slate-800/70 border-b border-slate-800 px-5 py-3 flex items-center justify-between">
            <div className="flex items-center gap-2">
              <Hash className="w-4 h-4 text-amber-400" />
              <span className="text-sm font-bold text-white">
                {isBengali 
                  ? CHANNELS.find(c => c.id === activeChannel)?.nameBn 
                  : activeChannel}
              </span>
              <span className="text-xs text-slate-400 hidden sm:inline ml-2">
                — {CHANNELS.find(c => c.id === activeChannel)?.desc}
              </span>
            </div>

            <div className="flex items-center gap-2 text-[11px] text-amber-400 bg-amber-500/10 px-2 py-0.5 rounded border border-amber-500/20 font-medium">
              <Sparkles className="w-3.5 h-3.5" />
              <span>{isBengali ? 'এনক্রিপ্টেড দলীয় চ্যানেল' : 'Cadre Encrypted Channel'}</span>
            </div>
          </div>

          {/* Messages Stream */}
          <div className="flex-1 p-5 overflow-y-auto space-y-4">
            {/* Optional Cloud Sync Setup Guidance if Firestore is not yet enabled */}
            {firestoreError === 'permission-denied' && !isFirestoreActive && (
              <div className="bg-amber-950/40 border border-amber-500/40 rounded-xl p-3.5 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 text-xs text-amber-200">
                <div className="flex items-start gap-2.5">
                  <AlertTriangle className="w-4 h-4 text-amber-400 shrink-0 mt-0.5" />
                  <div>
                    <p className="font-semibold text-amber-300">
                      {t('firestoreSetupAlert')}
                    </p>
                    <p className="text-[11px] text-amber-300/80 mt-0.5">
                      Firebase Project: <span className="font-mono font-bold text-white">bangasena-f0eb3</span>
                    </p>
                  </div>
                </div>
                <a
                  href="https://console.firebase.google.com/project/bangasena-f0eb3/firestore"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="bg-amber-500 hover:bg-amber-400 text-slate-950 font-bold px-3 py-1.5 rounded-lg text-xs transition-colors flex items-center gap-1.5 shrink-0 shadow-sm"
                >
                  <span>{t('openFirebaseConsole')}</span>
                  <ExternalLink className="w-3.5 h-3.5" />
                </a>
              </div>
            )}

            {messages.length === 0 ? (
              <div className="h-64 flex flex-col items-center justify-center text-center p-6 my-auto">
                <BangaSenaLogo size={56} />
                <h4 className="text-sm font-bold text-white mt-3.5">
                  {isBengali ? 'এই চ্যানেলে এখনো কোনো বার্তা নেই' : 'No Live Dispatches in this Channel'}
                </h4>
                <p className="text-xs text-slate-400 mt-1 max-w-sm">
                  {isBengali 
                    ? 'চ্যানেলটি সক্রিয় রয়েছে। নিচে আপনার বার্তা টাইপ করে রিয়েল-টাইমে সকল ক্যাডার ও কর্মীদের সাথে যোগাযোগ করুন।' 
                    : 'This channel is live and encrypted. Send your field update or strategy note below to broadcast to active cadres.'}
                </p>
              </div>
            ) : (
              messages.map((msg) => {
                const isMe = msg.senderUid === user?.uid;
                const formattedTime = new Date(msg.timestamp).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });

                return (
                  <div
                    key={msg.id}
                    className={`flex gap-3 max-w-2xl ${isMe ? 'ml-auto flex-row-reverse' : ''}`}
                  >
                    {/* Avatar */}
                    {msg.senderAvatar ? (
                      <img
                        src={msg.senderAvatar}
                        alt={msg.senderName}
                        className="w-9 h-9 rounded-full object-cover border border-slate-700 shrink-0 mt-0.5"
                      />
                    ) : (
                      <div className="w-9 h-9 rounded-full bg-amber-500/20 border border-amber-500/40 flex items-center justify-center text-amber-400 font-bold text-xs shrink-0 mt-0.5">
                        {msg.senderName.charAt(0) || 'ব'}
                      </div>
                    )}

                    {/* Message Bubble */}
                    <div className={`flex flex-col ${isMe ? 'items-end' : 'items-start'}`}>
                      {/* Meta info */}
                      <div className="flex items-center gap-2 mb-1 text-[11px]">
                        <span className="font-bold text-slate-200">
                          {msg.senderName}
                        </span>
                        <span className={`px-1.5 py-0.2 rounded text-[9px] border font-medium ${getRoleBadgeStyle(msg.senderRole)}`}>
                          {msg.senderRole}
                        </span>
                        <span className="text-slate-400 font-mono flex items-center gap-0.5">
                          <MapPin className="w-2.5 h-2.5" />
                          {msg.senderDistrict}
                        </span>
                        <span className="text-slate-500 font-mono text-[10px]">
                          {formattedTime}
                        </span>
                      </div>

                      {/* Bubble Content */}
                      <div
                        className={`p-3 rounded-2xl text-xs leading-relaxed ${
                          isMe
                            ? 'bg-amber-500 text-slate-950 font-medium rounded-tr-none shadow-md'
                            : msg.pinned
                            ? 'bg-slate-800 border-2 border-amber-500/50 text-white rounded-tl-none shadow-md'
                            : 'bg-slate-800/90 text-slate-100 rounded-tl-none border border-slate-700/60'
                        }`}
                      >
                        {msg.pinned && (
                          <div className="flex items-center gap-1 text-[10px] text-amber-400 font-bold uppercase mb-1">
                            <Pin className="w-3 h-3" />
                            <span>{t('pinnedDispatch')}</span>
                          </div>
                        )}
                        <p className="whitespace-pre-wrap">{msg.text}</p>
                      </div>
                    </div>
                  </div>
                );
              })
            )}
            <div ref={messagesEndRef} />
          </div>

          {/* Message Input Box */}
          <form
            onSubmit={handleSendMessage}
            className="p-3 bg-slate-800/80 border-t border-slate-800 flex items-center gap-2"
          >
            <input
              type="text"
              value={inputText}
              onChange={(e) => setInputText(e.target.value)}
              placeholder={t('typeMessage')}
              className="flex-1 bg-slate-900 border border-slate-700 rounded-xl px-4 py-2.5 text-xs text-white placeholder-slate-500 focus:outline-none focus:border-amber-500 transition-colors"
            />
            <button
              type="submit"
              disabled={!inputText.trim()}
              className="bg-amber-500 hover:bg-amber-400 disabled:opacity-40 disabled:hover:bg-amber-500 text-slate-950 font-bold px-4 py-2.5 rounded-xl text-xs transition-all flex items-center gap-1.5 shrink-0"
            >
              <span>{t('send')}</span>
              <Send className="w-3.5 h-3.5" />
            </button>
          </form>
        </div>
      </div>
    </div>
  );
};
