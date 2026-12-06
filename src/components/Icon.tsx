import { cn } from './cn';

interface IconProps {
  name: string;
  filled?: boolean;
  className?: string;
  /** Accessible label. Without one, the icon is decorative and hidden from screen readers. */
  label?: string;
}

/** Material Symbols (Rounded) icon. */
export function Icon({ name, filled, className, label }: IconProps) {
  return (
    <span
      className={cn('material-symbols-rounded', filled && 'filled', className)}
      aria-hidden={label ? undefined : true}
      aria-label={label}
      role={label ? 'img' : undefined}
    >
      {name}
    </span>
  );
}
