'use client';

import { useQuery } from '@tanstack/react-query';
import Link from 'next/link';
import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { api } from '@/lib/api/docpol';

export default function DocumentosPage() {
  const [query, setQuery] = useState('');
  const { data, isLoading } = useQuery({
    queryKey: ['documents', query],
    queryFn: () => api.listDocuments({ query: query || undefined }),
  });

  return (
    <div className="mx-auto max-w-4xl">
      <div className="flex items-center justify-between">
        <h1 className="font-display text-3xl text-text-primary">Documentos</h1>
        <Link href="/documentos/nuevo">
          <Button>Nuevo documento</Button>
        </Link>
      </div>

      <input
        type="search"
        value={query}
        onChange={(e) => setQuery(e.target.value)}
        placeholder="Buscar por título o correlativo…"
        className="mt-6 w-full rounded-md border border-border bg-surface-2 px-3 py-2 text-sm text-text-primary outline-none placeholder:text-text-tertiary focus:border-border-strong"
      />

      <div className="mt-4 space-y-2">
        {isLoading && <p className="text-sm text-text-tertiary">Cargando…</p>}
        {data?.items.length === 0 && (
          <div className="rounded-lg border border-dashed border-border p-8 text-center">
            <p className="text-sm text-text-secondary">
              {query ? 'Sin resultados.' : 'Aún no has generado documentos.'}
            </p>
            {!query && (
              <Link href="/documentos/nuevo" className="mt-3 inline-block">
                <Button variant="outline">Crear el primero</Button>
              </Link>
            )}
          </div>
        )}
        {data?.items.map((d) => (
          <Link
            key={d.id}
            href={`/documentos/${d.id}`}
            className="block rounded-lg border border-border bg-surface-1 p-4 transition-colors hover:bg-surface-2"
          >
            <div className="flex items-center justify-between">
              <div>
                <span className="font-mono text-xs text-accent">{d.templateCode}</span>
                <p className="text-text-primary">{d.title}</p>
                {d.correlative && (
                  <p className="mt-0.5 font-mono text-xs text-text-tertiary">{d.correlative}</p>
                )}
              </div>
              <span
                className={`rounded-full px-2 py-0.5 text-xs ${
                  d.status === 'final' ? 'bg-accent/15 text-accent' : 'bg-surface-2 text-text-tertiary'
                }`}
              >
                {d.status === 'final' ? 'Final' : 'Borrador'}
              </span>
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
}
