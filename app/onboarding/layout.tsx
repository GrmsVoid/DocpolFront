'use client';

import { usePathname, useRouter } from 'next/navigation';
import { useEffect } from 'react';
import { useAuthStore } from '@/lib/stores/auth';
import { cn } from '@/lib/utils';

const STEPS = [
  { path: '/onboarding/paso-1-datos', label: 'Datos' },
  { path: '/onboarding/paso-2-unidad', label: 'Unidad' },
  { path: '/onboarding/paso-3-assets', label: 'Sellos' },
  { path: '/onboarding/paso-4-listo', label: 'Listo' },
];

export default function OnboardingLayout({ children }: { children: React.ReactNode }) {
  const router = useRouter();
  const pathname = usePathname();
  const status = useAuthStore((s) => s.status);
  const currentIndex = STEPS.findIndex((s) => pathname.startsWith(s.path));

  // Guard: espera al refresh silencioso; si no hay sesión, a login.
  useEffect(() => {
    if (status === 'anonymous') router.replace('/login');
  }, [status, router]);

  if (status !== 'authenticated') {
    return (
      <div className="grid min-h-screen place-items-center bg-bg text-sm text-text-tertiary">
        Cargando…
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-bg">
      <div className="mx-auto max-w-xl px-6 py-12">
        {/* Stepper */}
        <ol className="mb-10 flex items-center gap-2">
          {STEPS.map((step, i) => (
            <li key={step.path} className="flex flex-1 items-center gap-2">
              <span
                className={cn(
                  'grid size-7 shrink-0 place-items-center rounded-full text-xs font-medium',
                  i < currentIndex && 'bg-brand text-accent',
                  i === currentIndex && 'bg-accent text-[#1a1e1b]',
                  i > currentIndex && 'bg-surface-2 text-text-tertiary',
                )}
              >
                {i + 1}
              </span>
              <span
                className={cn(
                  'text-xs',
                  i === currentIndex ? 'text-text-primary' : 'text-text-tertiary',
                )}
              >
                {step.label}
              </span>
              {i < STEPS.length - 1 && <span className="h-px flex-1 bg-border" />}
            </li>
          ))}
        </ol>
        {children}
      </div>
    </div>
  );
}
