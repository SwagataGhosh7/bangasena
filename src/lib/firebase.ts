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

export const firebaseConfig = {
  apiKey: "AIzaSyAk5y9xZATApte2V95bzQ4cCmKlhrZXmy8",
  authDomain: "bangasena-f0eb3.firebaseapp.com",
  projectId: "bangasena-f0eb3",
  storageBucket: "bangasena-f0eb3.firebasestorage.app",
  messagingSenderId: "1067356779281",
  appId: "1:1067356779281:web:e1fd4ff2b6d79acab212b0",
  measurementId: "G-PX4KFJYCXC"
};

// Initialize Firebase safely (avoid re-initialization)
export const firebaseApp = !getApps().length ? initializeApp(firebaseConfig) : getApp();

export const auth = getAuth(firebaseApp);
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
