import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { cn } from '@/lib/utils';

// Planes según plan/08-monetizacion.md §1. (Los precios/límites reales vendrán del
// endpoint /billing/plans cuando el módulo billing esté implementado — Fase 1.)
const plans = [
  {
    code: 'free',
    name: 'Free',
    price: 'S/ 0',
    credits: '10 créditos/mes',
    highlight: false,
    features: ['5 formatos básicos', 'Export PDF con marca de agua', '1 caso activo', 'IA limitada'],
  },
  {
    code: 'suboficial',
    name: 'Suboficial',
    price: 'S/ 24.90',
    credits: '60 créditos/mes',
    highlight: true,
    features: ['Los 14 formatos MVP', 'Sin marca de agua', 'docx + pdf', 'Hasta 10 casos'],
  },
  {
    code: 'oficial',
    name: 'Oficial',
    price: 'S/ 49.90',
    credits: '200 créditos/mes',
    highlight: false,
    features: ['Los 69 formatos', 'Búsqueda IA por caso', 'Paquetes de diligencia', 'Casos ilimitados'],
  },
  {
    code: 'unidad',
    name: 'Unidad',
    price: 'S/ 39.90',
    credits: '250 créditos/usuario',
    highlight: false,
    features: ['Multiusuario y roles', 'Sellos de unidad', 'Auditoría de unidad', 'Mín. 10 usuarios'],
  },
];

export default function PreciosPage() {
  return (
    <section className="mx-auto max-w-6xl px-6 py-20">
      <div className="text-center">
        <h1 className="font-display text-4xl text-text-primary">Planes</h1>
        <p className="mt-3 text-text-secondary">
          Freemium con créditos. Generar documento = 2 · mensaje IA = 1 · paquete = 5.
        </p>
      </div>
      <div className="mt-12 grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        {plans.map((p) => (
          <div
            key={p.code}
            className={cn(
              'flex flex-col rounded-lg border bg-surface-1 p-6',
              p.highlight ? 'border-accent' : 'border-border',
            )}
          >
            {p.highlight && (
              <span className="mb-3 self-start rounded-full bg-accent/15 px-2 py-0.5 text-xs font-medium text-accent">
                Más popular
              </span>
            )}
            <h3 className="font-display text-xl text-text-primary">{p.name}</h3>
            <p className="mt-2 font-mono text-2xl text-text-primary">{p.price}</p>
            <p className="text-sm text-text-tertiary">{p.credits}</p>
            <ul className="mt-6 flex-1 space-y-2 text-sm text-text-secondary">
              {p.features.map((f) => (
                <li key={f} className="flex gap-2">
                  <span className="text-accent">·</span>
                  {f}
                </li>
              ))}
            </ul>
            <Link href="/registro" className="mt-6">
              <Button variant={p.highlight ? 'primary' : 'outline'} className="w-full">
                {p.code === 'free' ? 'Empezar gratis' : 'Elegir plan'}
              </Button>
            </Link>
          </div>
        ))}
      </div>
    </section>
  );
}
