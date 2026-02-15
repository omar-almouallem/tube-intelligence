'use client';

import {
  createContext,
  useContext,
  useEffect,
  useState,
  ReactNode,
} from 'react';
import { useRouter } from 'next/navigation';

type AuthContextType = {
  appAccessToken: string | null;
  isAuthenticated: boolean;
  loginWithGoogle: () => void;
  logout: () => void;
};

const AuthContext = createContext<AuthContextType | null>(null);

export function AuthProvider({ children }: { children: ReactNode }) {
  const [appAccessToken, setAppAccessToken] = useState<string | null>(null);
  const router = useRouter();

  useEffect(() => {
    const token = localStorage.getItem('appAccessToken');
    if (token) setAppAccessToken(token);
  }, []);

  const loginWithGoogle = () => {
    const width = 500;
    const height = 600;
    const left = window.screen.width / 2 - width / 2;
    const top = window.screen.height / 2 - height / 2;

    const authWindow = window.open(
      'http://localhost:3000/auth/google',
      'GoogleLogin',
      `width=${width},height=${height},top=${top},left=${left}`
    );

    const messageHandler = (e: MessageEvent) => {
      if (e.origin !== 'http://localhost:3000') return;

      const { appAccessToken } = e.data;

      if (appAccessToken) {
        localStorage.setItem('appAccessToken', appAccessToken);
        setAppAccessToken(appAccessToken);
        authWindow?.close();
        router.replace('/dashboard');
      }

      window.removeEventListener('message', messageHandler);
    };

    window.addEventListener('message', messageHandler);
  };

  const logout = () => {
    localStorage.removeItem('appAccessToken');
    setAppAccessToken(null);
    router.replace('/');
  };

  return (
    <AuthContext.Provider
      value={{
        appAccessToken,
        isAuthenticated: !!appAccessToken,
        loginWithGoogle,
        logout,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
}

export const useAuth = () => {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error('useAuth must be used inside AuthProvider');
  return ctx;
};
