'use client';

import { useMutation, useQueryClient } from '@tanstack/react-query';
import { useRouter } from 'next/navigation';
import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { TextField } from '@/components/ui/text-field';
import { api } from '@/lib/api/docpol';

export default function NuevoCasoPage() {
  const router = useRouter();
  const qc = useQueryClient();
  const [form, setForm] = useState({ title: '', crimeType: '', fiscalName: '', fiscalia: '' });
  const set = (k: keyof typeof form) => (v: string) => setForm((f) => ({ ...f, [k]: v }));

  const mutation = useMutation({
    mutationFn: () =>
      api.createCase({
        title: form.title,
        crimeType: form.crimeType || undefined,
        fiscalName: form.fiscalName || undefined,
        fiscalia: form.fiscalia || undefined,
      }),
    onSuccess: (c) => {
      void qc.invalidateQueries({ queryKey: ['cases'] });
      router.push(`/casos/${c.id}`);
    },
  });

  return (
    <div className="mx-auto max-w-lg">
      <h1 className="font-display text-2xl text-text-primary">Nuevo caso</h1>
      <p className="mt-1 text-sm text-text-secondary">
        El nombre del fiscal se guarda cifrado. El título y el delito alimentan la búsqueda.
      </p>

      <form
        className="mt-6 space-y-4"
        onSubmit={(e) => {
          e.preventDefault();
          mutation.mutate();
        }}
      >
        <TextField
          label="Título"
          id="title"
          value={form.title}
          onChange={set('title')}
          placeholder="Extorsión — Urb. Los Rosales"
        />
        <TextField
          label="Delito"
          id="crimeType"
          value={form.crimeType}
          onChange={set('crimeType')}
          placeholder="contra el patrimonio - extorsión"
        />
        <div className="grid grid-cols-2 gap-3">
          <TextField label="Fiscal" id="fiscalName" value={form.fiscalName} onChange={set('fiscalName')} />
          <TextField label="Fiscalía" id="fiscalia" value={form.fiscalia} onChange={set('fiscalia')} />
        </div>
        {mutation.isError && <p className="text-sm text-danger">No se pudo crear el caso.</p>}
        <div className="flex justify-end gap-3 pt-2">
          <Button variant="ghost" type="button" onClick={() => router.back()}>
            Cancelar
          </Button>
          <Button type="submit" disabled={mutation.isPending || !form.title}>
            {mutation.isPending ? 'Creando…' : 'Crear caso'}
          </Button>
        </div>
      </form>
    </div>
  );
}
