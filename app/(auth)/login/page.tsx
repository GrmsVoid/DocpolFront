'use client';

import { useMutation } from '@tanstack/react-query';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { api } from '@/lib/api/docpol';
import { HttpError } from '@/lib/api/http-client';
import { useAuthStore } from '@/lib/stores/auth';

export default function LoginPage() {
  const router = useRouter();
  const setSession = useAuthStore((s) => s.setSession);
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  const mutation = useMutation({
    mutationFn: () => api.login({ email, password }),
    onSuccess: (res) => {
      setSession(res.accessToken, res.user);
      router.push(res.onboardingDone ? '/inicio' : '/onboarding/paso-1-datos');
    },
  });

  const error =
    mutation.error instanceof HttpError && mutation.error.status === 401
      ? 'Correo o contraseña incorrectos.'
      : mutation.error
        ? 'No se pudo iniciar sesión. Intenta de nuevo.'
        : null;

  return (
    <div>
      <h1 className="font-display text-2xl text-text-primary">Ingresar</h1>
      <p className="mt-1 text-sm text-text-secondary">Bienvenido de vuelta.</p>

      <Link href="/auth/google" className="mt-6 block">
        <Button variant="outline" className="w-full" type="button">
          Continuar con Google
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
        <Field label="Correo" id="email" type="email" value={email} onChange={setEmail} autoComplete="email" />
        <Field
          label="Contraseña"
          id="password"
          type="password"
          value={password}
          onChange={setPassword}
          autoComplete="current-password"
        />
        {error && <p className="text-sm text-danger">{error}</p>}
        <Button type="submit" className="w-full" disabled={mutation.isPending}>
          {mutation.isPending ? 'Ingresando…' : 'Ingresar'}
        </Button>
      </form>

      <p className="mt-6 text-center text-sm text-text-secondary">
        ¿No tienes cuenta?{' '}
        <Link href="/registro" className="text-accent hover:text-accent-hover">
          Regístrate gratis
        </Link>
      </p>
    </div>
  );
}

function Field({
  label,
  id,
  type,
  value,
  onChange,
  autoComplete,
}: {
  label: string;
  id: string;
  type: string;
  value: string;
  onChange: (v: string) => void;
  autoComplete?: string;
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
        className="w-full rounded-md border border-border bg-surface-2 px-3 py-2 text-sm text-text-primary outline-none focus:border-border-strong"
      />
    </div>
  );
}
