import type { AnchorHTMLAttributes, ButtonHTMLAttributes, ReactNode } from 'react';
import { Icon } from './Icon';
import { cn } from './cn';

export type ButtonVariant = 'filled' | 'tonal' | 'outlined' | 'text' | 'elevated';

const variants: Record<ButtonVariant, string> = {
  filled: 'bg-primary text-on-primary px-6 hover:shadow-elevation-1',
  tonal: 'bg-secondary-container text-on-secondary-container px-6 hover:shadow-elevation-1',
  outlined: 'border border-outline text-primary px-6',
  text: 'text-primary px-4',
  elevated: 'bg-surface-container-low text-primary px-6 shadow-elevation-1 hover:shadow-elevation-2',
};

interface CommonProps {
  variant?: ButtonVariant;
  icon?: string;
  trailingIcon?: string;
  children: ReactNode;
  className?: string;
}

type ButtonProps = CommonProps & ButtonHTMLAttributes<HTMLButtonElement> & { href?: undefined };
type LinkProps = CommonProps & AnchorHTMLAttributes<HTMLAnchorElement> & { href: string };

/**
 * M3 common button. Renders an <a> when `href` is given, otherwise a <button>.
 * Height is 48px (above M3's 40px) to give older users a larger touch target.
 */
export function Button(props: ButtonProps | LinkProps) {
  const { variant = 'filled', icon, trailingIcon, children, className, ...rest } = props;
  const classes = cn(
    'state-layer inline-flex min-h-12 items-center justify-center gap-2 rounded-full',
    'text-label-lg font-medium transition-shadow duration-200 select-none',
    'disabled:pointer-events-none disabled:opacity-40',
    variants[variant],
    className,
  );
  const content = (
    <>
      {icon && <Icon name={icon} className="text-[1.25rem]" />}
      <span>{children}</span>
      {trailingIcon && <Icon name={trailingIcon} className="text-[1.25rem]" />}
    </>
  );

  if ('href' in rest && rest.href !== undefined) {
    return (
      <a className={classes} {...(rest as AnchorHTMLAttributes<HTMLAnchorElement>)}>
        {content}
      </a>
    );
  }
  return (
    <button type="button" className={classes} {...(rest as ButtonHTMLAttributes<HTMLButtonElement>)}>
      {content}
    </button>
  );
}
