import { cva, type VariantProps } from 'class-variance-authority';
import { Loader2 } from 'lucide-react';
import * as React from 'react';
import { cn } from '@/lib/utils';

// Dorado (--accent) SOLO en el CTA primario (regla 60-30-10 del plan §0.1).
// Micro-interacciones: press físico (scale), foco dorado, estado loading.
const buttonVariants = cva(
  'inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-md text-sm font-medium transition-[background-color,border-color,color,transform,box-shadow] duration-200 ease-[cubic-bezier(0.16,1,0.3,1)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent/50 active:scale-[0.97] disabled:pointer-events-none disabled:opacity-50',
  {
    variants: {
      variant: {
        primary:
          'bg-accent text-[#1a1e1b] hover:bg-accent-hover font-semibold shadow-[0_8px_24px_-10px_rgba(216,178,74,0.5)] hover:shadow-[0_12px_32px_-10px_rgba(216,178,74,0.65)]',
        secondary: 'bg-surface-2 text-text-primary hover:bg-surface-1 border border-border',
        ghost: 'text-text-secondary hover:text-text-primary hover:bg-surface-2',
        outline:
          'border border-border-strong text-text-primary hover:border-accent/40 hover:bg-surface-2',
      },
      size: {
        sm: 'h-8 px-3',
        md: 'h-10 px-4',
        lg: 'h-12 px-6 text-base',
      },
    },
    defaultVariants: { variant: 'primary', size: 'md' },
  },
);

export interface ButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement>,
    VariantProps<typeof buttonVariants> {
  /** Muestra un spinner y deshabilita el botón (feedback de acción en curso). */
  loading?: boolean;
}

export const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant, size, loading, disabled, children, ...props }, ref) => (
    <button
      ref={ref}
      disabled={disabled || loading}
      className={cn(buttonVariants({ variant, size }), className)}
      {...props}
    >
      {loading && <Loader2 className="size-4 animate-spin" />}
      {children}
    </button>
  ),
);
Button.displayName = 'Button';
