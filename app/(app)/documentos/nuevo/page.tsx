'use client';

import { useMutation, useQuery } from '@tanstack/react-query';
import { useRouter, useSearchParams } from 'next/navigation';
import { api, TemplateListItem } from '@/lib/api/docpol';

const CATEGORY_LABEL: Record<string, string> = {
  actas: 'Actas',
  investigacion: 'Investigación',
  administrativos: 'Administrativos',
  inteligencia: 'Inteligencia',
  planes_ordenes: 'Planes y órdenes',
  otros: 'Otros',
};

export default function NuevoDocumentoPage() {
  const router = useRouter();
  const caseId = useSearchParams().get('caseId') ?? undefined;

  const { data: templates = [], isLoading } = useQuery({
    queryKey: ['templates', 'ready'],
    queryFn: () => api.listTemplates({ onlyReady: true }),
  });

  const create = useMutation({
    mutationFn: (code: string) => api.createDocument({ templateCode: code, caseId, data: {} }),
    onSuccess: (doc) => router.push(`/documentos/${doc.id}`),
  });

  const byCategory = templates.reduce<Record<string, TemplateListItem[]>>((acc, t) => {
    (acc[t.category] ??= []).push(t);
    return acc;
  }, {});

  return (
    <div className="mx-auto max-w-4xl">
      <h1 className="font-display text-3xl text-text-primary">Nuevo documento</h1>
      <p className="mt-2 text-text-secondary">
        Elige un formato. Se creará un borrador que podrás completar y finalizar.
      </p>

      {isLoading && <p className="mt-6 text-sm text-text-tertiary">Cargando formatos…</p>}

      {Object.entries(byCategory).map(([cat, items]) => (
        <section key={cat} className="mt-8">
          <h2 className="font-display text-lg text-text-primary">{CATEGORY_LABEL[cat] ?? cat}</h2>
          <div className="mt-3 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {items.map((t) => (
              <button
                key={t.code}
                disabled={create.isPending}
                onClick={() => create.mutate(t.code)}
                className="rounded-lg border border-border bg-surface-1 p-4 text-left transition-colors hover:bg-surface-2 disabled:opacity-50"
              >
                <div className="flex items-center justify-between">
                  <span className="font-mono text-xs text-accent">{t.code}</span>
                  {t.minPlan !== 'free' && (
                    <span className="rounded-full bg-surface-2 px-2 py-0.5 text-[10px] text-text-tertiary">
                      {t.minPlan}
                    </span>
                  )}
                </div>
                <p className="mt-1 text-sm text-text-primary">{t.name}</p>
              </button>
            ))}
          </div>
        </section>
      ))}
    </div>
  );
}
