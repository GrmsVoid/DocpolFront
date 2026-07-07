import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { Logo, LogoLockup } from '@/components/brand/Logo';
import { SmoothScroll } from '@/components/motion/SmoothScroll';
import { IntroLoader } from '@/components/motion/IntroLoader';

export default function MarketingLayout({ children }: { children: React.ReactNode }) {
  return (
    <SmoothScroll>
    <IntroLoader />
    <div className="min-h-screen bg-hero-mesh">
      <header className="sticky top-0 z-50 border-b border-border/60 bg-bg/70 backdrop-blur-xl">
        <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-6">
          <Link href="/" className="transition-opacity hover:opacity-80">
            <LogoLockup />
          </Link>
          <nav className="hidden items-center gap-8 text-sm text-text-secondary md:flex">
            <Link href="/#producto" className="transition-colors hover:text-text-primary">
              Producto
            </Link>
            <Link href="/#seguridad" className="transition-colors hover:text-text-primary">
              Seguridad
            </Link>
            <Link href="/precios" className="transition-colors hover:text-text-primary">
              Precios
            </Link>
          </nav>
          <div className="flex items-center gap-2">
            <Link href="/login">
              <Button variant="ghost" size="sm">
                Ingresar
              </Button>
            </Link>
            <Link href="/registro">
              <Button size="sm" className="shine">
                Probar gratis
              </Button>
            </Link>
          </div>
        </div>
      </header>

      <main>{children}</main>

      <footer className="border-t border-border/60">
        <div className="mx-auto grid max-w-6xl gap-8 px-6 py-14 md:grid-cols-[1.4fr_1fr_1fr]">
          <div>
            <Logo size={34} />
            <p className="mt-4 max-w-xs text-sm leading-relaxed text-text-tertiary">
              Documentación policial impecable, conforme al Manual R.D. N°776-2016, con un asistente
              que nunca ve datos personales reales.
            </p>
          </div>
          <div>
            <p className="text-sm font-medium text-text-secondary">Producto</p>
            <ul className="mt-3 space-y-2 text-sm text-text-tertiary">
              <li>
                <Link href="/precios" className="hover:text-text-primary">
                  Precios
                </Link>
              </li>
              <li>
                <Link href="/registro" className="hover:text-text-primary">
                  Crear cuenta
                </Link>
              </li>
            </ul>
          </div>
          <div>
            <p className="text-sm font-medium text-text-secondary">Legal</p>
            <ul className="mt-3 space-y-2 text-sm text-text-tertiary">
              <li>
                <Link href="/legal/privacidad" className="hover:text-text-primary">
                  Privacidad
                </Link>
              </li>
              <li>
                <Link href="/legal/terminos" className="hover:text-text-primary">
                  Términos
                </Link>
              </li>
            </ul>
          </div>
        </div>
        <div className="border-t border-border/60">
          <div className="mx-auto max-w-6xl px-6 py-6 text-xs text-text-tertiary">
            <p>
              Herramienta privada de apoyo a la redacción. El contenido y su uso son responsabilidad
              del efectivo. No es un sistema oficial de la PNP.
            </p>
            <p className="mt-2">
              © {new Date().getFullYear()} DOCPOL · Conforme al Manual R.D. N°776-2016-DIRGEN/EMG-PNP
            </p>
          </div>
        </div>
      </footer>
    </div>
    </SmoothScroll>
  );
}
