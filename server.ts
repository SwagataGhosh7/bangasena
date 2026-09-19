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

// Real in-memory chat store for live user dispatches
const chatMessages: Record<string, ChatMessageServer[]> = {
  'general-discussions': [],
  'district-coordination': [],
  'youth-wing': [],
  'electoral-strategy': []
};

// --- API Endpoints ---
app.get('/api/health', (req, res) => {
  res.json({ status: 'ok', organization: 'Banga Sena', slogan: 'জয় বঙ্গ মাতা', timestamp: Date.now() });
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
    messages: chatMessages[channel] || []
  });
});

async function startServer() {
  const server = http.createServer(app);

  // Attach WebSocket Server
  const wss = new WebSocketServer({ server, path: '/ws' });
  const clients = new Map<WebSocket, ConnectedClient>();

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

          const broadcastData = JSON.stringify({
            type: 'new_message',
            channel,
            message: newMsg
          });

          // Broadcast to all clients in the same channel or all connected
          for (const [otherWs, c] of clients) {
            if (otherWs.readyState === WebSocket.OPEN && c.channel === channel) {
              otherWs.send(broadcastData);
            }
          }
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

startServer().catch(err => {
  console.error('Failed to start server:', err);
});
