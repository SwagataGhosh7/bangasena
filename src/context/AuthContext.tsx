import React, { createContext, useContext, useState, useEffect } from 'react';
import { UserProfile, RoleType, RegionType } from '../types';
import { 
  auth, 
  googleProvider, 
  signInWithPopup, 
  signInWithEmailAndPassword, 
  createUserWithEmailAndPassword, 
  firebaseSignOut, 
  onAuthStateChanged,
  updateFirebaseUserProfile,
  FirebaseUser
} from '../lib/firebase';

interface AuthContextType {
  user: UserProfile | null;
  firebaseUser: FirebaseUser | null;
  isAuthenticated: boolean;
  isLoadingAuth: boolean;
  authError: string | null;
  authErrorCode: string | null;
  clearAuthError: () => void;
  loginWithGoogle: () => Promise<void>;
  loginWithEmail: (email: string, pass: string) => Promise<void>;
  signUpWithEmail: (email: string, pass: string, name: string, district?: string, role?: RoleType) => Promise<void>;
  logout: () => Promise<void>;
  updateProfile: (updates: Partial<UserProfile>) => void;
  updateAvatarFromMedia: (dataUrl: string) => Promise<void>;
  isProfileModalOpen: boolean;
  setIsProfileModalOpen: (open: boolean) => void;
  isAuthModalOpen: boolean;
  setIsAuthModalOpen: (open: boolean) => void;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const AuthProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [firebaseUser, setFirebaseUser] = useState<FirebaseUser | null>(null);
  const [isLoadingAuth, setIsLoadingAuth] = useState<boolean>(true);
  const [authError, setAuthError] = useState<string | null>(null);
  const [authErrorCode, setAuthErrorCode] = useState<string | null>(null);
  const [isAuthModalOpen, setIsAuthModalOpen] = useState<boolean>(false);
  const [isProfileModalOpen, setIsProfileModalOpen] = useState<boolean>(false);
  const [user, setUser] = useState<UserProfile | null>(null);

  // Synchronize real Firebase authentication state
  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (fbUser) => {
      setFirebaseUser(fbUser);
      setIsLoadingAuth(false);

      if (fbUser) {
        // Load custom profile metadata saved for this specific UID if available
        const storageKey = `banga_profile_${fbUser.uid}`;
        let savedData: Partial<UserProfile> = {};
        try {
          const raw = localStorage.getItem(storageKey);
          if (raw) savedData = JSON.parse(raw);
        } catch (e) {
          console.warn('Could not read user profile storage', e);
        }

        const localAvatar = localStorage.getItem(`banga_avatar_${fbUser.uid}`) || localStorage.getItem('banga_sena_avatar');

        const realProfile: UserProfile = {
          uid: fbUser.uid,
          fullName: savedData.fullName || fbUser.displayName || fbUser.email?.split('@')[0] || 'Banga Sena Cadre',
          email: fbUser.email || '',
          phoneNumber: savedData.phoneNumber || fbUser.phoneNumber || '',
          role: savedData.role || 'Citizen',
          region: savedData.region || 'Greater Kolkata',
          city: savedData.city || 'Kolkata',
          district: savedData.district || 'Kolkata',
          vidhanSabhaKendra: savedData.vidhanSabhaKendra || 'Bhabanipur',
          lokSabhaKendra: savedData.lokSabhaKendra || 'Kolkata Dakshin',
          profileImage: localAvatar || fbUser.photoURL || '',
          joinedDate: fbUser.metadata?.creationTime 
            ? new Date(fbUser.metadata.creationTime).toISOString().split('T')[0]
            : new Date().toISOString().split('T')[0],
          isVerified: fbUser.emailVerified || !!fbUser.email
        };

        setUser(realProfile);
      } else {
        // Unauthenticated: completely null out the user profile, no mock data
        setUser(null);
      }
    });

    return () => unsubscribe();
  }, []);

  // Save profile updates to localStorage per UID
  const updateProfile = (updates: Partial<UserProfile>) => {
    if (!user || !firebaseUser) return;
    const updated = { ...user, ...updates };
    setUser(updated);
    try {
      localStorage.setItem(`banga_profile_${firebaseUser.uid}`, JSON.stringify(updated));
    } catch (e) {
      console.warn('Error persisting profile update', e);
    }
  };

  // Upload or set avatar directly from user device media
  const updateAvatarFromMedia = async (dataUrl: string) => {
    if (!firebaseUser) return;
    try {
      localStorage.setItem(`banga_avatar_${firebaseUser.uid}`, dataUrl);
      localStorage.setItem('banga_sena_avatar', dataUrl);
      
      // Attempt Firebase user profile photo update
      try {
        await updateFirebaseUserProfile(firebaseUser, {
          photoURL: dataUrl.length < 2000 ? dataUrl : undefined
        });
      } catch (err) {
        // Data URLs might exceed Firebase photoURL 2KB limit, so local persistence is primary
      }

      setUser(prev => prev ? { ...prev, profileImage: dataUrl } : null);
    } catch (e) {
      console.error('Error saving avatar from media:', e);
    }
  };

  const clearAuthError = () => {
    setAuthError(null);
    setAuthErrorCode(null);
  };

  // Real Google Sign In
  const loginWithGoogle = async () => {
    try {
      setAuthError(null);
      setAuthErrorCode(null);
      const result = await signInWithPopup(auth, googleProvider);
      const fbUser = result.user;
      setIsAuthModalOpen(false);
    } catch (err: any) {
      console.error('Google Auth Error:', err);
      const code = err.code || '';
      setAuthErrorCode(code);
      if (code === 'auth/unauthorized-domain' || err.message?.includes('unauthorized-domain')) {
        setAuthError(
          `Domain "${window.location.hostname}" is not on your Firebase Authorized Domains list. Please add "run.app" or "${window.location.hostname}" in Firebase Console.`
        );
      } else if (code === 'auth/popup-blocked') {
        setAuthError('Sign-in popup was blocked by your browser. Please allow popups or open the app in a new tab.');
      } else if (code === 'auth/popup-closed-by-user') {
        setAuthError('Sign-in popup was closed before finishing.');
      } else {
        setAuthError(err.message || 'Failed to authenticate with Google');
      }
      throw err;
    }
  };

  // Real Email/Password Sign In
  const loginWithEmail = async (email: string, pass: string) => {
    try {
      setAuthError(null);
      setAuthErrorCode(null);
      await signInWithEmailAndPassword(auth, email.trim(), pass);
      setIsAuthModalOpen(false);
    } catch (err: any) {
      console.error('Email Login Error:', err);
      const code = err.code || '';
      setAuthErrorCode(code);
      setAuthError(err.message || 'Invalid email or password');
      throw err;
    }
  };

  // Real Email/Password Sign Up
  const signUpWithEmail = async (
    email: string, 
    pass: string, 
    name: string, 
    district: string = 'Kolkata', 
    role: RoleType = 'Citizen'
  ) => {
    try {
      setAuthError(null);
      setAuthErrorCode(null);
      const result = await createUserWithEmailAndPassword(auth, email.trim(), pass);
      const fbUser = result.user;

      if (name) {
        try {
          await updateFirebaseUserProfile(fbUser, { displayName: name });
        } catch (e) {
          console.warn('Could not set displayName on Firebase user', e);
        }
      }

      // Persist initial role & district configuration
      const initialProfile: Partial<UserProfile> = {
        fullName: name || email.split('@')[0],
        email: email.trim(),
        role,
        district
      };
      localStorage.setItem(`banga_profile_${fbUser.uid}`, JSON.stringify(initialProfile));
      setIsAuthModalOpen(false);
    } catch (err: any) {
      console.error('Sign Up Error:', err);
      const code = err.code || '';
      setAuthErrorCode(code);
      setAuthError(err.message || 'Failed to create account');
      throw err;
    }
  };

  // Real Sign Out Workflow
  const logout = async () => {
    try {
      await firebaseSignOut(auth);
    } catch (e) {
      console.warn('Logout error:', e);
    }
    setFirebaseUser(null);
    setUser(null);
    setIsProfileModalOpen(false);
  };

  return (
    <AuthContext.Provider
      value={{
        user,
        firebaseUser,
        isAuthenticated: !!firebaseUser,
        isLoadingAuth,
        authError,
        authErrorCode,
        clearAuthError,
        loginWithGoogle,
        loginWithEmail,
        signUpWithEmail,
        logout,
        updateProfile,
        updateAvatarFromMedia,
        isProfileModalOpen,
        setIsProfileModalOpen,
        isAuthModalOpen,
        setIsAuthModalOpen
      }}
    >
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};
