import express from 'express';
import http from 'http';
import path from 'path';
import { WebSocketServer, WebSocket } from 'ws';
import { createServer as createViteServer } from 'vite';
import dotenv from 'dotenv';
import { ELECTION_SUMMARY, SAMPLE_CONSTITUENCIES, WEST_BENGAL_DISTRICTS } from './src/data/westBengalData.ts';

dotenv.config();

interface ChatMessageServer {
  id: string;
  channel: string;
  senderUid: string;
  senderName: string;
  senderRole: string;
  senderDistrict: string;
  senderAvatar?: string;
  text: string;
  timestamp: number;
  pinned?: boolean;
}

interface ConnectedClient {
  ws: WebSocket;
  uid: string;
  name: string;
  role: string;
  district: string;
  avatar?: string;
  channel: string;
}

const PORT = 3000;
const app = express();
app.use(express.json());

// Real in-memory chat store for live user dispatches with pre-seeded orientation messages
const chatMessages: Record<string, ChatMessageServer[]> = {
  'general-discussions': [
    {
      id: 'seed-gen-1',
      channel: 'general-discussions',
      senderUid: 'state-hq',
      senderName: 'Banga Sena State HQ (রাজ্য সদর দপ্তর)',
      senderRole: 'Party Lead',
      senderDistrict: 'Kolkata',
      text: 'স্বাগতম বঙ্গ সেনা ক্যাডারদের! জয় বঙ্গ মাতা। লাইভ চ্যাট রুম ও বিধানসভা সমন্বয় সক্রিয়। Welcome to the Banga Sena real-time coordination network.',
      timestamp: Date.now() - 3600000,
      pinned: true
    },
    {
      id: 'seed-gen-2',
      channel: 'general-discussions',
      senderUid: 'coord-barasat',
      senderName: 'Subhasish Roy',
      senderRole: 'Volunteer',
      senderDistrict: 'North 24 Parganas',
      text: 'উত্তর ২৪ পরগনার ব্যারাকপুর ও বারাসতে নতুন বুথ লেভেল কমিটি প্রস্তুত। Grassroots volunteers are actively mobilized.',
      timestamp: Date.now() - 1800000
    }
  ],
  'district-coordination': [
    {
      id: 'seed-dist-1',
      channel: 'district-coordination',
      senderUid: 'dist-howrah',
      senderName: 'Ananya Banerjee',
      senderRole: 'Party Lead',
      senderDistrict: 'Howrah',
      text: 'হাওড়া ও হুগলি জেলার ১৬টি কেন্দ্রে নির্বাচনী তথ্য পর্যালোচনা ও কর্মী বৈঠক সমাপ্ত হয়েছে। District committees operational.',
      timestamp: Date.now() - 2400000,
      pinned: true
    }
  ],
  'youth-wing': [
    {
      id: 'seed-youth-1',
      channel: 'youth-wing',
      senderUid: 'youth-lead',
      senderName: 'Debraj Sen',
      senderRole: 'Volunteer',
      senderDistrict: 'Kolkata',
      text: 'ছাত্র-যুবদের ডিজিটাল ক্যাম্পেইন ও ভোটার আউটরিচ টিম তৈরি। Campus volunteer network actively expanding.',
      timestamp: Date.now() - 1200000
    }
  ],
  'electoral-strategy': [
    {
      id: 'seed-strat-1',
      channel: 'electoral-strategy',
      senderUid: 'war-room',
      senderName: 'Strategic Analysis Desk (রণকৌশল সেল)',
      senderRole: 'Candidate',
      senderDistrict: 'South 24 Parganas',
      text: 'সুইং আসন ও ভোটিং প্রবণতা Seat Explorer এবং ড্যাশবোর্ডে লাইভ আপডেট করা আছে। Verify constituency forecasts.',
      timestamp: Date.now() - 600000,
      pinned: true
    }
  ]
};

// Global connected clients registry for WebSocket broadcasting
const clients = new Map<WebSocket, ConnectedClient>();

function broadcastToChannel(channel: string, message: ChatMessageServer) {
  const broadcastData = JSON.stringify({
    type: 'new_message',
    channel,
    message
  });

  for (const [ws, c] of clients) {
    if (ws.readyState === WebSocket.OPEN && c.channel === channel) {
      try {
        ws.send(broadcastData);
      } catch (e) {
        console.warn('Error sending WebSocket broadcast:', e);
      }
    }
  }
}

// --- API Endpoints ---
app.get('/api/health', (req, res) => {
  res.json({ 
    status: 'ok', 
    organization: 'Banga Sena', 
    slogan: 'জয় বঙ্গ মাতা', 
    connectedClients: clients.size,
    timestamp: Date.now() 
  });
});

app.get('/api/elections/summary', (req, res) => {
  res.json(ELECTION_SUMMARY);
});

app.get('/api/constituencies', (req, res) => {
  res.json({
    districts: WEST_BENGAL_DISTRICTS,
    constituencies: SAMPLE_CONSTITUENCIES,
    totalVidhanCount: 294,
    totalLokSabhaCount: 42
  });
});

app.get('/api/chat/messages', (req, res) => {
  const channel = (req.query.channel as string) || 'general-discussions';
  res.json({
    channel,
    messages: chatMessages[channel] || [],
    onlineCount: clients.size
  });
});

// REST fallback for sending chat messages (works even if WebSockets are blocked or delayed)
app.post('/api/chat/messages', (req, res) => {
  try {
    const { channel = 'general-discussions', text, senderUid, senderName, senderRole, senderDistrict, senderAvatar } = req.body || {};
    if (!text || typeof text !== 'string' || !text.trim()) {
      return res.status(400).json({ error: 'Message text is required' });
    }

    const newMsg: ChatMessageServer = {
      id: `msg-${Date.now()}-${Math.random().toString(36).substring(2, 6)}`,
      channel,
      senderUid: senderUid || 'cadre-http',
      senderName: senderName || 'Banga Sena Cadre',
      senderRole: senderRole || 'Volunteer',
      senderDistrict: senderDistrict || 'Kolkata',
      senderAvatar,
      text: text.trim(),
      timestamp: Date.now()
    };

    if (!chatMessages[channel]) {
      chatMessages[channel] = [];
    }
    chatMessages[channel].push(newMsg);
    if (chatMessages[channel].length > 100) {
      chatMessages[channel].shift();
    }

    // Broadcast in real-time to active WebSocket clients on this channel
    broadcastToChannel(channel, newMsg);

    res.json({ success: true, message: newMsg });
  } catch (err: any) {
    res.status(500).json({ error: err?.message || 'Failed to dispatch message' });
  }
});

async function startServer() {
  const server = http.createServer(app);

  // Attach WebSocket Server
  const wss = new WebSocketServer({ server, path: '/ws' });

  function broadcastPresence() {
    const onlineUsers = Array.from(clients.values()).map(c => ({
      uid: c.uid,
      name: c.name,
      role: c.role,
      district: c.district,
      avatar: c.avatar,
      channel: c.channel
    }));

    const payload = JSON.stringify({
      type: 'presence_update',
      onlineCount: onlineUsers.length,
      users: onlineUsers
    });

    for (const [ws] of clients) {
      if (ws.readyState === WebSocket.OPEN) {
        ws.send(payload);
      }
    }
  }

  wss.on('connection', (ws: WebSocket) => {
    ws.on('message', (data: string) => {
      try {
        const payload = JSON.parse(data.toString());

        // Handle user join/auth
        if (payload.type === 'join') {
          clients.set(ws, {
            ws,
            uid: payload.uid || `cadre-${Date.now()}`,
            name: payload.name || 'Banga Sena Cadre',
            role: payload.role || 'Volunteer',
            district: payload.district || 'Kolkata',
            avatar: payload.avatar,
            channel: payload.channel || 'general-discussions'
          });

          // Send back chat history for their current channel
          const currentChannel = payload.channel || 'general-discussions';
          ws.send(JSON.stringify({
            type: 'history',
            channel: currentChannel,
            messages: chatMessages[currentChannel] || []
          }));

          broadcastPresence();
        }

        // Handle channel switch
        else if (payload.type === 'switch_channel') {
          const client = clients.get(ws);
          if (client) {
            client.channel = payload.channel;
            ws.send(JSON.stringify({
              type: 'history',
              channel: payload.channel,
              messages: chatMessages[payload.channel] || []
            }));
            broadcastPresence();
          }
        }

        // Handle sending a message
        else if (payload.type === 'message') {
          const client = clients.get(ws);
          const channel = payload.channel || (client ? client.channel : 'general-discussions');
          
          const newMsg: ChatMessageServer = {
            id: `msg-${Date.now()}-${Math.random().toString(36).substring(2, 6)}`,
            channel,
            senderUid: client ? client.uid : (payload.senderUid || 'anonymous'),
            senderName: client ? client.name : (payload.senderName || 'Banga Sena Member'),
            senderRole: client ? client.role : (payload.senderRole || 'Volunteer'),
            senderDistrict: client ? client.district : (payload.senderDistrict || 'Bengal'),
            senderAvatar: client?.avatar || payload.senderAvatar,
            text: payload.text,
            timestamp: Date.now()
          };

          if (!chatMessages[channel]) {
            chatMessages[channel] = [];
          }
          chatMessages[channel].push(newMsg);

          // Keep channel history capped at 100 messages
          if (chatMessages[channel].length > 100) {
            chatMessages[channel].shift();
          }

          // Broadcast to all clients in the same channel
          broadcastToChannel(channel, newMsg);
        }

        // WebRTC Signaling relay (offers, answers, ice-candidates)
        else if (payload.type === 'webrtc_signal') {
          const targetUid = payload.targetUid;
          const signalData = JSON.stringify({
            type: 'webrtc_signal',
            fromUid: payload.fromUid,
            senderName: payload.senderName,
            signal: payload.signal,
            room: payload.room
          });

          for (const [otherWs, client] of clients) {
            if (otherWs !== ws && otherWs.readyState === WebSocket.OPEN) {
              if (!targetUid || client.uid === targetUid) {
                otherWs.send(signalData);
              }
            }
          }
        }
      } catch (err) {
        console.error('Error handling WebSocket message:', err);
      }
    });

    ws.on('close', () => {
      clients.delete(ws);
      broadcastPresence();
    });

    ws.on('error', () => {
      clients.delete(ws);
      broadcastPresence();
    });
  });

  // Vite middleware setup
  if (process.env.NODE_ENV !== 'production') {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa'
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), 'dist');
    app.use(express.static(distPath));
    app.get('*', (req, res) => {
      res.sendFile(path.join(distPath, 'index.html'));
    });
  }

  server.listen(PORT, '0.0.0.0', () => {
    console.log(`Banga Sena server running at http://0.0.0.0:${PORT}`);
  });
}

// In local / container environments, boot the server.
// In Vercel serverless environments, app is exported without calling server.listen.
if (!process.env.VERCEL) {
  startServer().catch(err => {
    console.error('Failed to start server:', err);
  });
}

export default app;
