'use client';

import { useQuery } from '@tanstack/react-query';
import Link from 'next/link';
import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { api } from '@/lib/api/docpol';

export default function CasosPage() {
  const [query, setQuery] = useState('');
  const { data, isLoading } = useQuery({
    queryKey: ['cases', query],
    queryFn: () => api.listCases({ query: query || undefined }),
  });

  return (
    <div className="mx-auto max-w-4xl">
      <div className="flex items-center justify-between">
        <h1 className="font-display text-3xl text-text-primary">Casos</h1>
        <Link href="/casos/nuevo">
          <Button>Nuevo caso</Button>
        </Link>
      </div>

      <input
        type="search"
        value={query}
        onChange={(e) => setQuery(e.target.value)}
        placeholder="Buscar por título o delito…"
        className="mt-6 w-full rounded-md border border-border bg-surface-2 px-3 py-2 text-sm text-text-primary outline-none placeholder:text-text-tertiary focus:border-border-strong"
      />

      <div className="mt-4 space-y-2">
        {isLoading && <p className="text-sm text-text-tertiary">Cargando…</p>}
        {data?.items.length === 0 && (
          <div className="rounded-lg border border-dashed border-border p-8 text-center">
            <p className="text-sm text-text-secondary">
              {query ? 'Sin resultados.' : 'Aún no tienes casos.'}
            </p>
            {!query && (
              <Link href="/casos/nuevo" className="mt-3 inline-block">
                <Button variant="outline">Crear el primero</Button>
              </Link>
            )}
          </div>
        )}
        {data?.items.map((c) => (
          <Link
            key={c.id}
            href={`/casos/${c.id}`}
            className="block rounded-lg border border-border bg-surface-1 p-4 transition-colors hover:bg-surface-2"
          >
            <div className="flex items-center justify-between">
              <p className="text-text-primary">{c.title}</p>
              <span
                className={`rounded-full px-2 py-0.5 text-xs ${
                  c.status === 'open'
                    ? 'bg-success/15 text-success'
                    : 'bg-surface-2 text-text-tertiary'
                }`}
              >
                {c.status === 'open' ? 'Abierto' : 'Archivado'}
              </span>
            </div>
            <p className="mt-1 text-sm text-text-tertiary">
              {c.crimeType ?? 'Sin delito'} · {c.partyCount} parte{c.partyCount === 1 ? '' : 's'}
            </p>
          </Link>
        ))}
      </div>

      {data && data.total > 0 && (
        <p className="mt-4 text-xs text-text-tertiary">{data.total} caso(s)</p>
      )}
    </div>
  );
}
