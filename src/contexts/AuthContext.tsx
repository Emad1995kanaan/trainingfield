import { createContext, useContext, useEffect, useState, ReactNode } from 'react';
import { auth } from '../lib/firebase';
import { onAuthStateChanged, User, signInWithPopup, GoogleAuthProvider, signOut } from 'firebase/auth';

interface AuthContextType {
  user: User | null | { uid: string, displayName: string, email: string, role: string };
  loading: boolean;
  login: () => Promise<void>;
  logout: () => Promise<void>;
}

const AuthContext = createContext<AuthContextType | null>(null);

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<AuthContextType['user']>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!auth) {
      // Mock user if Firebase is not configured
      setUser({ uid: 'mock-user', displayName: 'منسق التدريب', email: 'admin@sume.edu.ps', role: 'coordinator' });
      setLoading(false);
      return;
    }

    const unsubscribe = onAuthStateChanged(auth, (firebaseUser) => {
      if (firebaseUser) {
        setUser(Object.assign(firebaseUser, { role: 'coordinator' }));
      } else {
        // Auto-login with mock user if not logged in
        setUser({ uid: 'mock-user', displayName: 'منسق التدريب', email: 'admin@sume.edu.ps', role: 'coordinator' });
      }
      setLoading(false);
    });

    return unsubscribe;
  }, []);

  const login = async () => {
    if (!auth) {
      setUser({ uid: 'mock-user', displayName: 'منسق التدريب', email: 'admin@sume.edu.ps', role: 'coordinator' });
      return;
    }
    const provider = new GoogleAuthProvider();
    await signInWithPopup(auth, provider);
  };

  const logout = async () => {
    if (!auth) {
      setUser(null);
      return;
    }
    await signOut(auth);
  };

  return (
    <AuthContext.Provider value={{ user, loading, login, logout }}>
      {!loading && children}
    </AuthContext.Provider>
  );
}

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) throw new Error('useAuth must be used within an AuthProvider');
  return context;
};
