'use client';

import { AnimatePresence, motion } from 'motion/react';
import { useEffect, useState } from 'react';
import { MascotImage } from '@/components/brand/MascotImage';

// Se reproduce una vez por carga de documento (sobrevive a la navegación cliente,
// se reinicia en cada refresco completo). Así impacta al entrar sin molestar al navegar.
let hasPlayed = false;

const EASE = [0.16, 1, 0.3, 1] as const;
const WORDS = ['Tu', 'asistente', 'ya', 'está', 'aquí.'];

export function IntroLoader() {
  const [show, setShow] = useState(false);

  useEffect(() => {
    if (hasPlayed) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      hasPlayed = true;
      return;
    }
    hasPlayed = true;
    setShow(true);
    document.body.style.overflow = 'hidden';
    const t = setTimeout(() => close(), 3000);
    return () => clearTimeout(t);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const close = () => {
    document.body.style.overflow = '';
    setShow(false);
  };

  return (
    <AnimatePresence>
      {show && (
        <motion.div
          className="fixed inset-0 z-[100] grid place-items-center overflow-hidden bg-[#080d0a]"
          exit={{ y: '-100%' }}
          transition={{ duration: 0.9, ease: EASE }}
        >
          {/* Spotlight + grano */}
          <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(60%_50%_at_50%_38%,rgba(216,178,74,0.16),transparent_70%)]" />
          <div className="grain absolute inset-0 opacity-60" />

          {/* Línea que barre */}
          <motion.div
            className="absolute left-0 top-1/2 h-px w-full bg-gradient-to-r from-transparent via-accent/60 to-transparent"
            initial={{ scaleX: 0, opacity: 0 }}
            animate={{ scaleX: 1, opacity: [0, 1, 0] }}
            transition={{ duration: 1.2, ease: EASE, delay: 0.1 }}
          />

          <div className="relative flex flex-col items-center px-6 text-center">
            {/* Anillos + mascota ESCRIBA */}
            <div className="relative mb-6 grid place-items-center">
              {[0, 1, 2].map((i) => (
                <motion.span
                  key={i}
                  className="absolute rounded-full border border-accent/25"
                  style={{ width: 150 + i * 52, height: 150 + i * 52 }}
                  initial={{ opacity: 0, scale: 0.7 }}
                  animate={{ opacity: [0, 0.6, 0.15], scale: 1 }}
                  transition={{ duration: 1.4, delay: 0.2 + i * 0.12, ease: EASE }}
                />
              ))}
              <motion.div
                initial={{ scale: 0.3, opacity: 0, y: 30 }}
                animate={{ scale: 1, opacity: 1, y: 0 }}
                transition={{ duration: 0.9, ease: EASE, delay: 0.15 }}
                className="relative"
              >
                <MascotImage pose="head" size={190} priority glow={false} />
              </motion.div>
            </div>

            {/* Wordmark */}
            <motion.p
              initial={{ opacity: 0, letterSpacing: '0.6em' }}
              animate={{ opacity: 1, letterSpacing: '0.35em' }}
              transition={{ duration: 0.9, delay: 0.5, ease: EASE }}
              className="mb-4 pl-[0.35em] font-mono text-xs uppercase text-text-tertiary"
            >
              DOCPOL
            </motion.p>

            {/* Tagline con reveal por palabra */}
            <h2 className="font-display text-3xl leading-tight tracking-tight text-white md:text-5xl">
              {WORDS.map((w, i) => (
                <span key={i} className="mr-[0.25em] inline-block overflow-hidden align-bottom">
                  <motion.span
                    className={`inline-block ${w === 'aquí.' ? 'text-gold-gradient' : ''}`}
                    initial={{ y: '110%' }}
                    animate={{ y: 0 }}
                    transition={{ duration: 0.7, delay: 0.7 + i * 0.09, ease: EASE }}
                  >
                    {w}
                  </motion.span>
                </span>
              ))}
            </h2>

            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.8, delay: 1.3 }}
              className="mt-4 text-sm text-text-secondary"
            >
              Preparando tu despacho digital…
            </motion.p>

            {/* Barra de progreso */}
            <div className="mt-8 h-[3px] w-56 overflow-hidden rounded-full bg-white/10">
              <motion.div
                className="h-full rounded-full bg-gradient-to-r from-[#C79A38] to-[#E9CE7E]"
                initial={{ width: '0%' }}
                animate={{ width: '100%' }}
                transition={{ duration: 2.3, delay: 0.4, ease: [0.4, 0, 0.2, 1] }}
              />
            </div>
          </div>

          {/* Saltar */}
          <button
            onClick={close}
            className="absolute bottom-6 right-6 text-xs text-text-tertiary transition-colors hover:text-text-primary"
          >
            Saltar →
          </button>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
