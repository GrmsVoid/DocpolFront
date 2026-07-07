'use client';

import { useMutation } from '@tanstack/react-query';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { api } from '@/lib/api/docpol';
import { HttpError } from '@/lib/api/http-client';
import { useAuthStore } from '@/lib/stores/auth';

export default function RegistroPage() {
  const router = useRouter();
  const setSession = useAuthStore((s) => s.setSession);
  const [form, setForm] = useState({ firstName: '', lastName: '', email: '', password: '' });
  const set = (k: keyof typeof form) => (v: string) => setForm((f) => ({ ...f, [k]: v }));

  const mutation = useMutation({
    mutationFn: () => api.register(form),
    onSuccess: (res) => {
      setSession(res.accessToken, res.user);
      router.push('/onboarding/paso-1-datos');
    },
  });

  const error =
    mutation.error instanceof HttpError && mutation.error.status === 409
      ? 'Ya existe una cuenta con ese correo.'
      : mutation.error
        ? 'No se pudo crear la cuenta. Revisa los datos.'
        : null;

  return (
    <div>
      <h1 className="font-display text-2xl text-text-primary">Crear cuenta</h1>
      <p className="mt-1 text-sm text-text-secondary">Gratis. 10 créditos al mes, sin tarjeta.</p>

      <Link href="/auth/google" className="mt-6 block">
        <Button variant="outline" className="w-full" type="button">
          Registrarme con Google
        </Button>
      </Link>

      <div className="my-6 flex items-center gap-3 text-xs text-text-tertiary">
        <span className="h-px flex-1 bg-border" />o<span className="h-px flex-1 bg-border" />
      </div>

      <form
        className="space-y-4"
        onSubmit={(e) => {
          e.preventDefault();
          mutation.mutate();
        }}
      >
        <div className="grid grid-cols-2 gap-3">
          <Field label="Nombres" id="firstName" value={form.firstName} onChange={set('firstName')} />
          <Field label="Apellidos" id="lastName" value={form.lastName} onChange={set('lastName')} />
        </div>
        <Field label="Correo" id="email" type="email" value={form.email} onChange={set('email')} autoComplete="email" />
        <Field
          label="Contraseña"
          id="password"
          type="password"
          value={form.password}
          onChange={set('password')}
          autoComplete="new-password"
          hint="Mínimo 8 caracteres"
        />
        {error && <p className="text-sm text-danger">{error}</p>}
        <Button type="submit" className="w-full" disabled={mutation.isPending}>
          {mutation.isPending ? 'Creando…' : 'Crear cuenta'}
        </Button>
      </form>

      <p className="mt-6 text-center text-sm text-text-secondary">
        ¿Ya tienes cuenta?{' '}
        <Link href="/login" className="text-accent hover:text-accent-hover">
          Ingresar
        </Link>
      </p>
    </div>
  );
}

function Field({
  label,
  id,
  type = 'text',
  value,
  onChange,
  autoComplete,
  hint,
}: {
  label: string;
  id: string;
  type?: string;
  value: string;
  onChange: (v: string) => void;
  autoComplete?: string;
  hint?: string;
}) {
  return (
    <div>
      <label htmlFor={id} className="mb-1 block text-sm text-text-secondary">
        {label}
      </label>
      <input
        id={id}
        type={type}
        autoComplete={autoComplete}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        required
        minLength={type === 'password' ? 8 : undefined}
        className="w-full rounded-md border border-border bg-surface-2 px-3 py-2 text-sm text-text-primary outline-none focus:border-border-strong"
      />
      {hint && <p className="mt-1 text-xs text-text-tertiary">{hint}</p>}
    </div>
  );
}
