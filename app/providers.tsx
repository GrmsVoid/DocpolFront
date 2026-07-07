'use client';

import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { useEffect, useRef, useState } from 'react';
import { api } from '@/lib/api/docpol';
import { useAuthStore } from '@/lib/stores/auth';

function SilentRefresh() {
  const setSession = useAuthStore((s) => s.setSession);
  const clear = useAuthStore((s) => s.clear);
  const ran = useRef(false);

  useEffect(() => {
    if (ran.current) return;
    ran.current = true;
    // Al cargar la app, intenta canjear el refresh cookie por un access token.
    api
      .refresh()
      .then((r) => setSession(r.accessToken))
      .catch(() => clear());
  }, [setSession, clear]);

  return null;
}

export function Providers({ children }: { children: React.ReactNode }) {
  const [client] = useState(
    () =>
      new QueryClient({
        defaultOptions: {
          queries: { retry: 1, staleTime: 30_000, refetchOnWindowFocus: false },
        },
      }),
  );
  return (
    <QueryClientProvider client={client}>
      <SilentRefresh />
      {children}
    </QueryClientProvider>
  );
}
