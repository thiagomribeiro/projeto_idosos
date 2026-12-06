import type { ButtonHTMLAttributes } from 'react';
import { Icon } from './Icon';
import { cn } from './cn';

type IconButtonVariant = 'standard' | 'filled' | 'tonal' | 'outlined';

const variants: Record<IconButtonVariant, string> = {
  standard: 'text-on-surface-variant',
  filled: 'bg-primary text-on-primary',
  tonal: 'bg-secondary-container text-on-secondary-container',
  outlined: 'border border-outline text-on-surface-variant',
};

interface IconButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  icon: string;
  /** Required: icon-only buttons need an accessible name. */
  label: string;
  variant?: IconButtonVariant;
  selected?: boolean;
}

/** M3 icon button with a 48px touch target. */
export function IconButton({ icon, label, variant = 'standard', selected, className, ...rest }: IconButtonProps) {
  return (
    <button
      type="button"
      aria-label={label}
      title={label}
      aria-pressed={selected}
      className={cn(
        'state-layer inline-flex size-12 shrink-0 items-center justify-center rounded-full',
        'disabled:pointer-events-none disabled:opacity-40',
        variants[variant],
        className,
      )}
      {...rest}
    >
      <Icon name={icon} filled={selected} />
    </button>
  );
}
