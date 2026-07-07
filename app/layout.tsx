import type { Metadata } from 'next';
import { Fraunces, Hanken_Grotesk, JetBrains_Mono } from 'next/font/google';
import { Providers } from './providers';
import './globals.css';

// Tipografías del sistema de diseño (plan/04 §0.1). Se exponen como variables CSS
// que globals.css referencia en --font-display/--font-body/--font-mono.
const fraunces = Fraunces({
  subsets: ['latin'],
  variable: '--font-fraunces',
  display: 'swap',
});
const hanken = Hanken_Grotesk({
  subsets: ['latin'],
  variable: '--font-hanken',
  display: 'swap',
});
const jetbrains = JetBrains_Mono({
  subsets: ['latin'],
  variable: '--font-jetbrains',
  display: 'swap',
});

export const metadata: Metadata = {
  title: 'DOCPOL — Documentación policial asistida por IA',
  description:
    'Redacta documentación policial PNP conforme al Manual (R.D. N°776-2016) en minutos, con un asistente que nunca ve datos personales reales.',
  openGraph: {
    title: 'DOCPOL — Documentación policial asistida por IA',
    description:
      'Citaciones, actas, informes y oficios con el formato exacto del manual. Tu asistente ESCRIBA nunca ve datos personales reales.',
    images: [{ url: '/og/og-main.png', width: 1731, height: 909 }],
    locale: 'es_PE',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    images: ['/og/og-main.png'],
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="es" className={`${fraunces.variable} ${hanken.variable} ${jetbrains.variable}`}>
      <body>
        <Providers>{children}</Providers>
      </body>
    </html>
  );
}
