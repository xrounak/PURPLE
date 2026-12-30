import {  useState, type ReactNode } from 'react';
import type { User } from '../api/auth.api';
import { AuthContext } from './auth.context';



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

  return (
    <AuthContext.Provider value={{ user, accessToken, setAuth, clearAuth ,isLoading,setIsLoading}}>
      {children}
    </AuthContext.Provider>
  );
}

