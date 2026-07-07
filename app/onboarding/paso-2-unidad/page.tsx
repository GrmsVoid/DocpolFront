'use client';

import { useMutation, useQuery } from '@tanstack/react-query';
import { useRouter } from 'next/navigation';
import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { TextField } from '@/components/ui/text-field';
import { api, CreateUnitInput, UnitType } from '@/lib/api/docpol';

const UNIT_TYPES: UnitType[] = ['REGPOL', 'DIVINCRI', 'DEPINCRI', 'COMISARIA', 'OTRA'];

export default function Paso2Unidad() {
  const router = useRouter();
  const [query, setQuery] = useState('');
  const [creating, setCreating] = useState(false);
  const [newUnit, setNewUnit] = useState<CreateUnitInput>({
    name: '',
    sigla: '',
    type: 'DEPINCRI',
    district: '',
    province: '',
    department: '',
  });
  const setNU = (k: keyof CreateUnitInput) => (v: string) => setNewUnit((u) => ({ ...u, [k]: v }));

  const { data: results = [] } = useQuery({
    queryKey: ['units', query],
    queryFn: () => api.searchUnits(query || undefined),
  });

  const assign = useMutation({
    mutationFn: (payload: { unitId?: string; newUnit?: CreateUnitInput }) => api.setUnit(payload),
    onSuccess: () => router.push('/onboarding/paso-3-assets'),
  });

  return (
    <div>
      <h1 className="font-display text-2xl text-text-primary">Tu unidad</h1>
      <p className="mt-1 text-sm text-text-secondary">
        Búscala en el catálogo o regístrala. Su sigla arma los correlativos.
      </p>

      {!creating ? (
        <div className="mt-6 space-y-4">
          <TextField
            label="Buscar unidad"
            id="q"
            value={query}
            onChange={setQuery}
            placeholder="DEPINCRI Pacasmayo…"
          />
          <ul className="max-h-64 space-y-2 overflow-auto">
            {results.map((u) => (
              <li key={u.id}>
                <button
                  type="button"
                  disabled={assign.isPending}
                  onClick={() => assign.mutate({ unitId: u.id })}
                  className="w-full rounded-md border border-border bg-surface-1 p-3 text-left transition-colors hover:bg-surface-2"
                >
                  <p className="text-sm text-text-primary">{u.name}</p>
                  <p className="font-mono text-xs text-text-tertiary">{u.sigla}</p>
                </button>
              </li>
            ))}
            {results.length === 0 && (
              <li className="rounded-md border border-dashed border-border p-3 text-sm text-text-tertiary">
                Sin resultados. Puedes registrar tu unidad.
              </li>
            )}
          </ul>
          <Button variant="ghost" type="button" onClick={() => setCreating(true)}>
            Registrar unidad nueva
          </Button>
        </div>
      ) : (
        <form
          className="mt-6 space-y-4"
          onSubmit={(e) => {
            e.preventDefault();
            assign.mutate({ newUnit });
          }}
        >
          <TextField label="Nombre" id="name" value={newUnit.name} onChange={setNU('name')} placeholder="DEPINCRI PACASMAYO" />
          <TextField
            label="Sigla"
            id="sigla"
            value={newUnit.sigla}
            onChange={setNU('sigla')}
            placeholder="REGPOL.LL/DIVINCRI.T/DEPINCRI.PMYO"
          />
          <div>
            <label htmlFor="type" className="mb-1 block text-sm text-text-secondary">
              Tipo
            </label>
            <select
              id="type"
              value={newUnit.type}
              onChange={(e) => setNewUnit((u) => ({ ...u, type: e.target.value as UnitType }))}
              className="w-full rounded-md border border-border bg-surface-2 px-3 py-2 text-sm text-text-primary outline-none focus:border-border-strong"
            >
              {UNIT_TYPES.map((t) => (
                <option key={t} value={t}>
                  {t}
                </option>
              ))}
            </select>
          </div>
          <div className="grid grid-cols-3 gap-3">
            <TextField label="Distrito" id="district" value={newUnit.district ?? ''} onChange={setNU('district')} />
            <TextField label="Provincia" id="province" value={newUnit.province ?? ''} onChange={setNU('province')} />
            <TextField label="Departamento" id="department" value={newUnit.department ?? ''} onChange={setNU('department')} />
          </div>
          <div className="flex justify-between pt-2">
            <Button variant="ghost" type="button" onClick={() => setCreating(false)}>
              Volver a buscar
            </Button>
            <Button type="submit" disabled={assign.isPending}>
              {assign.isPending ? 'Guardando…' : 'Guardar y continuar'}
            </Button>
          </div>
        </form>
      )}
    </div>
  );
}
