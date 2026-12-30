import {  useState, type ReactNode } from 'react';
import type { User } from '../api/auth.api';
import { AuthContext } from './auth.context';
import { refreshRequest } from '../api/auth.api';



export function AuthProvider({ children }: {children : ReactNode}) {
  const [user, setUser] = useState<User | null>(null);
  const [accessToken, setAccessToken] = useState<string | null>(null);
  const [isLoading,setIsLoading] = useState(true);

  const setAuth = (userData: User, token: string) => {
    setUser(userData);
    setAccessToken(token);
  };

  const clearAuth = () => {
    setUser(null);
    setAccessToken(null);
  };

      const initAuth = async () => {
      try {
        const { accessToken, user } = await refreshRequest();
        setAuth(user, accessToken);
      } catch {
        clearAuth();
      } finally {
        setIsLoading(false);
      }
    };

  return (
    <AuthContext.Provider value={{ user, accessToken, setAuth, clearAuth ,isLoading,initAuth}}>
      {children}
    </AuthContext.Provider>
  );
}

