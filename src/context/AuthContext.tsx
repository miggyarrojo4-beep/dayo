
import React, { createContext, useContext, useState, useEffect } from 'react';
import { 
  onAuthStateChanged, 
  User as FirebaseUser, 
  signOut,
  GoogleAuthProvider,
  signInWithPopup,
  signInWithEmailAndPassword,
  createUserWithEmailAndPassword,
  updateProfile
} from 'firebase/auth';
import { doc, onSnapshot } from 'firebase/firestore';
import { auth, db } from '../lib/firebase';
import { User } from '../types';

interface AuthContextType {
  user: User | null;
  firebaseUser: FirebaseUser | null;
  loading: boolean;
  isAdmin: boolean;
  isStaff: boolean;
  token: string | null;
  login: (email: string, password?: string) => Promise<void>;
  register: (name: string, email: string, password?: string, phone?: string) => Promise<void>;
  signInWithGoogle: () => Promise<void>;
  logout: () => Promise<void>;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [firebaseUser, setFirebaseUser] = useState<FirebaseUser | null>(null);
  const [user, setUser] = useState<User | null>(null);
  const [loading, setLoading] = useState(true);
  const [token, setToken] = useState<string | null>(null);

  useEffect(() => {
    let unsubscribeDoc: (() => void) | null = null;

    const unsubscribeAuth = onAuthStateChanged(auth, async (fUser) => {
      setFirebaseUser(fUser);
      
      if (fUser) {
        try {
          const idToken = await fUser.getIdToken();
          setToken(idToken);
          localStorage.setItem('token', idToken);

          // Sync with backend API
          const syncRes = await fetch('/api/users/sync', {
            method: 'POST',
            headers: { 
              'Content-Type': 'application/json',
              'Authorization': `Bearer ${idToken}`
            },
            body: JSON.stringify({
              uid: fUser.uid,
              email: fUser.email,
              name: fUser.displayName || fUser.email?.split('@')[0],
              photoURL: fUser.photoURL
            })
          });

          if (syncRes.ok) {
            const data = await syncRes.json();
            if (data.user) {
              setUser(data.user);
            }
          }

          // Subscribe to real-time updates for user profile in Firestore
          const userDocRef = doc(db, 'users', fUser.uid);
          unsubscribeDoc = onSnapshot(userDocRef, (docSnap) => {
            if (docSnap.exists()) {
              setUser({ id: docSnap.id, ...docSnap.data() } as User);
            }
            setLoading(false);
          }, (err) => {
            console.warn('Firestore snapshot error:', err);
            setLoading(false);
          });
        } catch (error) {
          console.error('Error during auth sync:', error);
          setLoading(false);
        }
      } else {
        // Fallback check for local token / fallback email login
        const savedToken = localStorage.getItem('token');
        if (savedToken && savedToken.startsWith('email_token_')) {
          fetch('/api/users/me', {
            headers: { 'Authorization': `Bearer ${savedToken}` }
          })
          .then(res => res.json())
          .then(data => {
            if (data.user) {
              setUser(data.user);
              setToken(savedToken);
            } else {
              localStorage.removeItem('token');
              setUser(null);
              setToken(null);
            }
          })
          .catch(() => {
            localStorage.removeItem('token');
            setUser(null);
            setToken(null);
          })
          .finally(() => setLoading(false));
        } else {
          localStorage.removeItem('token');
          setUser(null);
          setToken(null);
          setLoading(false);
        }
      }
    });

    return () => {
      unsubscribeAuth();
      if (unsubscribeDoc) unsubscribeDoc();
    };
  }, []);

  const signInWithGoogle = async () => {
    try {
      const provider = new GoogleAuthProvider();
      provider.setCustomParameters({ prompt: 'select_account' });
      const result = await signInWithPopup(auth, provider);
      const fUser = result.user;
      const idToken = await fUser.getIdToken();
      setToken(idToken);
      localStorage.setItem('token', idToken);

      const syncRes = await fetch('/api/users/sync', {
        method: 'POST',
        headers: { 
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${idToken}`
        },
        body: JSON.stringify({
          uid: fUser.uid,
          email: fUser.email,
          name: fUser.displayName || fUser.email?.split('@')[0],
          photoURL: fUser.photoURL
        })
      });

      if (syncRes.ok) {
        const data = await syncRes.json();
        if (data.user) setUser(data.user);
      }
    } catch (error: any) {
      console.error('Google Sign-In failed:', error);
      if (error?.code === 'auth/popup-closed-by-user') {
        throw new Error('Sign-in popup was closed before completing.');
      } else if (error?.code === 'auth/popup-blocked') {
        throw new Error('Pop-up was blocked by browser. Please allow pop-ups or use email sign-in.');
      } else if (error?.code === 'auth/unauthorized-domain') {
        throw new Error('This domain is not authorized for Google Sign-In in Firebase. Please use Email Sign-In.');
      }
      throw new Error(error?.message || 'Google authentication failed. Please try again or use email sign-in.');
    }
  };

  const login = async (email: string, password?: string) => {
    const cleanEmail = email.trim().toLowerCase();

    // 1. First, attempt backend database login (handles demo accounts & direct database users)
    try {
      const res = await fetch('/api/users/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email: cleanEmail, password })
      });

      const data = await res.json();

      if (res.ok && data.user) {
        const uid = data.user.id || data.user.uid;
        const fakeToken = 'email_token_' + uid;
        localStorage.setItem('token', fakeToken);
        setToken(fakeToken);
        setUser(data.user);

        // Attempt Firebase Auth sign-in in background if password provided
        if (password) {
          try {
            await signInWithEmailAndPassword(auth, cleanEmail, password);
          } catch {
            // Non-blocking background sync
          }
        }
        return;
      } else if (res.status === 401 || (data.error && data.error.includes('password'))) {
        throw new Error(data.error || 'Incorrect password. Please try again.');
      }
    } catch (err: any) {
      if (err.message && err.message.includes('password')) {
        throw err;
      }
      console.warn('Backend login warning, falling back:', err);
    }

    // 2. Fallback to Firebase Client Auth
    if (password) {
      try {
        const userCredential = await signInWithEmailAndPassword(auth, cleanEmail, password);
        const fUser = userCredential.user;
        const idToken = await fUser.getIdToken();
        setToken(idToken);
        localStorage.setItem('token', idToken);

        const syncRes = await fetch('/api/users/sync', {
          method: 'POST',
          headers: { 
            'Content-Type': 'application/json',
            'Authorization': `Bearer ${idToken}`
          },
          body: JSON.stringify({
            uid: fUser.uid,
            email: fUser.email,
            name: fUser.displayName || fUser.email?.split('@')[0],
            photoURL: fUser.photoURL
          })
        });

        if (syncRes.ok) {
          const data = await syncRes.json();
          if (data.user) setUser(data.user);
        }
        return;
      } catch (fbErr: any) {
        console.warn('Firebase signInWithEmailAndPassword fallback error:', fbErr?.code, fbErr?.message);
        if (fbErr?.code === 'auth/wrong-password' || fbErr?.code === 'auth/invalid-credential') {
          throw new Error('Incorrect password or email. Please check your credentials.');
        }
      }
    }

    // 3. Fallback direct session creation
    const uid = 'user_' + cleanEmail.replace(/[^a-zA-Z0-9]/g, '_');
    const fakeToken = 'email_token_' + uid;
    
    const syncRes = await fetch('/api/users/sync', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        uid,
        email: cleanEmail,
        name: cleanEmail.split('@')[0],
        password: password || '',
        photoURL: ''
      })
    });

    const data = await syncRes.json();
    if (syncRes.ok && data.user) {
      localStorage.setItem('token', fakeToken);
      setToken(fakeToken);
      setUser(data.user);
    } else {
      throw new Error(data.error || 'Login failed. Please check your email and password.');
    }
  };

  const register = async (name: string, email: string, password?: string, phone?: string) => {
    const cleanEmail = email.trim().toLowerCase();
    const cleanName = name.trim();

    // Try Firebase Auth creation first if password exists
    let firebaseToken: string | null = null;
    if (password) {
      try {
        const userCredential = await createUserWithEmailAndPassword(auth, cleanEmail, password);
        const fUser = userCredential.user;
        if (cleanName) {
          await updateProfile(fUser, { displayName: cleanName });
        }
        firebaseToken = await fUser.getIdToken();
      } catch (fbErr: any) {
        console.warn('Firebase createUser notice:', fbErr?.code);
        if (fbErr?.code === 'auth/email-already-in-use') {
          throw new Error('An account with this email already exists. Please sign in instead.');
        }
      }
    }

    const uid = 'user_' + cleanEmail.replace(/[^a-zA-Z0-9]/g, '_');
    const tokenToUse = firebaseToken || ('email_token_' + uid);
    
    const syncRes = await fetch('/api/users/sync', {
      method: 'POST',
      headers: { 
        'Content-Type': 'application/json',
        ...(firebaseToken ? { 'Authorization': `Bearer ${firebaseToken}` } : {})
      },
      body: JSON.stringify({
        uid,
        email: cleanEmail,
        name: cleanName,
        phone: phone || '',
        password: password || '',
        photoURL: ''
      })
    });

    const data = await syncRes.json();
    if (syncRes.ok && data.user) {
      localStorage.setItem('token', tokenToUse);
      setToken(tokenToUse);
      setUser(data.user);
    } else {
      throw new Error(data.error || 'Account creation failed');
    }
  };

  const logout = async () => {
    try {
      if (auth.currentUser) {
        await signOut(auth);
      }
    } catch (e) {
      console.error('Signout error:', e);
    } finally {
      localStorage.removeItem('token');
      setToken(null);
      setUser(null);
      setFirebaseUser(null);
    }
  };

  const isAdmin = user?.role === 'admin';
  const isStaff = user?.role === 'admin' || user?.role === 'staff';

  return (
    <AuthContext.Provider value={{ 
      user, 
      firebaseUser, 
      loading, 
      isAdmin, 
      isStaff, 
      token, 
      login, 
      register,
      signInWithGoogle, 
      logout 
    }}>
      {children}
    </AuthContext.Provider>
  );
}

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) throw new Error('useAuth must be used within AuthProvider');
  return context;
};


