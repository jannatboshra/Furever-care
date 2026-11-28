import React, { createContext, useCallback, useContext, useEffect, useState } from 'react';
import { authService } from '../services/authService';
import { UserSession } from '../types';

interface AuthContextValue {
  user: UserSession | null;
  loading: boolean;
  login: (email: string, password: string) => Promise<UserSession>;
  loginDemo: () => Promise<UserSession>;
  signup: (name: string, email: string, password: string, phone?: string) => Promise<UserSession>;
  updateProfile: (updates: Partial<Pick<UserSession, 'name' | 'phone'>>) => Promise<UserSession>;
  logout: () => Promise<void>;
}

const AuthContext = createContext<AuthContextValue | undefined>(undefined);

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [user, setUser] = useState<UserSession | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let active = true;
    authService.getSession().then((session) => {
      if (active) {
        setUser(session);
        setLoading(false);
      }
    });
    return () => {
      active = false;
    };
  }, []);

  const login = useCallback(async (email: string, password: string) => {
    const session = await authService.login(email, password);
    setUser(session);
    return session;
  }, []);

  const loginDemo = useCallback(async () => {
    const session = await authService.loginDemo();
    setUser(session);
    return session;
  }, []);

  const signup = useCallback(async (name: string, email: string, password: string, phone?: string) => {
    const session = await authService.signup(name, email, password, phone);
    setUser(session);
    return session;
  }, []);

  const updateProfile = useCallback(async (updates: Partial<Pick<UserSession, 'name' | 'phone'>>) => {
    const updated = await authService.updateProfile(updates);
    setUser(updated);
    return updated;
  }, []);

  const logout = useCallback(async () => {
    await authService.logout();
    setUser(null);
  }, []);

  return (
    <AuthContext.Provider value={{ user, loading, login, loginDemo, signup, updateProfile, logout }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error('useAuth must be used within AuthProvider');
  return ctx;
}
