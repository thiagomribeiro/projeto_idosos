import type { ButtonHTMLAttributes } from 'react';
import { Icon } from './Icon';
import { cn } from './cn';

interface ChipProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  label: string;
  icon?: string;
  selected?: boolean;
}

/** M3 filter chip. Shows a check mark when selected. */
export function Chip({ label, icon, selected, className, ...rest }: ChipProps) {
  return (
    <button
      type="button"
      aria-pressed={selected}
      className={cn(
        'state-layer inline-flex min-h-10 items-center gap-2 rounded-sm px-4 text-label-lg font-medium',
        selected
          ? 'bg-secondary-container text-on-secondary-container'
          : 'border border-outline text-on-surface-variant',
        className,
      )}
      {...rest}
    >
      {selected ? <Icon name="check" className="text-[1.125rem]" /> : icon && <Icon name={icon} className="text-[1.125rem]" />}
      {label}
    </button>
  );
}

/** Non-interactive M3 assist/suggestion-style chip used as a tag. */
export function Tag({ label, icon, className }: { label: string; icon?: string; className?: string }) {
  return (
    <span
      className={cn(
        'inline-flex min-h-8 items-center gap-1.5 rounded-sm bg-surface-container-high px-3 text-label-md font-medium text-on-surface-variant',
        className,
      )}
    >
      {icon && <Icon name={icon} className="text-[1rem]" />}
      {label}
    </span>
  );
}
