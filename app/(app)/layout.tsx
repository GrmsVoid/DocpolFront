'use client';

import { useMutation, useQuery } from '@tanstack/react-query';
import Link from 'next/link';
import { usePathname, useRouter } from 'next/navigation';
import { useEffect } from 'react';
import {
  BookOpen,
  CalendarDays,
  FileText,
  FolderOpen,
  LayoutDashboard,
  LogOut,
  Sparkles,
  UserRound,
} from 'lucide-react';
import { api } from '@/lib/api/docpol';
import { Logo, LogoLockup } from '@/components/brand/Logo';
import { EscribaMascot } from '@/components/brand/EscribaMascot';
import { useAuthStore } from '@/lib/stores/auth';
import { cn } from '@/lib/utils';

// Shell autenticado (plan/04 §UX asistente-first): sidebar con insignia, topbar con
// saldo de créditos siempre visible, y presencia del asistente ESCRIBA (columna derecha).
const nav = [
  { href: '/inicio', label: 'Inicio', icon: LayoutDashboard },
  { href: '/casos', label: 'Casos', icon: FolderOpen },
  { href: '/documentos', label: 'Documentos', icon: FileText },
  { href: '/agenda', label: 'Agenda', icon: CalendarDays },
  { href: '/manual', label: 'Manual', icon: BookOpen },
  { href: '/cuenta/perfil', label: 'Cuenta', icon: UserRound },
];

export default function AppLayout({ children }: { children: React.ReactNode }) {
  const router = useRouter();
  const pathname = usePathname();
  const status = useAuthStore((s) => s.status);
  const clear = useAuthStore((s) => s.clear);

  useEffect(() => {
    if (status === 'anonymous') router.replace('/login');
  }, [status, router]);

  const { data: me } = useQuery({
    queryKey: ['me'],
    queryFn: api.getMe,
    enabled: status === 'authenticated',
  });

  const logout = useMutation({
    mutationFn: api.logout,
    onSuccess: () => {
      clear();
      router.replace('/login');
    },
  });

  if (status !== 'authenticated') {
    return (
      <div className="grid min-h-screen place-items-center bg-app-mesh text-sm text-text-tertiary">
        Cargando…
      </div>
    );
  }

  const initials = me ? `${me.firstName[0] ?? ''}${me.lastName[0] ?? ''}`.toUpperCase() : '··';
  const saludo = me ? `${me.grade ? me.grade + ' ' : ''}${me.lastName}` : '';
  const planName = me?.planCode ? me.planCode[0].toUpperCase() + me.planCode.slice(1) : 'Free';

  return (
    <div className="flex min-h-screen bg-app-mesh">
      {/* Sidebar */}
      <aside className="hidden w-64 shrink-0 flex-col border-r border-border/60 bg-surface-1/60 backdrop-blur-xl md:flex">
        <div className="flex h-16 items-center px-6">
          <Link href="/inicio" className="transition-opacity hover:opacity-80">
            <LogoLockup />
          </Link>
        </div>

        <nav className="flex flex-1 flex-col gap-1 px-3 py-4">
          <p className="px-3 pb-2 text-[10px] font-medium uppercase tracking-widest text-text-tertiary">
            Espacio de trabajo
          </p>
          {nav.map((item) => {
            const active = pathname.startsWith(item.href);
            return (
              <Link
                key={item.href}
                href={item.href}
                className={cn(
                  'group flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm transition-all duration-200',
                  active
                    ? 'nav-active-bar bg-surface-2 font-medium text-text-primary'
                    : 'text-text-secondary hover:bg-surface-2/60 hover:text-text-primary',
                )}
              >
                <item.icon
                  className={cn(
                    'size-[18px] transition-colors',
                    active ? 'text-accent' : 'text-text-tertiary group-hover:text-text-secondary',
                  )}
                />
                {item.label}
              </Link>
            );
          })}
        </nav>

        {/* Tarjeta de plan */}
        <div className="m-3 rounded-xl border border-border bg-surface-2/50 p-4">
          <div className="flex items-center justify-between">
            <span className="text-xs text-text-tertiary">Plan {planName}</span>
            <span className="font-mono text-sm text-accent">{me?.credits ?? 0}</span>
          </div>
          <div className="mt-2 h-1.5 overflow-hidden rounded-full bg-bg">
            <div
              className="h-full rounded-full bg-accent/80"
              style={{ width: `${Math.min(100, ((me?.credits ?? 0) / 10) * 100)}%` }}
            />
          </div>
          <Link
            href="/precios"
            className="mt-3 block text-center text-xs text-text-secondary transition-colors hover:text-accent"
          >
            Ver planes →
          </Link>
        </div>
      </aside>

      {/* Columna principal */}
      <div className="flex min-w-0 flex-1 flex-col">
        <header className="sticky top-0 z-30 flex h-16 items-center justify-between gap-3 border-b border-border/60 bg-bg/60 px-4 backdrop-blur-xl md:px-6">
          <span className="md:hidden">
            <Logo size={30} />
          </span>
          <span className="hidden truncate text-sm text-text-secondary sm:block">
            {saludo && `Hola, ${saludo}`}
          </span>
          <div className="flex items-center gap-2 md:gap-3">
            <span className="pill flex items-center gap-1.5 rounded-full px-3 py-1.5 font-mono text-xs text-accent">
              <Sparkles className="size-3.5" />
              {me?.credits ?? 0} créditos
            </span>
            <span className="grid size-9 place-items-center rounded-full border border-border bg-surface-2 text-xs font-medium text-text-secondary">
              {initials}
            </span>
            <button
              type="button"
              onClick={() => logout.mutate()}
              className="grid size-9 place-items-center rounded-full text-text-tertiary transition-colors hover:bg-surface-2 hover:text-text-primary"
              title="Salir"
            >
              <LogOut className="size-4" />
            </button>
          </div>
        </header>

        <div className="flex min-h-0 flex-1">
          <main className="flex-1 overflow-auto p-4 pb-28 md:p-8 md:pb-8">{children}</main>

          {/* Rail ESCRIBA */}
          <aside className="hidden w-72 shrink-0 border-l border-border/60 bg-surface-1/50 p-4 backdrop-blur-xl xl:block">
            <div className="rounded-xl border border-accent/20 bg-gradient-to-b from-accent/10 to-transparent p-4">
              <div className="flex justify-center">
                <EscribaMascot size={92} mood="idle" />
              </div>
              <div className="mt-1 flex items-center justify-center gap-2">
                <span className="font-display text-sm text-text-primary">ESCRIBA</span>
                <span className="size-1.5 animate-pulse rounded-full bg-accent" />
              </div>
              <p className="mt-2 text-center text-sm leading-relaxed text-text-secondary">
                Tu escribano digital. Redacto hechos, sugiero tipificación y consulto el manual.
              </p>
            </div>

            <Link
              href="/manual"
              className="mt-3 flex items-center gap-3 rounded-xl border border-border bg-surface-2/40 p-3 text-sm text-text-secondary transition-colors hover:border-border-strong hover:text-text-primary"
            >
              <BookOpen className="size-4 text-accent" />
              Chat del Manual
            </Link>

            <div className="mt-3 flex items-start gap-2 rounded-xl border border-border bg-surface-2/30 p-3 text-xs text-text-tertiary">
              <Logo size={16} className="mt-0.5 shrink-0" />
              PII protegida — tus datos personales se envían seudonimizados a la IA.
            </div>
          </aside>
        </div>
      </div>

      {/* Navegación inferior (solo móvil) */}
      <nav className="fixed inset-x-0 bottom-0 z-40 border-t border-border/60 bg-surface-1/95 pb-[env(safe-area-inset-bottom)] backdrop-blur-xl md:hidden">
        <div className="grid grid-cols-5">
          {nav
            .filter((i) => i.href !== '/agenda')
            .map((item) => {
              const active = pathname.startsWith(item.href);
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className={cn(
                    'flex flex-col items-center gap-1 py-2.5 text-[10px] transition-colors',
                    active ? 'text-accent' : 'text-text-tertiary hover:text-text-secondary',
                  )}
                >
                  <item.icon className="size-5" />
                  {item.label}
                  <span
                    className={cn(
                      'h-0.5 w-6 rounded-full transition-colors',
                      active ? 'bg-accent' : 'bg-transparent',
                    )}
                  />
                </Link>
              );
            })}
        </div>
      </nav>
    </div>
  );
}
