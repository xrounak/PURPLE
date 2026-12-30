import { useContext,createContext } from "react";
import type { User } from "../api/auth.api";

export interface AuthContextValue {
  user: User | null;
  accessToken: string | null;
  setAuth: (user: User, token: string) => void;
  clearAuth: () => void;
  isLoading : boolean;
  setIsLoading : (is:boolean)=>void;
}

// 2. Create the context with a null default
export const AuthContext = createContext<AuthContextValue | null>(null);
export function useAuth(): AuthContextValue {
  const context = useContext(AuthContext);

  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider');
  }

  return context;
}