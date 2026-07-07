'use client';

import { useQuery } from '@tanstack/react-query';
import Image from 'next/image';
import Link from 'next/link';
import {
  ArrowRight,
  BookOpen,
  CalendarDays,
  FilePlus2,
  FileText,
  FolderOpen,
  FolderPlus,
} from 'lucide-react';
import { api } from '@/lib/api/docpol';

export default function InicioPage() {
  const { data, isLoading } = useQuery({
    queryKey: ['cases', ''],
    queryFn: () => api.listCases({ pageSize: 5 }),
  });
  const { data: docs } = useQuery({
    queryKey: ['documents', ''],
    queryFn: () => api.listDocuments({ pageSize: 1 }),
  });
  const { data: me } = useQuery({ queryKey: ['me'], queryFn: api.getMe });

  const total = data?.total ?? 0;
  const recent = data?.items ?? [];
  const nombre = me?.firstName ?? '';

  return (
    <div className="mx-auto max-w-5xl">
      <div className="animate-fade-up">
        <p className="font-mono text-xs uppercase tracking-widest text-accent">Panel</p>
        <h1 className="mt-1 font-display text-3xl tracking-tight text-text-primary">
          {nombre ? `Bienvenido, ${nombre}.` : 'Tu despacho digital.'}
        </h1>
        <p className="mt-2 text-text-secondary">Tu actividad y accesos rápidos.</p>
      </div>

      {/* Estadísticas */}
      <div className="mt-8 grid gap-4 sm:grid-cols-3">
        <Stat icon={FolderOpen} label="Casos activos" value={total} />
        <Stat icon={FileText} label="Documentos" value={docs?.total ?? 0} />
        <Stat icon={CalendarDays} label="Diligencias" value={0} hint="Próximamente" />
      </div>

      {/* Acciones rápidas */}
      <div className="mt-4 grid gap-4 sm:grid-cols-3">
        <Action href="/documentos/nuevo" icon={FilePlus2} title="Nuevo documento" body="Elige un formato del catálogo" />
        <Action href="/casos/nuevo" icon={FolderPlus} title="Nuevo caso" body="Agrupa partes y documentos" />
        <Action href="/manual" icon={BookOpen} title="Consultar manual" body="Respuestas citadas por página" />
      </div>

      {/* Casos recientes */}
      {!isLoading && total === 0 ? (
        <div className="card-premium mt-8 p-10 text-center">
          <div className="relative mx-auto size-44">
            <Image
              src="/illus/empty-cases.png"
              alt=""
              fill
              sizes="176px"
              className="mask-feather select-none object-cover"
              draggable={false}
            />
          </div>
          <h2 className="mt-2 font-display text-xl text-text-primary">Crea tu primer caso</h2>
          <p className="mx-auto mt-2 max-w-md text-sm text-text-secondary">
            Un caso agrupa a las partes y los documentos de una investigación. ESCRIBA puede armarlo
            desde una descripción libre.
          </p>
          <Link
            href="/casos/nuevo"
            className="mt-6 inline-flex items-center gap-2 rounded-md bg-accent px-5 py-2.5 text-sm font-semibold text-[#1a1e1b] transition-colors hover:bg-accent-hover"
          >
            Crear caso <ArrowRight className="size-4" />
          </Link>
        </div>
      ) : (
        <div className="mt-8">
          <div className="flex items-center justify-between">
            <h2 className="font-display text-lg text-text-primary">Casos recientes</h2>
            <Link
              href="/casos"
              className="flex items-center gap-1 text-sm text-accent transition-colors hover:text-accent-hover"
            >
              Ver todos <ArrowRight className="size-3.5" />
            </Link>
          </div>
          <div className="mt-3 space-y-2">
            {recent.map((c) => (
              <Link
                key={c.id}
                href={`/casos/${c.id}`}
                className="group flex items-center gap-4 rounded-xl border border-border bg-surface-1/60 p-4 transition-all hover:border-border-strong hover:bg-surface-2/60"
              >
                <span className="grid size-10 shrink-0 place-items-center rounded-lg bg-surface-2 text-text-tertiary transition-colors group-hover:text-accent">
                  <FolderOpen className="size-5" />
                </span>
                <div className="min-w-0 flex-1">
                  <p className="truncate text-text-primary">{c.title}</p>
                  <p className="mt-0.5 text-sm text-text-tertiary">
                    {c.crimeType ?? 'Sin delito'} · {c.partyCount} parte
                    {c.partyCount === 1 ? '' : 's'}
                  </p>
                </div>
                <ArrowRight className="size-4 text-text-tertiary transition-transform group-hover:translate-x-0.5 group-hover:text-text-secondary" />
              </Link>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}

function Stat({
  icon: Icon,
  label,
  value,
  hint,
}: {
  icon: React.ComponentType<{ className?: string }>;
  label: string;
  value: number;
  hint?: string;
}) {
  return (
    <div className="card-premium p-5">
      <div className="flex items-center justify-between">
        <p className="text-sm text-text-secondary">{label}</p>
        <Icon className="size-4 text-text-tertiary" />
      </div>
      <p className="mt-3 font-mono text-3xl text-text-primary">{value}</p>
      {hint && <p className="mt-1 text-xs text-text-tertiary">{hint}</p>}
    </div>
  );
}

function Action({
  href,
  icon: Icon,
  title,
  body,
}: {
  href: string;
  icon: React.ComponentType<{ className?: string }>;
  title: string;
  body: string;
}) {
  return (
    <Link
      href={href}
      className="group flex items-start gap-3 rounded-xl border border-border bg-surface-1/50 p-4 transition-all hover:border-accent/30 hover:bg-surface-2/50"
    >
      <span className="grid size-10 shrink-0 place-items-center rounded-lg border border-border bg-surface-2/60 text-accent transition-colors group-hover:border-accent/40">
        <Icon className="size-5" />
      </span>
      <div>
        <p className="text-sm font-medium text-text-primary">{title}</p>
        <p className="mt-0.5 text-xs text-text-tertiary">{body}</p>
      </div>
    </Link>
  );
}
