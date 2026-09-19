// Firebase configuration provided by user
import { initializeApp, getApps, getApp } from "firebase/app";
import { 
  getAuth, 
  GoogleAuthProvider, 
  signInWithPopup, 
  signInWithEmailAndPassword, 
  createUserWithEmailAndPassword, 
  signOut as firebaseSignOut, 
  onAuthStateChanged,
  User as FirebaseUser,
  updateProfile as updateFirebaseUserProfile
} from "firebase/auth";
import { getFirestore } from "firebase/firestore";

export const firebaseConfig = {
  apiKey: import.meta.env.VITE_FIREBASE_API_KEY || "AIzaSyAk5y9xZATApte2V95bzQ4cCmKlhrZXmy8",
  authDomain: import.meta.env.VITE_FIREBASE_AUTH_DOMAIN || "bangasena-f0eb3.firebaseapp.com",
  projectId: import.meta.env.VITE_FIREBASE_PROJECT_ID || "bangasena-f0eb3",
  storageBucket: import.meta.env.VITE_FIREBASE_STORAGE_BUCKET || "bangasena-f0eb3.firebasestorage.app",
  messagingSenderId: import.meta.env.VITE_FIREBASE_MESSAGING_SENDER_ID || "1067356779281",
  appId: import.meta.env.VITE_FIREBASE_APP_ID || "1:1067356779281:web:e1fd4ff2b6d79acab212b0",
  measurementId: import.meta.env.VITE_FIREBASE_MEASUREMENT_ID || "G-PX4KFJYCXC"
};

// Initialize Firebase safely (avoid re-initialization)
export const firebaseApp = !getApps().length ? initializeApp(firebaseConfig) : getApp();

export const auth = getAuth(firebaseApp);
export const db = getFirestore(firebaseApp);
export const googleProvider = new GoogleAuthProvider();

export {
  signInWithPopup,
  signInWithEmailAndPassword,
  createUserWithEmailAndPassword,
  firebaseSignOut,
  onAuthStateChanged,
  updateFirebaseUserProfile
};
export type { FirebaseUser };
