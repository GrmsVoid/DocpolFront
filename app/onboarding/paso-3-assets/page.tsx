'use client';

import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import { useRouter } from 'next/navigation';
import { useRef, useState } from 'react';
import { Button } from '@/components/ui/button';
import { api, AssetKind } from '@/lib/api/docpol';

const KINDS: { kind: AssetKind; label: string }[] = [
  { kind: 'sello_membrete', label: 'Sello membrete (70×25 mm)' },
  { kind: 'sello_redondo', label: 'Sello redondo (⌀30 mm)' },
  { kind: 'escudo', label: 'Escudo / Gran Sello' },
  { kind: 'firma', label: 'Firma escaneada' },
];

export default function Paso3Assets() {
  const router = useRouter();
  const qc = useQueryClient();
  const fileRef = useRef<HTMLInputElement>(null);
  const [kind, setKind] = useState<AssetKind>('sello_membrete');
  const [error, setError] = useState<string | null>(null);

  const { data: assets = [] } = useQuery({ queryKey: ['assets'], queryFn: api.listAssets });

  const upload = useMutation({
    mutationFn: (file: File) => {
      const fd = new FormData();
      fd.append('file', file);
      fd.append('kind', kind);
      return api.addAsset(fd);
    },
    onSuccess: () => {
      setError(null);
      void qc.invalidateQueries({ queryKey: ['assets'] });
      if (fileRef.current) fileRef.current.value = '';
    },
    onError: () => setError('Solo PNG o SVG, máximo 2 MB.'),
  });

  const remove = useMutation({
    mutationFn: (id: string) => api.deleteAsset(id),
    onSuccess: () => qc.invalidateQueries({ queryKey: ['assets'] }),
  });

  return (
    <div>
      <h1 className="font-display text-2xl text-text-primary">Logos y sellos</h1>
      <p className="mt-1 text-sm text-text-secondary">
        PNG o SVG (máx. 2 MB). Opcional — en el plan free se usa el membrete genérico; puedes
        saltarte este paso.
      </p>

      <div className="mt-6 rounded-lg border border-border bg-surface-1 p-4">
        <label htmlFor="kind" className="mb-1 block text-sm text-text-secondary">
          Tipo de asset
        </label>
        <select
          id="kind"
          value={kind}
          onChange={(e) => setKind(e.target.value as AssetKind)}
          className="mb-3 w-full rounded-md border border-border bg-surface-2 px-3 py-2 text-sm text-text-primary outline-none focus:border-border-strong"
        >
          {KINDS.map((k) => (
            <option key={k.kind} value={k.kind}>
              {k.label}
            </option>
          ))}
        </select>
        <input
          ref={fileRef}
          type="file"
          accept="image/png,image/svg+xml"
          onChange={(e) => {
            const file = e.target.files?.[0];
            if (file) upload.mutate(file);
          }}
          className="block w-full text-sm text-text-secondary file:mr-3 file:rounded-md file:border-0 file:bg-surface-2 file:px-3 file:py-2 file:text-sm file:text-text-primary"
        />
        {upload.isPending && <p className="mt-2 text-xs text-text-tertiary">Subiendo…</p>}
        {error && <p className="mt-2 text-sm text-danger">{error}</p>}
      </div>

      {assets.length > 0 && (
        <ul className="mt-4 grid grid-cols-2 gap-3 sm:grid-cols-4">
          {assets.map((a) => (
            <li key={a.id} className="rounded-md border border-border bg-surface-1 p-2 text-center">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={a.url} alt={a.kind} className="mx-auto h-16 w-full object-contain" />
              <p className="mt-1 truncate text-xs text-text-tertiary">{a.kind}</p>
              <button
                type="button"
                onClick={() => remove.mutate(a.id)}
                className="mt-1 text-xs text-danger hover:underline"
              >
                Quitar
              </button>
            </li>
          ))}
        </ul>
      )}

      <div className="mt-8 flex justify-between">
        <Button variant="ghost" type="button" onClick={() => router.push('/onboarding/paso-2-unidad')}>
          Atrás
        </Button>
        <Button type="button" onClick={() => router.push('/onboarding/paso-4-listo')}>
          {assets.length ? 'Continuar' : 'Saltar por ahora'}
        </Button>
      </div>
    </div>
  );
}
