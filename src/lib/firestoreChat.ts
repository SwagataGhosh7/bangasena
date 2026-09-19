import { 
  collection, 
  addDoc, 
  query, 
  orderBy, 
  limit, 
  onSnapshot, 
  serverTimestamp,
  type Unsubscribe 
} from 'firebase/firestore';
import { db } from './firebase';
import { ChatMessage } from '../types';

export type SyncEngine = 'firestore' | 'websocket' | 'http_fallback';

export interface ChatSyncStatus {
  engine: SyncEngine;
  isRealtime: boolean;
  firestoreError?: string | null;
}

export function subscribeToLiveChat(
  channelId: string,
  onMessages: (messages: ChatMessage[]) => void,
  onStatusChange: (status: ChatSyncStatus) => void
): Unsubscribe {
  try {
    const messagesRef = collection(db, 'chat_channels', channelId, 'messages');
    const q = query(messagesRef, orderBy('timestamp', 'asc'), limit(100));

    const unsubscribe = onSnapshot(
      q,
      (snapshot) => {
        const docs: ChatMessage[] = [];
        snapshot.forEach((doc) => {
          const data = doc.data();
          docs.push({
            id: doc.id,
            channel: channelId,
            senderUid: data.senderUid || 'anonymous',
            senderName: data.senderName || 'Banga Sena Cadre',
            senderRole: data.senderRole || 'Volunteer',
            senderDistrict: data.senderDistrict || 'Kolkata',
            senderAvatar: data.senderAvatar,
            text: data.text || '',
            timestamp: typeof data.timestamp === 'number' ? data.timestamp : (data.timestamp?.toMillis ? data.timestamp.toMillis() : Date.now()),
            pinned: data.pinned || false
          });
        });

        onStatusChange({
          engine: 'firestore',
          isRealtime: true,
          firestoreError: null
        });

        onMessages(docs);
      },
      (error) => {
        console.warn('Firestore real-time subscription notice:', error.code, error.message);
        onStatusChange({
          engine: 'websocket',
          isRealtime: false,
          firestoreError: error.code === 'permission-denied' ? 'permission-denied' : error.message
        });
      }
    );

    return unsubscribe;
  } catch (err: any) {
    console.warn('Firestore initialization error:', err);
    onStatusChange({
      engine: 'websocket',
      isRealtime: false,
      firestoreError: err?.message || 'Firestore not initialized'
    });
    return () => {};
  }
}

export async function sendLiveChatMessage(
  channelId: string,
  message: Omit<ChatMessage, 'id' | 'timestamp'>
): Promise<boolean> {
  try {
    const messagesRef = collection(db, 'chat_channels', channelId, 'messages');
    await addDoc(messagesRef, {
      ...message,
      channel: channelId,
      timestamp: Date.now(),
      createdAt: serverTimestamp()
    });
    return true;
  } catch (err: any) {
    console.warn('Firestore message dispatch failed:', err?.code, err?.message);
    return false;
  }
}
