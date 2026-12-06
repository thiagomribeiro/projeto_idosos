import type { HTMLAttributes, ReactNode } from 'react';
import { cn } from './cn';

export type CardVariant = 'elevated' | 'filled' | 'outlined';

const variants: Record<CardVariant, string> = {
  elevated: 'bg-surface-container-low shadow-elevation-1',
  filled: 'bg-surface-container-highest',
  outlined: 'bg-surface border border-outline-variant',
};

interface CardProps extends HTMLAttributes<HTMLElement> {
  variant?: CardVariant;
  as?: 'div' | 'article' | 'li' | 'section';
  children: ReactNode;
}

/** M3 card container. */
export function Card({ variant = 'elevated', as: Tag = 'div', className, children, ...rest }: CardProps) {
  return (
    <Tag className={cn('rounded-md', variants[variant], className)} {...rest}>
      {children}
    </Tag>
  );
}
