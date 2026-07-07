'use client';

import { motion, useMotionValue, useSpring, useTransform } from 'motion/react';
import { useEffect, useRef } from 'react';

export type EscribaMood = 'idle' | 'writing' | 'happy';

/**
 * ESCRIBA — la mascota de DOCPOL. Búho escribano estilo funko (cabeza grande, ojos
 * enormes) con gorra PNP verde, placa dorada y pluma de escribano. 100% SVG bespoke:
 * nítido a cualquier tamaño, animado con motion.
 *
 * Interactividad:
 * - `idle`   → parpadea y los ojos SIGUEN EL CURSOR (vida real).
 * - `writing`→ mira "al papel" (abajo-derecha) y la pluma escribe sin parar.
 * - `happy`  → ojos felices (∪), mejillas y un pequeño rebote.
 */
export function EscribaMascot({
  size = 180,
  mood = 'idle',
  follow = true,
  className,
}: {
  size?: number;
  mood?: EscribaMood;
  follow?: boolean;
  className?: string;
}) {
  const ref = useRef<HTMLDivElement>(null);

  // Ojos que siguen el cursor (spring para suavidad orgánica).
  const rawX = useMotionValue(0);
  const rawY = useMotionValue(0);
  const px = useSpring(useTransform(rawX, [-1, 1], [-4.5, 4.5]), { stiffness: 120, damping: 14 });
  const py = useSpring(useTransform(rawY, [-1, 1], [-3.5, 4.5]), { stiffness: 120, damping: 14 });

  useEffect(() => {
    if (mood === 'writing') {
      // Mirada fija al "papel" mientras escribe.
      rawX.set(0.55);
      rawY.set(0.9);
      return;
    }
    if (!follow) return;
    const onMove = (e: PointerEvent) => {
      const r = ref.current?.getBoundingClientRect();
      if (!r) return;
      const cx = r.left + r.width / 2;
      const cy = r.top + r.height / 2;
      rawX.set(Math.max(-1, Math.min(1, (e.clientX - cx) / 260)));
      rawY.set(Math.max(-1, Math.min(1, (e.clientY - cy) / 260)));
    };
    window.addEventListener('pointermove', onMove);
    return () => window.removeEventListener('pointermove', onMove);
  }, [follow, mood, rawX, rawY]);

  const blink = {
    y: [-46, -46, 0, -46, -46],
    transition: {
      duration: 4.6,
      times: [0, 0.9, 0.94, 0.98, 1],
      repeat: Infinity,
      ease: 'easeInOut' as const,
    },
  };

  return (
    <div ref={ref} className={className} style={{ width: size, height: size * 1.15 }}>
      <motion.svg
        viewBox="0 0 200 230"
        width="100%"
        height="100%"
        animate={mood === 'happy' ? { y: [0, -8, 0], scale: [1, 1.03, 1] } : { y: [0, -5, 0] }}
        transition={
          mood === 'happy'
            ? { duration: 0.9, repeat: Infinity, ease: 'easeInOut' }
            : { duration: 4.2, repeat: Infinity, ease: 'easeInOut' }
        }
      >
        <defs>
          <linearGradient id="em-body" x1="0" y1="90" x2="0" y2="205" gradientUnits="userSpaceOnUse">
            <stop stopColor="#1E5C46" />
            <stop offset="1" stopColor="#123A2C" />
          </linearGradient>
          <linearGradient id="em-head" x1="60" y1="30" x2="130" y2="145" gradientUnits="userSpaceOnUse">
            <stop stopColor="#2A6B52" />
            <stop offset="1" stopColor="#174735" />
          </linearGradient>
          <linearGradient id="em-gold" x1="0" y1="0" x2="30" y2="30" gradientUnits="userSpaceOnUse">
            <stop stopColor="#F0D68A" />
            <stop offset="1" stopColor="#C79A38" />
          </linearGradient>
          <linearGradient id="em-cap" x1="100" y1="6" x2="100" y2="58" gradientUnits="userSpaceOnUse">
            <stop stopColor="#20604A" />
            <stop offset="1" stopColor="#143D2E" />
          </linearGradient>
          <clipPath id="em-eyeL">
            <circle cx="76" cy="90" r="19" />
          </clipPath>
          <clipPath id="em-eyeR">
            <circle cx="124" cy="90" r="19" />
          </clipPath>
        </defs>

        {/* Sombra */}
        <motion.ellipse
          cx="100"
          cy="216"
          rx="46"
          ry="8"
          fill="#000"
          opacity="0.28"
          animate={{ scaleX: [1, 0.92, 1] }}
          transition={{ duration: 4.2, repeat: Infinity, ease: 'easeInOut' }}
        />

        {/* Ala izquierda */}
        <path
          d="M50 128 Q30 150 38 184 Q44 196 58 188 Q50 158 58 134 Z"
          fill="#164632"
          stroke="#0E2C21"
          strokeWidth="1.5"
        />

        {/* Cuerpo */}
        <ellipse cx="100" cy="154" rx="54" ry="52" fill="url(#em-body)" stroke="#0E2C21" strokeWidth="2" />
        {/* Pecho crema con plumitas */}
        <ellipse cx="100" cy="163" rx="36" ry="35" fill="#F6F4EE" />
        <path d="M84 150 q8 8 16 0 M100 150 q8 8 16 0 M92 166 q8 8 16 0" stroke="#E2DCCB" strokeWidth="2" fill="none" strokeLinecap="round" />

        {/* Patitas */}
        <ellipse cx="84" cy="206" rx="9" ry="5.5" fill="url(#em-gold)" />
        <ellipse cx="116" cy="206" rx="9" ry="5.5" fill="url(#em-gold)" />

        {/* Cabeza */}
        <circle cx="100" cy="86" r="60" fill="url(#em-head)" stroke="#0E2C21" strokeWidth="2" />
        {/* Disco facial crema */}
        <path
          d="M46 84 Q52 128 100 132 Q148 128 154 84 Q136 100 100 100 Q64 100 46 84 Z"
          fill="#F6F4EE"
          opacity="0.96"
        />
        <circle cx="76" cy="90" r="26" fill="#F6F4EE" />
        <circle cx="124" cy="90" r="26" fill="#F6F4EE" />

        {/* Ojos */}
        {mood === 'happy' ? (
          <g>
            <path d="M62 90 Q76 76 90 90" stroke="#16130F" strokeWidth="5" fill="none" strokeLinecap="round" />
            <path d="M110 90 Q124 76 138 90" stroke="#16130F" strokeWidth="5" fill="none" strokeLinecap="round" />
            <ellipse cx="64" cy="104" rx="7" ry="4" fill="#D8B24A" opacity="0.45" />
            <ellipse cx="136" cy="104" rx="7" ry="4" fill="#D8B24A" opacity="0.45" />
          </g>
        ) : (
          <g>
            <circle cx="76" cy="90" r="19" fill="#fff" stroke="#E2DCCB" strokeWidth="1.5" />
            <circle cx="124" cy="90" r="19" fill="#fff" stroke="#E2DCCB" strokeWidth="1.5" />
            {/* Iris dorado + pupila — siguen el cursor */}
            <motion.g style={{ x: px, y: py }}>
              <circle cx="76" cy="90" r="10.5" fill="url(#em-gold)" />
              <circle cx="76" cy="90" r="6" fill="#16130F" />
              <circle cx="72.5" cy="86.5" r="2.6" fill="#fff" />
              <circle cx="79" cy="93" r="1.3" fill="#fff" opacity="0.8" />
              <circle cx="124" cy="90" r="10.5" fill="url(#em-gold)" />
              <circle cx="124" cy="90" r="6" fill="#16130F" />
              <circle cx="120.5" cy="86.5" r="2.6" fill="#fff" />
              <circle cx="127" cy="93" r="1.3" fill="#fff" opacity="0.8" />
            </motion.g>
            {/* Párpados (parpadeo) */}
            <g clipPath="url(#em-eyeL)">
              <motion.rect x="55" y="69" width="42" height="44" fill="#F6F4EE" animate={blink} />
            </g>
            <g clipPath="url(#em-eyeR)">
              <motion.rect x="103" y="69" width="42" height="44" fill="#F6F4EE" animate={blink} />
            </g>
          </g>
        )}

        {/* Pico dorado */}
        <path
          d="M100 100 L109 108 Q100 118 91 108 Z"
          fill="url(#em-gold)"
          stroke="#A87F2C"
          strokeWidth="1.2"
        />

        {/* Gorra PNP */}
        <path d="M40 54 Q46 12 100 10 Q154 12 160 54 Q130 42 100 42 Q70 42 40 54 Z" fill="url(#em-cap)" stroke="#0E2C21" strokeWidth="2" />
        <path d="M40 54 Q70 42 100 42 Q130 42 160 54 Q160 62 156 63 Q128 50 100 50 Q72 50 44 63 Q40 62 40 54 Z" fill="#0F3226" />
        {/* Visera */}
        <path d="M56 58 Q100 86 144 58 L147 65 Q100 96 53 65 Z" fill="#0B1F17" stroke="#08160F" strokeWidth="1" />
        {/* Placa dorada */}
        <g>
          <path d="M100 20 L104.5 29.5 L115 30.8 L107.5 38 L109.5 48 L100 43 L90.5 48 L92.5 38 L85 30.8 L95.5 29.5 Z" fill="url(#em-gold)" stroke="#A87F2C" strokeWidth="1" />
        </g>

        {/* Ala derecha con pluma de escribano */}
        <motion.g
          style={{ transformBox: 'fill-box', originX: 0.15, originY: 0.1 }}
          animate={
            mood === 'writing'
              ? { rotate: [-3, 6, -3] }
              : mood === 'happy'
                ? { rotate: [0, -14, 0] }
                : { rotate: [0, 2, 0] }
          }
          transition={
            mood === 'writing'
              ? { duration: 0.5, repeat: Infinity, ease: 'easeInOut' }
              : mood === 'happy'
                ? { duration: 0.7, repeat: Infinity, ease: 'easeInOut' }
                : { duration: 3.5, repeat: Infinity, ease: 'easeInOut' }
          }
        >
          <path
            d="M150 128 Q170 148 162 182 Q156 194 143 186 Q150 156 142 134 Z"
            fill="#164632"
            stroke="#0E2C21"
            strokeWidth="1.5"
          />
          {/* Pluma dorada */}
          <path
            d="M158 150 Q176 118 190 88 Q193 82 188 84 Q166 100 152 138 Z"
            fill="url(#em-gold)"
            stroke="#A87F2C"
            strokeWidth="1"
          />
          <path d="M158 148 Q172 120 186 90" stroke="#A87F2C" strokeWidth="1" fill="none" opacity="0.6" />
        </motion.g>

        {/* Puntitos de "escribiendo…" */}
        {mood === 'writing' && (
          <g>
            {[0, 1, 2].map((i) => (
              <motion.circle
                key={i}
                cx={168 + i * 11}
                cy={196}
                r="3.2"
                fill="#D8B24A"
                animate={{ opacity: [0.2, 1, 0.2], y: [0, -4, 0] }}
                transition={{ duration: 0.9, repeat: Infinity, delay: i * 0.18 }}
              />
            ))}
          </g>
        )}
      </motion.svg>
    </div>
  );
}
