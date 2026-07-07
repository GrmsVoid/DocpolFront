import { ShieldCheck, Sparkles } from 'lucide-react';

/**
 * Pieza visual del hero: una hoja oficial "flotando" con guilloché de seguridad,
 * denominación dorada, correlativo, sello y firma — más chips de vidrio alrededor.
 * Todo SVG/CSS (sin imágenes externas): premium y perfectamente on-brand.
 */
export function DocumentArt() {
  return (
    <div className="relative mx-auto w-full max-w-[420px] [perspective:1600px]">
      {/* Halo dorado detrás del papel */}
      <div className="absolute -inset-8 -z-10 rounded-full bg-accent/15 blur-3xl animate-glow" />

      <div className="animate-float [transform:rotateX(6deg)_rotateY(-9deg)] [transform-style:preserve-3d]">
        <svg
          viewBox="0 0 380 480"
          className="w-full drop-shadow-[0_40px_60px_rgba(0,0,0,0.55)]"
          role="img"
          aria-label="Documento oficial DOCPOL"
        >
          <defs>
            <linearGradient id="paper" x1="0" y1="0" x2="0" y2="480" gradientUnits="userSpaceOnUse">
              <stop stopColor="#ffffff" />
              <stop offset="1" stopColor="#f2efe6" />
            </linearGradient>
            <linearGradient id="gold2" x1="0" y1="0" x2="120" y2="10" gradientUnits="userSpaceOnUse">
              <stop stopColor="#C79A38" />
              <stop offset="1" stopColor="#E9CE7E" />
            </linearGradient>
            <pattern id="guilloche" width="14" height="14" patternUnits="userSpaceOnUse">
              <path d="M0 14 L14 0" stroke="#1E5C46" strokeWidth="0.5" opacity="0.05" />
              <path d="M-4 4 L4 -4" stroke="#1E5C46" strokeWidth="0.5" opacity="0.05" />
            </pattern>
          </defs>

          {/* Hoja */}
          <rect x="14" y="10" width="352" height="460" rx="10" fill="url(#paper)" />
          <rect x="14" y="10" width="352" height="460" rx="10" fill="url(#guilloche)" />

          {/* Membrete */}
          <circle cx="46" cy="46" r="12" fill="none" stroke="#1E5C46" strokeWidth="1.4" />
          <path d="M46 38 L46 54 M40 46 L52 46" stroke="#1E5C46" strokeWidth="1.2" />
          <rect x="66" y="40" width="120" height="4.5" rx="2" fill="#1E5C46" opacity="0.55" />
          <rect x="66" y="50" width="86" height="3.5" rx="1.75" fill="#9aa79c" />

          {/* Denominación dorada subrayada */}
          <rect x="96" y="92" width="188" height="12" rx="3" fill="url(#gold2)" />
          <rect x="96" y="110" width="188" height="2.5" rx="1" fill="url(#gold2)" opacity="0.7" />

          {/* Correlativo (mono) */}
          <rect x="120" y="126" width="140" height="6" rx="2" fill="#5c6a5f" opacity="0.5" />

          {/* Cuerpo — líneas de texto */}
          {[160, 178, 196, 214, 232, 250, 268].map((y, i) => (
            <rect
              key={y}
              x="40"
              y={y}
              width={i % 3 === 2 ? 220 : 300}
              height="5"
              rx="2.5"
              fill="#c9cdc4"
            />
          ))}

          {/* Sello redondo dorado */}
          <circle cx="300" cy="392" r="34" fill="none" stroke="url(#gold2)" strokeWidth="2" opacity="0.85" />
          <circle cx="300" cy="392" r="26" fill="none" stroke="url(#gold2)" strokeWidth="1" opacity="0.6" />
          <path
            d="M300 374 l4.5 9.3 10.2 1.2 -7.6 7 2 10.1 -9.1 -5 -9.1 5 2 -10.1 -7.6 -7 10.2 -1.2Z"
            fill="url(#gold2)"
            opacity="0.9"
          />

          {/* Firma */}
          <path
            d="M56 404 q14 -16 28 0 t28 0"
            fill="none"
            stroke="#1E5C46"
            strokeWidth="1.6"
            opacity="0.7"
          />
          <rect x="56" y="418" width="120" height="3.5" rx="1.75" fill="#9aa79c" />
        </svg>
      </div>

      {/* Chips de vidrio flotantes */}
      <div className="absolute -left-3 top-16 flex items-center gap-2 rounded-xl glass-strong px-3 py-2 text-xs text-text-primary shadow-xl sm:-left-8">
        <ShieldCheck className="size-4 text-accent" />
        PII protegida
      </div>
      <div className="absolute -right-2 top-40 flex items-center gap-2 rounded-xl glass-strong px-3 py-2 text-xs text-text-primary shadow-xl sm:-right-6">
        <Sparkles className="size-4 text-accent" />
        ESCRIBA redactando…
        <span className="size-1.5 animate-pulse rounded-full bg-accent" />
      </div>
      <div className="absolute -bottom-3 left-6 rounded-xl glass-strong px-3 py-2 font-mono text-[11px] text-accent shadow-xl">
        N° 02-2025-DEPINCRI.PMYO
      </div>
    </div>
  );
}
