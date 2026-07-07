'use client';

import { useMutation, useQuery } from '@tanstack/react-query';
import { useRouter } from 'next/navigation';
import { useEffect, useState } from 'react';
import { Button } from '@/components/ui/button';
import { TextField } from '@/components/ui/text-field';
import { api } from '@/lib/api/docpol';

export default function Paso1Datos() {
  const router = useRouter();
  const { data: me } = useQuery({ queryKey: ['me'], queryFn: api.getMe });
  const [form, setForm] = useState({ firstName: '', lastName: '', grade: '', dni: '', cip: '', phone: '' });
  const set = (k: keyof typeof form) => (v: string) => setForm((f) => ({ ...f, [k]: v }));

  useEffect(() => {
    if (me) {
      setForm({
        firstName: me.firstName ?? '',
        lastName: me.lastName ?? '',
        grade: me.grade ?? '',
        dni: me.dni ?? '',
        cip: me.cip ?? '',
        phone: me.phone ?? '',
      });
    }
  }, [me]);

  const mutation = useMutation({
    mutationFn: () =>
      api.updateProfile({
        firstName: form.firstName,
        lastName: form.lastName,
        grade: form.grade || undefined,
        dni: form.dni || undefined,
        cip: form.cip || undefined,
        phone: form.phone || undefined,
      }),
    onSuccess: () => router.push('/onboarding/paso-2-unidad'),
  });

  return (
    <div>
      <h1 className="font-display text-2xl text-text-primary">Tus datos</h1>
      <p className="mt-1 text-sm text-text-secondary">
        Se inyectan automáticamente en cada documento. Tu DNI, CIP y teléfono se guardan cifrados.
      </p>

      <form
        className="mt-6 space-y-4"
        onSubmit={(e) => {
          e.preventDefault();
          mutation.mutate();
        }}
      >
        <div className="grid grid-cols-2 gap-3">
          <TextField label="Nombres" id="firstName" value={form.firstName} onChange={set('firstName')} />
          <TextField label="Apellidos" id="lastName" value={form.lastName} onChange={set('lastName')} />
        </div>
        <TextField label="Grado" id="grade" value={form.grade} onChange={set('grade')} placeholder="S2 PNP" />
        <div className="grid grid-cols-2 gap-3">
          <TextField
            label="DNI"
            id="dni"
            value={form.dni}
            onChange={set('dni')}
            maxLength={8}
            inputMode="numeric"
            placeholder="41392818"
          />
          <TextField label="CIP" id="cip" value={form.cip} onChange={set('cip')} placeholder="123456" />
        </div>
        <TextField
          label="Celular"
          id="phone"
          value={form.phone}
          onChange={set('phone')}
          maxLength={9}
          inputMode="tel"
          placeholder="987654321"
        />
        {mutation.isError && (
          <p className="text-sm text-danger">
            Revisa los campos: DNI de 8 dígitos y celular de 9 dígitos.
          </p>
        )}
        <div className="flex justify-end pt-2">
          <Button type="submit" disabled={mutation.isPending}>
            {mutation.isPending ? 'Guardando…' : 'Continuar'}
          </Button>
        </div>
      </form>
    </div>
  );
}
