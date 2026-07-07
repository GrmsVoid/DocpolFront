'use client';

import Link from 'next/link';
import { useRef, useState } from 'react';
import { AnimatePresence, motion, useScroll, useTransform } from 'motion/react';
import { useGSAP } from '@gsap/react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import {
  ArrowRight,
  BookOpen,
  Check,
  ChevronDown,
  FileCheck2,
  Hash,
  Lock,
  ShieldCheck,
  Sparkles,
  UserCog,
  Wand2,
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { HeroShowcase } from '@/components/brand/HeroShowcase';
import { MascotImage } from '@/components/brand/MascotImage';
import { Counter, Magnetic, Marquee, Reveal, Spotlight } from '@/components/motion/primitives';

gsap.registerPlugin(ScrollTrigger);

const HEADLINE = ['Documentación', 'policial', 'impecable,', 'en', 'minutos.'];

const features = [
  { icon: FileCheck2, title: '69 formatos oficiales', body: 'Plantillas exactas al Manual: márgenes 3.5/2.0, Impact 16, Arial 12, membrete y sello. Solo llenas y exportas.', big: true },
  { icon: Wand2, title: 'ESCRIBA, tu asistente', body: 'Redacta hechos, sugiere tipificación y afina el estilo policial con la calidad de los mejores modelos.' },
  { icon: BookOpen, title: 'Chat del Manual', body: 'Pregunta cualquier duda del R.D. N°776-2016 y recibe respuestas citadas por página.' },
  { icon: UserCog, title: 'Perfil precargado', body: 'Grado, CIP, unidad, sede, logos y sellos se inyectan solos en cada documento.' },
  { icon: Hash, title: 'Correlativos automáticos', body: 'Numeración anual por unidad y tipo, sin duplicados ni saltos.' },
  { icon: ShieldCheck, title: 'PII que nunca sale', body: 'Los datos reales se seudonimizan antes de tocar la IA. Cifrado por campo y auditoría sin PII.', big: true },
];

const steps = [
  { n: '01', title: 'Crea el caso', body: 'Registra partes y datos una sola vez. ESCRIBA puede armarlo desde una descripción libre.' },
  { n: '02', title: 'Elige el formato', body: 'Del catálogo conforme al manual. El formulario se adapta a cada documento y muestra un preview A4 en vivo.' },
  { n: '03', title: 'Genera y exporta', body: 'Correlativo asignado, validación de conformidad y PDF/Word con el formato oficial exacto.' },
];

const plans = [
  { name: 'Free', price: '0', credits: '10 documentos/mes', features: ['5 formatos básicos', 'Exportación PDF', 'Chat del Manual'], cta: 'Empezar gratis', highlight: false },
  { name: 'Suboficial', price: '24.90', credits: '60 documentos/mes', features: ['14 formatos MVP', 'Exportación PDF y Word', 'ESCRIBA sin límites prácticos', 'Agenda con recordatorios'], cta: 'Elegir Suboficial', highlight: true },
  { name: 'Oficial', price: '49.90', credits: '200 documentos/mes', features: ['Todos los formatos', 'Búsqueda natural de casos', 'Paquetes de diligencia', 'Casos compartidos'], cta: 'Elegir Oficial', highlight: false },
];

const faqs = [
  { q: '¿Los datos personales reales salen hacia la IA?', a: 'Nunca. Antes de cada consulta reemplazamos nombres, DNI y teléfonos por marcadores seudónimos. La IA trabaja con [DENUNCIANTE_1]; al volver se re-identifica solo para ti. Además, la PII se cifra por campo (AES-256-GCM).' },
  { q: '¿Es un sistema oficial de la PNP?', a: 'No. DOCPOL es una herramienta privada de apoyo a la redacción, conforme al Manual R.D. N°776-2016. El contenido y su uso son responsabilidad del efectivo.' },
  { q: '¿Qué formatos están disponibles?', a: 'El MVP incluye 14 formatos maquetados y validados (citación, actas, informes, oficio, parte, manifestación y más). El catálogo completo llega a los 69 formatos del manual.' },
  { q: '¿Puedo exportar a Word?', a: 'Sí, en los planes de pago. El plan Free exporta en PDF con marca de agua. Todos los PDF respetan márgenes, tipografías y membrete del manual.' },
];

export default function LandingPage() {
  const heroRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: heroRef, offset: ['start start', 'end start'] });
  const artY = useTransform(scrollYProgress, [0, 1], [0, 120]);
  const artOpacity = useTransform(scrollYProgress, [0, 0.8], [1, 0.3]);

  const hiwRef = useRef<HTMLDivElement>(null);
  useGSAP(
    () => {
      gsap.to('.hiw-progress', {
        scaleY: 1,
        ease: 'none',
        scrollTrigger: { trigger: hiwRef.current, start: 'top 60%', end: 'bottom 70%', scrub: true },
      });
    },
    { scope: hiwRef },
  );

  return (
    <>
      {/* ── Hero ───────────────────────────────────────────────────────────── */}
      <section ref={heroRef} className="relative overflow-hidden">
        {/* Spotlight superior (contraste luz/sombra) */}
        <div className="pointer-events-none absolute inset-x-0 -top-32 mx-auto h-[520px] max-w-4xl bg-[radial-gradient(50%_50%_at_50%_50%,rgba(216,178,74,0.12),transparent_70%)]" />
        <div className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-accent/30 to-transparent" />
        {/* Orbes de gradiente animados */}
        <motion.div
          aria-hidden
          className="pointer-events-none absolute -right-40 -top-40 size-[520px] rounded-full bg-accent/10 blur-[120px]"
          animate={{ y: [0, 30, 0], opacity: [0.5, 0.8, 0.5] }}
          transition={{ duration: 9, repeat: Infinity, ease: 'easeInOut' }}
        />
        <motion.div
          aria-hidden
          className="pointer-events-none absolute -left-40 top-40 size-[460px] rounded-full bg-brand/30 blur-[120px]"
          animate={{ y: [0, -24, 0] }}
          transition={{ duration: 11, repeat: Infinity, ease: 'easeInOut' }}
        />

        <div className="mx-auto grid max-w-6xl items-center gap-12 px-6 pb-20 pt-16 md:pt-24 lg:grid-cols-[1.05fr_0.95fr]">
          <div>
            <motion.p
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
              className="pill mb-6 inline-flex items-center gap-2 rounded-full px-3 py-1.5 text-xs text-text-secondary"
            >
              <span className="size-1.5 animate-pulse rounded-full bg-accent" />
              Conforme al Manual de Documentación Policial PNP
            </motion.p>

            <h1 className="font-display text-4xl leading-[1.04] tracking-tight text-text-primary md:text-[4.1rem]">
              {HEADLINE.map((word, i) => (
                <span key={i} className="mr-[0.25em] inline-block overflow-hidden align-bottom">
                  <motion.span
                    className={`inline-block ${word === 'minutos.' ? 'text-gold-gradient' : ''}`}
                    initial={{ y: '110%' }}
                    animate={{ y: 0 }}
                    transition={{ duration: 0.8, delay: 0.15 + i * 0.08, ease: [0.16, 1, 0.3, 1] }}
                  >
                    {word}
                  </motion.span>
                </span>
              ))}
            </h1>

            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.8, delay: 0.6 }}
              className="mt-6 max-w-xl text-lg leading-relaxed text-text-secondary"
            >
              DOCPOL redacta citaciones, actas, informes y oficios con el formato exacto del manual y
              un asistente experto — sin que los datos personales reales salgan jamás del sistema.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.75 }}
              className="mt-8 flex flex-wrap items-center gap-3"
            >
              <Magnetic>
                <Link href="/registro">
                  <Button size="lg" className="shine glow-accent">
                    Probar gratis <ArrowRight className="size-4" />
                  </Button>
                </Link>
              </Magnetic>
              <Link href="/precios">
                <Button variant="outline" size="lg">
                  Ver planes
                </Button>
              </Link>
            </motion.div>

            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.8, delay: 0.9 }}
              className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-2 text-xs text-text-tertiary"
            >
              <span className="flex items-center gap-1.5">
                <ShieldCheck className="size-3.5 text-accent" /> Ley 29733 · cifrado por campo
              </span>
              <span className="flex items-center gap-1.5">
                <Sparkles className="size-3.5 text-accent" /> 10 documentos gratis al mes
              </span>
            </motion.div>
          </div>

          <motion.div style={{ y: artY, opacity: artOpacity }} className="lg:pl-6">
            <HeroShowcase />
          </motion.div>
        </div>

        {/* Cue de scroll */}
        <motion.div
          className="mx-auto mb-6 flex w-fit flex-col items-center gap-1 text-text-tertiary"
          animate={{ y: [0, 8, 0] }}
          transition={{ duration: 1.8, repeat: Infinity }}
        >
          <span className="text-[10px] uppercase tracking-widest">Descubre más</span>
          <ChevronDown className="size-4" />
        </motion.div>
      </section>

      {/* ── Marquee de confianza ───────────────────────────────────────────── */}
      <div className="border-y border-border/60 bg-bg/40 py-4">
        <Marquee
          className="font-mono text-[11px] uppercase tracking-wider text-text-tertiary"
          items={['Citación', 'Acta de Detención', 'Informe Policial', 'Manifestación NCPP', 'Oficio', 'Parte', 'Memorándum', 'Solicitud']}
        />
      </div>

      {/* ── Métricas ───────────────────────────────────────────────────────── */}
      <section className="mx-auto max-w-6xl px-6 py-20">
        <div className="grid grid-cols-2 gap-6 md:grid-cols-4">
          {[
            { to: 69, suffix: '', label: 'formatos del manual' },
            { to: 5, prefix: '<', suffix: ' min', label: 'por documento' },
            { to: 100, suffix: '%', label: 'conforme al manual' },
            { to: 0, suffix: '', label: 'PII filtrada a la IA' },
          ].map((s, i) => (
            <Reveal key={i} delay={i * 0.08} className="text-center">
              <p className="font-display text-4xl text-gold-gradient md:text-5xl">
                <Counter to={s.to} prefix={s.prefix} suffix={s.suffix} />
              </p>
              <p className="mt-2 text-sm text-text-tertiary">{s.label}</p>
            </Reveal>
          ))}
        </div>
      </section>

      {/* ── Producto (bento) ───────────────────────────────────────────────── */}
      <section id="producto" className="mx-auto max-w-6xl px-6 py-20">
        <Reveal className="max-w-2xl">
          <p className="font-mono text-xs uppercase tracking-widest text-accent">El producto</p>
          <h2 className="mt-3 font-display text-3xl tracking-tight text-text-primary md:text-4xl">
            Todo lo que exige el manual, sin la fricción de siempre.
          </h2>
        </Reveal>

        <div className="mt-12 grid gap-5 md:grid-cols-3">
          {features.map((f, i) => (
            <Reveal
              key={f.title}
              delay={(i % 3) * 0.08}
              className={f.big ? 'md:col-span-2' : ''}
            >
              <Spotlight className="card-premium card-glow group h-full p-6">
                <div className="grid size-11 place-items-center rounded-xl border border-border bg-surface-2/60 text-accent transition-colors group-hover:border-accent/40">
                  <f.icon className="size-5" />
                </div>
                <h3 className="mt-4 font-display text-lg text-text-primary">{f.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-text-secondary">{f.body}</p>
              </Spotlight>
            </Reveal>
          ))}
        </div>
      </section>

      {/* ── Conoce a ESCRIBA (mascota interactiva) ─────────────────────────── */}
      <section className="relative mx-auto max-w-6xl overflow-visible px-6 py-24">
        <div className="grid items-center gap-14 lg:grid-cols-[0.9fr_1.1fr]">
          <Reveal className="relative mx-auto">
            {/* Halo + anillos detrás de la mascota */}
            <div className="absolute -inset-12 -z-10 rounded-full bg-accent/10 blur-3xl animate-glow" />
            <motion.div
              aria-hidden
              className="absolute left-1/2 top-1/2 -z-10 size-[340px] -translate-x-1/2 -translate-y-1/2 rounded-full border border-accent/15"
              animate={{ rotate: 360 }}
              transition={{ duration: 40, repeat: Infinity, ease: 'linear' }}
            >
              <span className="absolute -top-1 left-1/2 size-2 rounded-full bg-accent/70" />
            </motion.div>

            <motion.div
              animate={{ y: [0, -10, 0] }}
              transition={{ duration: 5, repeat: Infinity, ease: 'easeInOut' }}
            >
              <MascotImage pose="hero" size={360} />
            </motion.div>

            {/* Chips orbitando */}
            <motion.div
              className="absolute -left-16 top-8 hidden sm:block"
              animate={{ y: [0, -8, 0] }}
              transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut' }}
            >
              <span className="glass-strong flex items-center gap-1.5 rounded-xl px-3 py-2 text-xs text-text-primary shadow-2xl">
                <Wand2 className="size-3.5 text-accent" /> Redacto los hechos
              </span>
            </motion.div>
            <motion.div
              className="absolute -right-20 top-24 hidden sm:block"
              animate={{ y: [0, 9, 0] }}
              transition={{ duration: 5, repeat: Infinity, ease: 'easeInOut', delay: 0.6 }}
            >
              <span className="glass-strong flex items-center gap-1.5 rounded-xl px-3 py-2 text-xs text-text-primary shadow-2xl">
                <BookOpen className="size-3.5 text-accent" /> Cito el manual
              </span>
            </motion.div>
            <motion.div
              className="absolute -bottom-2 -left-8 hidden sm:block"
              animate={{ y: [0, -7, 0] }}
              transition={{ duration: 4.5, repeat: Infinity, ease: 'easeInOut', delay: 1.1 }}
            >
              <span className="glass-strong flex items-center gap-1.5 rounded-xl px-3 py-2 text-xs text-text-primary shadow-2xl">
                <ShieldCheck className="size-3.5 text-accent" /> Protejo tus datos
              </span>
            </motion.div>
          </Reveal>

          <div>
            <Reveal>
              <p className="font-mono text-xs uppercase tracking-widest text-accent">
                Tu compañero de despacho
              </p>
              <h2 className="mt-3 font-display text-3xl tracking-tight text-text-primary md:text-5xl">
                Conoce a <span className="text-gold-gradient">ESCRIBA</span>.
              </h2>
              <p className="mt-4 max-w-lg text-lg text-text-secondary">
                No es un chat genérico: es un escribano policial entrenado en el manual, que trabaja
                a tu lado en cada documento. Le hablas en tu lenguaje, te devuelve redacción oficial.
              </p>
            </Reveal>
            <div className="mt-8 space-y-4">
              {[
                { t: 'Le cuentas los hechos como salieron', d: '"chocó y se fugó por la av. Grau" → prosa formal en tercera persona, lista para el acta.' },
                { t: 'Sabe qué formato corresponde', d: 'Sugiere el documento correcto y llena lo que ya sabe de tu caso y tu unidad.' },
                { t: 'Nunca ve un nombre real', d: 'Trabaja con marcadores seudónimos; tus datos quedan cifrados en tu despacho.' },
              ].map((b, i) => (
                <Reveal key={b.t} delay={i * 0.08}>
                  <div className="flex gap-4 rounded-xl border border-border bg-surface-1/50 p-4 transition-colors hover:border-accent/25">
                    <span className="grid size-8 shrink-0 place-items-center rounded-lg bg-accent/10 font-mono text-xs text-accent">
                      {i + 1}
                    </span>
                    <div>
                      <p className="font-medium text-text-primary">{b.t}</p>
                      <p className="mt-1 text-sm text-text-secondary">{b.d}</p>
                    </div>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ── Cómo funciona (línea de progreso GSAP) ─────────────────────────── */}
      <section ref={hiwRef} className="mx-auto max-w-4xl px-6 py-20">
        <Reveal className="mb-12 text-center">
          <p className="font-mono text-xs uppercase tracking-widest text-accent">Cómo funciona</p>
          <h2 className="mt-3 font-display text-3xl tracking-tight text-text-primary md:text-4xl">
            De la libreta al documento oficial en tres pasos.
          </h2>
        </Reveal>

        <div className="relative pl-12">
          {/* Riel + progreso */}
          <div className="absolute left-[19px] top-2 h-[calc(100%-1rem)] w-px bg-border" />
          <div className="hiw-progress absolute left-[19px] top-2 h-[calc(100%-1rem)] w-px origin-top scale-y-0 bg-accent" />

          <div className="space-y-10">
            {steps.map((s) => (
              <Reveal key={s.n} className="relative">
                <span className="absolute -left-12 grid size-10 place-items-center rounded-full border border-accent/30 bg-surface-1 font-mono text-xs text-accent">
                  {s.n}
                </span>
                <h3 className="font-display text-xl text-text-primary">{s.title}</h3>
                <p className="mt-2 text-text-secondary">{s.body}</p>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* ── Seguridad (demo animada) ───────────────────────────────────────── */}
      <SecuritySection />

      {/* ── Chat del Manual (showcase) ─────────────────────────────────────── */}
      <section className="mx-auto max-w-6xl px-6 py-20">
        <div className="grid items-center gap-10 lg:grid-cols-2">
          <Reveal>
            <p className="pill inline-flex items-center gap-2 rounded-full px-3 py-1.5 text-xs text-text-secondary">
              <BookOpen className="size-3.5 text-accent" /> Novedad
            </p>
            <h2 className="mt-5 font-display text-3xl tracking-tight text-text-primary md:text-4xl">
              El manual completo, a una pregunta de distancia.
            </h2>
            <p className="mt-4 max-w-lg text-text-secondary">
              ¿Dudas sobre márgenes, estructura de un informe o qué artículo aplica? Pregúntale al
              Chat del Manual y recibe la respuesta con la cita exacta de página.
            </p>
            <Link
              href="/registro"
              className="mt-6 inline-flex items-center gap-2 text-sm font-medium text-accent transition-colors hover:text-accent-hover"
            >
              Probar el Chat del Manual <ArrowRight className="size-4" />
            </Link>
          </Reveal>

          <Reveal delay={0.1} className="relative">
            <div className="pointer-events-none absolute -left-14 -top-20 z-10 hidden lg:block">
              <motion.div
                animate={{ y: [0, -8, 0], rotate: [-2, 2, -2] }}
                transition={{ duration: 6, repeat: Infinity, ease: 'easeInOut' }}
              >
                <MascotImage
                  pose="thinking"
                  size={170}
                  glow={false}
                  alt="ESCRIBA consultando el manual"
                />
              </motion.div>
            </div>
            <div className="card-premium border-glow-anim p-5">
              <div className="ml-auto w-fit max-w-[80%] rounded-2xl rounded-br-sm bg-surface-2 px-4 py-2.5 text-sm text-text-primary">
                ¿Qué márgenes debe tener un oficio?
              </div>
              <div className="mt-4 rounded-2xl rounded-bl-sm border border-accent/20 bg-accent/5 p-4 text-sm text-text-secondary">
                <div className="mb-2 flex items-center gap-1.5 text-[11px] font-medium text-accent">
                  <Sparkles className="size-3.5" /> Respuesta del manual
                </div>
                Según el manual, un <strong className="text-text-primary">Oficio</strong> lleva
                márgenes superior 3.5, inferior 2.0, izquierdo 3.5 y derecho 2.0 cm; texto justificado
                con interlineado simple <span className="font-mono text-xs text-accent">(pág. 18)</span>.
                <div className="mt-3 flex flex-wrap gap-2">
                  {['pág. 18', 'pág. 138', 'pág. 22'].map((p) => (
                    <span key={p} className="rounded bg-surface-2 px-2 py-0.5 font-mono text-[11px] text-accent">
                      {p}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* ── Precios ────────────────────────────────────────────────────────── */}
      <section id="precios" className="mx-auto max-w-6xl px-6 py-20">
        <Reveal className="mb-12 text-center">
          <p className="font-mono text-xs uppercase tracking-widest text-accent">Planes</p>
          <h2 className="mt-3 font-display text-3xl tracking-tight text-text-primary md:text-4xl">
            Empieza gratis. Sube cuando lo necesites.
          </h2>
        </Reveal>

        <div className="grid gap-5 md:grid-cols-3">
          {plans.map((p, i) => (
            <Reveal key={p.name} delay={i * 0.08}>
              <div
                className={`relative h-full rounded-2xl border p-6 ${
                  p.highlight
                    ? 'border-glow-anim border-accent/40 bg-surface-1 glow-accent'
                    : 'border-border bg-surface-1/50'
                }`}
              >
                {p.highlight && (
                  <span className="absolute -top-3 left-6 rounded-full bg-accent px-3 py-0.5 text-[11px] font-semibold text-[#1a1e1b]">
                    Recomendado
                  </span>
                )}
                <p className="font-display text-lg text-text-primary">{p.name}</p>
                <p className="mt-3">
                  <span className="font-mono text-3xl text-text-primary">S/ {p.price}</span>
                  <span className="text-sm text-text-tertiary">/mes</span>
                </p>
                <p className="mt-1 text-xs text-text-tertiary">{p.credits}</p>
                <ul className="mt-5 space-y-2 text-sm text-text-secondary">
                  {p.features.map((ft) => (
                    <li key={ft} className="flex items-center gap-2">
                      <Check className="size-4 shrink-0 text-accent" /> {ft}
                    </li>
                  ))}
                </ul>
                <Link href="/registro" className="mt-6 block">
                  <Button variant={p.highlight ? 'primary' : 'outline'} className="w-full">
                    {p.cta}
                  </Button>
                </Link>
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      {/* ── FAQ ────────────────────────────────────────────────────────────── */}
      <section className="mx-auto max-w-3xl px-6 py-20">
        <Reveal className="mb-10 text-center">
          <h2 className="font-display text-3xl tracking-tight text-text-primary md:text-4xl">
            Preguntas frecuentes
          </h2>
        </Reveal>
        <div className="space-y-3">
          {faqs.map((f, i) => (
            <Reveal key={i} delay={i * 0.05}>
              <Faq q={f.q} a={f.a} />
            </Reveal>
          ))}
        </div>
      </section>

      {/* ── Cierre ─────────────────────────────────────────────────────────── */}
      <section className="mx-auto max-w-6xl px-6 pb-28">
        <Reveal>
          <div className="card-premium relative overflow-hidden p-10 text-center md:p-16">
            <div className="absolute inset-x-0 -top-24 mx-auto h-48 w-2/3 rounded-full bg-accent/10 blur-3xl" />
            <div className="relative z-10">
              <div className="mb-2 flex justify-center">
                <motion.div
                  animate={{ y: [0, -9, 0] }}
                  transition={{ duration: 3.5, repeat: Infinity, ease: 'easeInOut' }}
                >
                  <MascotImage
                    pose="celebrating"
                    size={200}
                    alt="ESCRIBA celebrando tu primer documento"
                  />
                </motion.div>
              </div>
              <h2 className="mx-auto max-w-2xl font-display text-3xl tracking-tight text-text-primary md:text-5xl">
                Tu primer documento oficial en menos de 5 minutos.
              </h2>
              <p className="mx-auto mt-4 max-w-xl text-text-secondary">
                Regístrate gratis, completa tu perfil y genera tu primera citación hoy mismo.
              </p>
              <div className="mt-8 flex justify-center">
                <Magnetic>
                  <Link href="/registro">
                    <Button size="lg" className="shine glow-accent">
                      Empezar gratis <ArrowRight className="size-4" />
                    </Button>
                  </Link>
                </Magnetic>
              </div>
            </div>
          </div>
        </Reveal>
      </section>
    </>
  );
}

/* ── Sección de seguridad con crossfade automático ───────────────────────── */
function SecuritySection() {
  const [showReal, setShowReal] = useState(false);
  return (
    <section id="seguridad" className="mx-auto max-w-6xl px-6 py-20">
      <div className="card-premium grain relative overflow-hidden p-8 md:p-12">
        <div className="relative z-10 grid items-center gap-10 lg:grid-cols-[1fr_0.85fr]">
          <Reveal>
            <p className="pill inline-flex items-center gap-2 rounded-full px-3 py-1.5 text-xs text-text-secondary">
              <Lock className="size-3.5 text-accent" /> Privacidad por diseño
            </p>
            <h2 className="mt-5 font-display text-3xl tracking-tight text-text-primary md:text-4xl">
              La IA ayuda. Los datos personales <span className="text-gold-gradient">nunca</span> la
              tocan.
            </h2>
            <p className="mt-4 max-w-lg text-text-secondary">
              Antes de cada consulta, DOCPOL reemplaza nombres, DNI y teléfonos por marcadores
              seudónimos. La IA trabaja con marcadores; al volver, se re-identifica solo para ti.
            </p>
            <ul className="mt-6 space-y-2 text-sm text-text-secondary">
              {['Seudonimización determinista por caso', 'Cifrado AES-256-GCM por campo', 'Auditoría y logs sin PII'].map((t) => (
                <li key={t} className="flex items-center gap-2">
                  <ShieldCheck className="size-4 shrink-0 text-accent" /> {t}
                </li>
              ))}
            </ul>
          </Reveal>

          <Reveal delay={0.1} className="relative">
            <div className="pointer-events-none absolute -right-10 -top-28 z-10 hidden lg:block">
              <MascotImage pose="shield" size={190} glow={false} />
            </div>
            <div
              className="rounded-xl border border-border bg-bg/60 p-5 font-mono text-xs leading-relaxed"
              onMouseEnter={() => setShowReal(true)}
              onMouseLeave={() => setShowReal(false)}
            >
              <div className="flex items-center justify-between text-text-tertiary">
                <span># {showReal ? 'lo que ves tú' : 'lo que ve la IA'}</span>
                <button
                  onClick={() => setShowReal((v) => !v)}
                  className="rounded border border-border px-2 py-0.5 text-[10px] text-text-secondary transition-colors hover:text-accent"
                >
                  {showReal ? 'ocultar PII' : 'revelar PII'}
                </button>
              </div>
              <div className="relative mt-3 min-h-[64px]">
                <AnimatePresence mode="wait">
                  {showReal ? (
                    <motion.p
                      key="real"
                      initial={{ opacity: 0, filter: 'blur(6px)' }}
                      animate={{ opacity: 1, filter: 'blur(0px)' }}
                      exit={{ opacity: 0, filter: 'blur(6px)' }}
                      transition={{ duration: 0.35 }}
                      className="text-text-secondary"
                    >
                      &quot;José Rodríguez Pérez con DNI 41392818 denunció una extorsión; su celular es
                      987654321.&quot;
                    </motion.p>
                  ) : (
                    <motion.p
                      key="tok"
                      initial={{ opacity: 0, filter: 'blur(6px)' }}
                      animate={{ opacity: 1, filter: 'blur(0px)' }}
                      exit={{ opacity: 0, filter: 'blur(6px)' }}
                      transition={{ duration: 0.35 }}
                      className="text-text-secondary"
                    >
                      &quot;<span className="text-accent">[DENUNCIANTE_1]</span> con DNI{' '}
                      <span className="text-accent">[DNI_1]</span> denunció una extorsión; su celular
                      es <span className="text-accent">[TEL_1]</span>.&quot;
                    </motion.p>
                  )}
                </AnimatePresence>
              </div>
              <p className="mt-3 text-[10px] text-text-tertiary">
                Pasa el cursor para revelar los datos reales.
              </p>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}

/* ── Acordeón FAQ ────────────────────────────────────────────────────────── */
function Faq({ q, a }: { q: string; a: string }) {
  const [open, setOpen] = useState(false);
  return (
    <div className="rounded-xl border border-border bg-surface-1/50 px-5">
      <button
        onClick={() => setOpen((v) => !v)}
        className="flex w-full items-center justify-between gap-4 py-4 text-left text-text-primary"
      >
        <span className="font-medium">{q}</span>
        <ChevronDown
          className={`size-4 shrink-0 text-text-tertiary transition-transform duration-300 ${open ? 'rotate-180 text-accent' : ''}`}
        />
      </button>
      <AnimatePresence initial={false}>
        {open && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
            className="overflow-hidden"
          >
            <p className="pb-4 text-sm leading-relaxed text-text-secondary">{a}</p>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
