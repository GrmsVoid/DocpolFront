'use client';

import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import { useParams, useRouter } from 'next/navigation';
import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { TextField } from '@/components/ui/text-field';
import { api, CreatePartyInput, PartyRole } from '@/lib/api/docpol';

const PARTY_ROLES: PartyRole[] = [
  'denunciante',
  'denunciado',
  'agraviado',
  'testigo',
  'imputado',
  'interviniente',
  'otro',
];

export default function CasoDetallePage() {
  const { id } = useParams<{ id: string }>();
  const router = useRouter();
  const qc = useQueryClient();

  const { data: caso, isLoading } = useQuery({
    queryKey: ['case', id],
    queryFn: () => api.getCase(id),
  });

  const removeCase = useMutation({
    mutationFn: () => api.deleteCase(id),
    onSuccess: () => {
      void qc.invalidateQueries({ queryKey: ['cases'] });
      router.push('/casos');
    },
  });

  const removeParty = useMutation({
    mutationFn: (pid: string) => api.deleteParty(id, pid),
    onSuccess: () => qc.invalidateQueries({ queryKey: ['case', id] }),
  });

  if (isLoading) return <p className="text-sm text-text-tertiary">Cargando…</p>;
  if (!caso) return <p className="text-sm text-danger">Caso no encontrado.</p>;

  return (
    <div className="mx-auto max-w-3xl">
      <button
        onClick={() => router.push('/casos')}
        className="text-xs text-text-tertiary hover:text-text-primary"
      >
        ← Casos
      </button>

      <div className="mt-2 flex items-start justify-between">
        <div>
          <h1 className="font-display text-2xl text-text-primary">{caso.title}</h1>
          <p className="mt-1 text-sm text-text-secondary">{caso.crimeType ?? 'Sin delito'}</p>
        </div>
        <div className="flex items-center gap-2">
          <Button onClick={() => router.push(`/documentos/nuevo?caseId=${id}`)}>
            Nuevo documento
          </Button>
          <Button
            variant="ghost"
            onClick={() => {
              if (confirm('¿Eliminar este caso?')) removeCase.mutate();
            }}
          >
            Eliminar
          </Button>
        </div>
      </div>

      {(caso.fiscalName || caso.fiscalia) && (
        <div className="mt-4 rounded-lg border border-border bg-surface-1 p-4 text-sm">
          <p className="text-text-tertiary">Ministerio Público</p>
          <p className="mt-1 text-text-primary">
            {caso.fiscalName ?? '—'} {caso.fiscalia ? `· ${caso.fiscalia}` : ''}
          </p>
        </div>
      )}

      {/* Partes */}
      <section className="mt-8">
        <h2 className="font-display text-lg text-text-primary">Partes del caso</h2>
        <p className="mt-1 text-sm text-text-tertiary">
          Se registran una vez y se reutilizan en todos los documentos. Los datos personales se
          guardan cifrados.
        </p>

        <ul className="mt-4 space-y-2">
          {caso.parties.map((p) => (
            <li
              key={p.id}
              className="flex items-start justify-between rounded-lg border border-border bg-surface-1 p-4"
            >
              <div>
                <p className="text-sm text-text-primary">
                  {p.fullName}{' '}
                  <span className="ml-1 rounded-full bg-surface-2 px-2 py-0.5 text-xs text-text-secondary">
                    {p.partyRole} #{p.ordinal}
                  </span>
                </p>
                <p className="mt-1 font-mono text-xs text-text-tertiary">
                  {[p.dni && `DNI ${p.dni}`, p.phone && `Tel ${p.phone}`, p.address]
                    .filter(Boolean)
                    .join(' · ') || 'Sin datos adicionales'}
                </p>
              </div>
              <button
                onClick={() => removeParty.mutate(p.id)}
                className="text-xs text-danger hover:underline"
              >
                Quitar
              </button>
            </li>
          ))}
          {caso.parties.length === 0 && (
            <li className="rounded-lg border border-dashed border-border p-4 text-sm text-text-tertiary">
              Aún no hay partes registradas.
            </li>
          )}
        </ul>

        <AddPartyForm caseId={id} />
      </section>
    </div>
  );
}

interface PartyForm {
  partyRole: PartyRole;
  fullName: string;
  dni: string;
  age: string;
  phone: string;
  address: string;
}
const EMPTY_PARTY: PartyForm = {
  partyRole: 'denunciante',
  fullName: '',
  dni: '',
  age: '',
  phone: '',
  address: '',
};

function AddPartyForm({ caseId }: { caseId: string }) {
  const qc = useQueryClient();
  const [open, setOpen] = useState(false);
  const [form, setForm] = useState<PartyForm>(EMPTY_PARTY);
  const set = (k: keyof Omit<PartyForm, 'partyRole'>) => (v: string) =>
    setForm((f) => ({ ...f, [k]: v }));

  const add = useMutation({
    mutationFn: (): Promise<unknown> => {
      const payload: CreatePartyInput = {
        partyRole: form.partyRole,
        fullName: form.fullName,
        dni: form.dni || undefined,
        age: form.age ? Number(form.age) : undefined,
        phone: form.phone || undefined,
        address: form.address || undefined,
      };
      return api.addParty(caseId, payload);
    },
    onSuccess: () => {
      void qc.invalidateQueries({ queryKey: ['case', caseId] });
      setForm(EMPTY_PARTY);
      setOpen(false);
    },
  });

  if (!open) {
    return (
      <Button variant="outline" className="mt-4" onClick={() => setOpen(true)}>
        Agregar parte
      </Button>
    );
  }

  return (
    <form
      className="mt-4 space-y-3 rounded-lg border border-border bg-surface-1 p-4"
      onSubmit={(e) => {
        e.preventDefault();
        add.mutate();
      }}
    >
      <div className="grid grid-cols-2 gap-3">
        <div>
          <label htmlFor="role" className="mb-1 block text-sm text-text-secondary">
            Rol
          </label>
          <select
            id="role"
            value={form.partyRole}
            onChange={(e) => setForm((f) => ({ ...f, partyRole: e.target.value as PartyRole }))}
            className="w-full rounded-md border border-border bg-surface-2 px-3 py-2 text-sm text-text-primary outline-none focus:border-border-strong"
          >
            {PARTY_ROLES.map((r) => (
              <option key={r} value={r}>
                {r}
              </option>
            ))}
          </select>
        </div>
        <TextField label="Nombre completo" id="fullName" value={form.fullName} onChange={set('fullName')} />
      </div>
      <div className="grid grid-cols-3 gap-3">
        <TextField label="DNI" id="dni" value={form.dni} onChange={set('dni')} maxLength={8} inputMode="numeric" />
        <TextField label="Edad" id="age" value={form.age} onChange={set('age')} inputMode="numeric" />
        <TextField label="Teléfono" id="phone" value={form.phone} onChange={set('phone')} maxLength={9} inputMode="tel" />
      </div>
      <TextField label="Dirección" id="address" value={form.address} onChange={set('address')} />
      {add.isError && <p className="text-sm text-danger">Revisa los datos (DNI 8 dígitos).</p>}
      <div className="flex justify-end gap-3">
        <Button variant="ghost" type="button" onClick={() => setOpen(false)}>
          Cancelar
        </Button>
        <Button type="submit" disabled={add.isPending || !form.fullName}>
          {add.isPending ? 'Guardando…' : 'Agregar'}
        </Button>
      </div>
    </form>
  );
}
