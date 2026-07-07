'use client';

import { useMutation, useQuery } from '@tanstack/react-query';
import { useRouter } from 'next/navigation';
import { Button } from '@/components/ui/button';
import { api } from '@/lib/api/docpol';

export default function Paso4Listo() {
  const router = useRouter();
  const { data: me } = useQuery({ queryKey: ['me'], queryFn: api.getMe });

  const finish = useMutation({
    mutationFn: api.completeOnboarding,
    onSuccess: () => router.push('/inicio'),
  });

  return (
    <div className="text-center">
      <div className="mx-auto grid size-14 place-items-center rounded-full bg-accent/15 text-2xl">
        ✓
      </div>
      <h1 className="mt-4 font-display text-2xl text-text-primary">¡Todo listo!</h1>
      <p className="mt-1 text-sm text-text-secondary">
        Tu perfil está configurado. ESCRIBA te acompañará para generar tu primer documento.
      </p>

      <div className="mt-6 rounded-lg border border-border bg-surface-1 p-5 text-left text-sm">
        <Row label="Efectivo" value={me ? `${me.grade ?? ''} ${me.firstName} ${me.lastName}`.trim() : '—'} />
        <Row label="Unidad" value={me?.unit?.sigla ?? 'Sin asignar'} />
        <Row label="Plan" value={me?.planCode ?? 'free'} />
        <Row label="Créditos" value={String(me?.credits ?? 0)} last />
      </div>

      <div className="mt-8">
        <Button onClick={() => finish.mutate()} disabled={finish.isPending} className="w-full">
          {finish.isPending ? 'Finalizando…' : 'Ir a mi panel'}
        </Button>
      </div>
    </div>
  );
}

function Row({ label, value, last }: { label: string; value: string; last?: boolean }) {
  return (
    <div className={`flex justify-between py-2 ${last ? '' : 'border-b border-border'}`}>
      <span className="text-text-tertiary">{label}</span>
      <span className="text-text-primary">{value}</span>
    </div>
  );
}
