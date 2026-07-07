'use client';

import { create } from 'zustand';
import { SessionUser } from '../api/docpol';
import { setAccessToken } from '../auth/token-store';

type Status = 'unknown' | 'authenticated' | 'anonymous';

interface AuthState {
  status: Status;
  user: SessionUser | null;
  /** Guarda la sesión tras login/registro/refresh. */
  setSession: (accessToken: string, user?: SessionUser | null) => void;
  clear: () => void;
}

export const useAuthStore = create<AuthState>((set) => ({
  status: 'unknown',
  user: null,
  setSession: (accessToken, user) => {
    setAccessToken(accessToken);
    set((s) => ({ status: 'authenticated', user: user ?? s.user }));
  },
  clear: () => {
    setAccessToken(null);
    set({ status: 'anonymous', user: null });
  },
}));
