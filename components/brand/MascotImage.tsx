import Image from 'next/image';
import { cn } from '@/lib/utils';

export type MascotPose =
  | 'hero'
  | 'thinking'
  | 'celebrating'
  | 'shield'
  | 'sleeping'
  | 'head';

const SRC: Record<MascotPose, string> = {
  hero: '/mascot/escriba-hero.png',
  thinking: '/mascot/escriba-thinking.png',
  celebrating: '/mascot/escriba-celebrating.png',
  shield: '/mascot/escriba-shield.png',
  sleeping: '/mascot/escriba-sleeping.png',
  head: '/mascot/escriba-head.png',
};

/**
 * Render 3D de ESCRIBA (funko) integrado sin recorte: el fondo del render se funde
 * con la página vía máscara radial (`.mask-feather`) + glow dorado detrás.
 * Para la versión interactiva (ojos que siguen el cursor) usar `EscribaMascot` (SVG).
 */
export function MascotImage({
  pose,
  size = 280,
  className,
  glow = true,
  priority = false,
  alt = 'ESCRIBA, el asistente de DOCPOL',
}: {
  pose: MascotPose;
  size?: number;
  className?: string;
  glow?: boolean;
  priority?: boolean;
  alt?: string;
}) {
  return (
    <div
      className={cn('relative max-w-full shrink-0', className)}
      style={{ width: size, height: 'auto', aspectRatio: '1 / 1' }}
    >
      {glow && (
        <div className="absolute inset-[8%] rounded-full bg-accent/15 blur-3xl animate-glow" />
      )}
      <Image
        src={SRC[pose]}
        alt={alt}
        fill
        sizes={`${size}px`}
        quality={88}
        priority={priority}
        className="mask-feather select-none object-cover"
        draggable={false}
      />
    </div>
  );
}
