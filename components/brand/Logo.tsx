import { cn } from '@/lib/utils';

/**
 * Marca DOCPOL — insignia: escudo verde institucional con filete dorado y una "D"
 * de sello. SVG nítido a cualquier tamaño; el dorado es el único acento (regla 60-30-10).
 */
export function Logo({ className, size = 32 }: { className?: string; size?: number }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 40 40"
      fill="none"
      className={className}
      aria-hidden
    >
      <defs>
        <linearGradient id="dp-shield" x1="0" y1="0" x2="40" y2="40" gradientUnits="userSpaceOnUse">
          <stop stopColor="#1E5C46" />
          <stop offset="1" stopColor="#123A2C" />
        </linearGradient>
        <linearGradient id="dp-gold" x1="8" y1="6" x2="30" y2="34" gradientUnits="userSpaceOnUse">
          <stop stopColor="#F0D68A" />
          <stop offset="1" stopColor="#C79A38" />
        </linearGradient>
      </defs>
      <path
        d="M20 2.5 34.5 7v11.2C34.5 27.6 28.4 34.6 20 37.5 11.6 34.6 5.5 27.6 5.5 18.2V7L20 2.5Z"
        fill="url(#dp-shield)"
        stroke="url(#dp-gold)"
        strokeWidth="1.4"
      />
      <path
        d="M14.5 12.5h6.2c4.1 0 6.9 3 6.9 7.4s-2.8 7.4-6.9 7.4h-6.2V12.5Z"
        stroke="url(#dp-gold)"
        strokeWidth="2.2"
        strokeLinejoin="round"
        fill="none"
      />
      <circle cx="20" cy="19.9" r="1.6" fill="url(#dp-gold)" />
    </svg>
  );
}

/** Lockup horizontal: insignia + wordmark. */
export function LogoLockup({ className, size = 32 }: { className?: string; size?: number }) {
  return (
    <span className={cn('flex items-center gap-2.5', className)}>
      <Logo size={size} />
      <span className="font-display text-lg font-medium tracking-tight text-text-primary">
        DOCPOL
      </span>
    </span>
  );
}
