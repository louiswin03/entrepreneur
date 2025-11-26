import { ReactNode } from 'react';

export interface User {
  id: string;
  email?: string;
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  [key: string]: any;
}

export interface Profile {
  id: string;
  first_name?: string;
  last_name?: string;
  company?: string;
  position?: string;
  bio?: string;
  location?: string;
  city?: string;
  latitude?: number | null;
  longitude?: number | null;
  sector?: string;
  experience?: string;
  website?: string;
  phone?: string;
  avatar_url?: string;
  is_verified?: boolean;
  created_at?: string;
  updated_at?: string;
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  [key: string]: any;
}

export interface AuthContextType {
  user: User | null;
  profile: Profile | null;
  loading: boolean;
  signOut: () => Promise<void>;
}

export function useAuth(): AuthContextType;

export function AuthProvider({ children }: { children: ReactNode }): JSX.Element;
