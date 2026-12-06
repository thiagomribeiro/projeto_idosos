import type { ReactNode } from 'react';
import { Icon } from './Icon';
import { cn } from './cn';

interface SectionProps {
  id: string;
  eyebrow?: string;
  eyebrowIcon?: string;
  title: string;
  description?: ReactNode;
  children: ReactNode;
  tone?: 'surface' | 'container';
  className?: string;
}

/** Page section with a consistent header (eyebrow, headline, supporting text). */
export function Section({ id, eyebrow, eyebrowIcon, title, description, children, tone = 'surface', className }: SectionProps) {
  return (
    <section
      id={id}
      aria-labelledby={`${id}-title`}
      className={cn('py-16 md:py-24', tone === 'container' ? 'bg-surface-container-low' : 'bg-surface', className)}
    >
      <div className="mx-auto max-w-6xl px-4 md:px-6">
        <header className="mb-10 max-w-3xl">
          {eyebrow && (
            <p className="mb-3 inline-flex items-center gap-2 text-label-lg font-semibold tracking-wide text-primary uppercase">
              {eyebrowIcon && <Icon name={eyebrowIcon} className="text-[1.25rem]" />}
              {eyebrow}
            </p>
          )}
          <h2 id={`${id}-title`} className="text-headline-lg font-bold text-on-surface md:text-display-sm">
            {title}
          </h2>
          {description && <p className="mt-4 text-body-lg text-on-surface-variant">{description}</p>}
        </header>
        {children}
      </div>
    </section>
  );
}
