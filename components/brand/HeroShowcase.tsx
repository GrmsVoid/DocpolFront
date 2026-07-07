'use client';

import { motion, useMotionValue, useSpring, useTransform, type MotionValue } from 'motion/react';
import { useEffect, useState } from 'react';
import { Check, FileText, ShieldCheck, Sparkles } from 'lucide-react';

/** Escribe y borra una frase en bucle (efecto máquina de escribir). */
function useTypewriter(text: string, speed = 45, pause = 2000) {
  const [n, setN] = useState(0);
  const [done, setDone] = useState(false);
  useEffect(() => {
    if (n >= text.length) {
      setDone(true);
      const t = setTimeout(() => {
        setN(0);
        setDone(false);
      }, pause);
      return () => clearTimeout(t);
    }
    const t = setTimeout(() => setN((v) => v + 1), speed);
    return () => clearTimeout(t);
  }, [n, text, speed, pause]);
  return { typed: text.slice(0, n), done };
}

/** Capa con parallax: se desplaza según la posición normalizada del cursor. */
function Layer({
  mx,
  my,
  depth,
  className,
  children,
}: {
  mx: MotionValue<number>;
  my: MotionValue<number>;
  depth: number;
  className?: string;
  children: React.ReactNode;
}) {
  const x = useTransform(mx, [-0.5, 0.5], [-depth, depth]);
  const y = useTransform(my, [-0.5, 0.5], [-depth, depth]);
  return (
    <motion.div style={{ x, y }} className={className}>
      {children}
    </motion.div>
  );
}

/**
 * Hero premium: mockup interactivo del editor DOCPOL dentro de una ventana de vidrio,
 * con escritura en vivo (mostrando la tokenización de PII), preview A4, y tarjetas
 * flotantes que reaccionan al cursor (parallax 3D). Nada de imágenes externas.
 */
export function HeroShowcase() {
  const mvx = useMotionValue(0);
  const mvy = useMotionValue(0);
  const mx = useSpring(mvx, { stiffness: 150, damping: 20 });
  const my = useSpring(mvy, { stiffness: 150, damping: 20 });
  const rotateY = useTransform(mx, [-0.5, 0.5], [10, -10]);
  const rotateX = useTransform(my, [-0.5, 0.5], [-8, 8]);

  const { typed, done } = useTypewriter('se cita a [CITADO_1] para esclarecer los hechos…');

  return (
    <div
      className="relative mx-auto w-full max-w-[480px] [perspective:1400px]"
      onMouseMove={(e) => {
        const r = e.currentTarget.getBoundingClientRect();
        mvx.set((e.clientX - (r.left + r.width / 2)) / r.width);
        mvy.set((e.clientY - (r.top + r.height / 2)) / r.height);
      }}
      onMouseLeave={() => {
        mvx.set(0);
        mvy.set(0);
      }}
    >
      {/* Glows de fondo */}
      <div className="absolute -inset-10 -z-10 rounded-[40px] bg-accent/10 blur-3xl animate-glow" />
      <div className="absolute -left-10 top-20 -z-10 size-40 rounded-full bg-brand/40 blur-3xl" />

      {/* Ventana de la app (vidrio, con inclinación 3D) */}
      <motion.div
        style={{ rotateX, rotateY, transformStyle: 'preserve-3d' }}
        className="animate-float relative overflow-hidden rounded-2xl border border-white/15 bg-surface-1/95 shadow-[0_50px_100px_-30px_rgba(0,0,0,0.9)] ring-1 ring-white/5 backdrop-blur-xl"
      >
        {/* Realce de luz en el borde superior (contraste) */}
        <div className="pointer-events-none absolute inset-x-0 top-0 z-10 h-24 bg-gradient-to-b from-white/[0.08] to-transparent" />
        {/* Barra de ventana */}
        <div className="flex items-center gap-2 border-b border-border/60 bg-bg/40 px-4 py-3">
          <span className="size-2.5 rounded-full bg-danger/70" />
          <span className="size-2.5 rounded-full bg-warning/70" />
          <span className="size-2.5 rounded-full bg-success/70" />
          <span className="ml-3 flex items-center gap-1.5 rounded-md bg-surface-2/70 px-2 py-1 text-[10px] text-text-tertiary">
            <FileText className="size-3 text-accent" /> CITACIÓN · borrador
          </span>
          <span className="ml-auto flex items-center gap-1 rounded-full border border-accent/30 bg-accent/10 px-2 py-0.5 font-mono text-[10px] text-accent">
            <Sparkles className="size-3" /> 9
          </span>
        </div>

        {/* Cuerpo: formulario + preview */}
        <div className="grid grid-cols-[1.1fr_0.9fr] gap-0">
          {/* Formulario */}
          <div className="space-y-3 border-r border-border/60 p-4">
            <p className="text-[9px] font-medium uppercase tracking-widest text-text-tertiary">
              Persona citada
            </p>
            {[
              { l: 'Nombre', v: 'José Rodríguez Pérez' },
              { l: 'DNI', v: '41392818', mono: true },
              { l: 'Distrito', v: 'Pacasmayo' },
            ].map((f) => (
              <div key={f.l} className="rounded-md border border-border bg-surface-2/50 px-2.5 py-1.5">
                <p className="text-[8px] uppercase tracking-wide text-text-tertiary">{f.l}</p>
                <p className={`mt-0.5 text-[11px] text-text-primary ${f.mono ? 'font-mono' : ''}`}>
                  {f.v}
                </p>
              </div>
            ))}
            <div className="rounded-md border border-accent/25 bg-accent/5 px-2.5 py-1.5">
              <p className="text-[8px] uppercase tracking-wide text-accent">Finalidad · ESCRIBA</p>
              <p className="mt-0.5 min-h-[26px] text-[11px] leading-snug text-text-secondary">
                {typed.split(/(\[CITADO_1\])/).map((part, i) =>
                  part === '[CITADO_1]' ? (
                    <span key={i} className="font-mono text-accent">
                      {part}
                    </span>
                  ) : (
                    part
                  ),
                )}
                {!done && <span className="ml-0.5 inline-block h-3 w-px animate-pulse bg-accent align-middle" />}
              </p>
            </div>
          </div>

          {/* Preview A4 */}
          <div className="bg-paper-zone p-3">
            <div className="mx-auto aspect-[1/1.3] w-full rounded-sm bg-white px-3 py-3 shadow-md">
              <div className="mx-auto h-1.5 w-16 rounded-full bg-[#1E5C46]/50" />
              <div className="mx-auto mt-2 h-2 w-24 rounded bg-gradient-to-r from-[#C79A38] to-[#E9CE7E]" />
              <div className="mx-auto mt-1 h-1 w-20 rounded bg-[#C79A38]/50" />
              <div className="mt-3 space-y-1">
                {[100, 92, 96, 70, 88].map((w, i) => (
                  <div key={i} className="h-1 rounded bg-[#c9cdc4]" style={{ width: `${w}%` }} />
                ))}
              </div>
              <div className="mt-3 flex justify-end">
                <div className="size-8 rounded-full border-2 border-[#C79A38]/70" />
              </div>
            </div>
          </div>
        </div>

        {/* Barra ESCRIBA */}
        <div className="flex items-center gap-2 border-t border-border/60 bg-bg/40 px-4 py-2.5">
          <span className="grid size-5 place-items-center rounded bg-accent/15">
            <Sparkles className="size-3 text-accent" />
          </span>
          <span className="text-[10px] text-text-tertiary">Pídeme redactar los hechos…</span>
          <span className="ml-auto rounded bg-accent px-2 py-1 text-[10px] font-semibold text-[#1a1e1b]">
            Redactar · 1
          </span>
        </div>
      </motion.div>

      {/* Tarjetas flotantes con parallax */}
      <Layer mx={mx} my={my} depth={26} className="absolute -left-6 top-24 sm:-left-10">
        <div className="flex items-center gap-2 rounded-xl glass-strong px-3 py-2 text-xs text-text-primary shadow-2xl">
          <ShieldCheck className="size-4 text-accent" /> PII protegida
        </div>
      </Layer>

      <Layer mx={mx} my={my} depth={38} className="absolute -right-5 top-10 sm:-right-8">
        <div className="rounded-xl glass-strong px-3 py-2 shadow-2xl">
          <div className="flex items-center gap-2 text-xs text-text-primary">
            <Sparkles className="size-4 text-accent" /> ESCRIBA
            <span className="flex gap-0.5">
              {[0, 1, 2].map((i) => (
                <motion.span
                  key={i}
                  className="size-1 rounded-full bg-accent"
                  animate={{ opacity: [0.3, 1, 0.3] }}
                  transition={{ duration: 1, repeat: Infinity, delay: i * 0.2 }}
                />
              ))}
            </span>
          </div>
        </div>
      </Layer>

      <Layer mx={mx} my={my} depth={30} className="absolute -bottom-5 left-10">
        <div className="flex items-center gap-2 rounded-xl glass-strong px-3 py-2 text-xs text-text-primary shadow-2xl">
          <span className="grid size-4 place-items-center rounded-full bg-success/20">
            <Check className="size-3 text-success" />
          </span>
          Conforme al manual
        </div>
      </Layer>

      <Layer mx={mx} my={my} depth={20} className="absolute -bottom-3 right-6">
        <div className="rounded-xl glass-strong px-3 py-2 font-mono text-[11px] text-accent shadow-2xl">
          N° 02-2025-DEPINCRI.PMYO
        </div>
      </Layer>
    </div>
  );
}
