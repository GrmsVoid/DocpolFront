import Link from 'next/link';
import { ShieldCheck, Sparkles } from 'lucide-react';
import { Logo, LogoLockup } from '@/components/brand/Logo';

export default function AuthLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="grid min-h-screen lg:grid-cols-2">
      {/* Panel de marca (izquierda, solo en pantallas grandes) */}
      <aside className="relative hidden overflow-hidden bg-hero-mesh p-12 lg:flex lg:flex-col lg:justify-between">
        <div className="grain absolute inset-0" />
        <Link href="/" className="relative z-10 transition-opacity hover:opacity-80">
          <LogoLockup size={34} />
        </Link>

        <div className="relative z-10 max-w-md">
          <h2 className="font-display text-4xl leading-tight tracking-tight text-text-primary">
            El despacho digital de la <span className="text-gold-gradient">documentación policial</span>.
          </h2>
          <p className="mt-4 text-text-secondary">
            Formatos exactos al manual, correlativos automáticos y un asistente que nunca ve datos
            personales reales.
          </p>
          <ul className="mt-8 space-y-3 text-sm text-text-secondary">
            <li className="flex items-center gap-3">
              <span className="grid size-8 place-items-center rounded-lg bg-surface-2/60 text-accent">
                <ShieldCheck className="size-4" />
              </span>
              PII seudonimizada y cifrada por campo
            </li>
            <li className="flex items-center gap-3">
              <span className="grid size-8 place-items-center rounded-lg bg-surface-2/60 text-accent">
                <Sparkles className="size-4" />
              </span>
              10 documentos gratis cada mes
            </li>
          </ul>
        </div>

        <p className="relative z-10 font-mono text-xs text-text-tertiary">
          Conforme al Manual R.D. N°776-2016-DIRGEN/EMG-PNP
        </p>
      </aside>

      {/* Formulario (derecha) */}
      <div className="flex items-center justify-center bg-app-mesh px-6 py-12">
        <div className="w-full max-w-sm">
          <Link href="/" className="mb-8 flex items-center justify-center gap-2 lg:hidden">
            <Logo size={36} />
            <span className="font-display text-xl tracking-tight text-text-primary">DOCPOL</span>
          </Link>
          <div className="glass-strong rounded-2xl p-8 shadow-2xl">{children}</div>
        </div>
      </div>
    </div>
  );
}
