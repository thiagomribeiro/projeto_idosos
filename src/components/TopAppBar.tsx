import { useEffect, useState } from 'react';
import { IconButton } from './IconButton';
import { Icon } from './Icon';
import { cn } from './cn';
import { usePreferences } from '../hooks/usePreferences';

export interface NavItem {
  href: string;
  label: string;
  icon: string;
  featured?: boolean;
}

interface TopAppBarProps {
  title: string;
  items: NavItem[];
  homeHref?: string;
  brandIcon?: string;
}

/**
 * M3 small top app bar. Shows the nav inline on large screens and a modal
 * navigation drawer on small ones. Also holds the accessibility controls
 * (text size and light/dark theme).
 */
export function TopAppBar({ title, items, homeHref = '#inicio', brandIcon = 'shield_lock' }: TopAppBarProps) {
  const [scrolled, setScrolled] = useState(false);
  const [drawerOpen, setDrawerOpen] = useState(false);
  const { fontScale, increaseFont, decreaseFont, canIncrease, canDecrease, dark, toggleDark } = usePreferences();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    if (!drawerOpen) return;
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && setDrawerOpen(false);
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [drawerOpen]);

  return (
    <>
      <header
        className={cn(
          'no-print sticky top-0 z-40 transition-colors duration-200',
          scrolled ? 'bg-surface-container shadow-elevation-1' : 'bg-surface',
        )}
      >
        <div className="mx-auto flex h-16 max-w-6xl items-center gap-2 px-2 md:px-4">
          <IconButton icon="menu" label="Abrir menu" className="xl:hidden" onClick={() => setDrawerOpen(true)} />
          <a href={homeHref} className="state-layer flex min-w-0 items-center gap-2 rounded-full px-2 py-1">
            <Icon name={brandIcon} filled className="text-primary" />
            <span className="hidden truncate text-title-lg font-semibold min-[26rem]:inline">{title}</span>
            <span className="sr-only min-[26rem]:hidden">{title}</span>
          </a>
          <nav aria-label="Seções do site" className="ml-auto hidden xl:block">
            <ul className="flex items-center gap-1">
              {items.map((item) => (
                <li key={item.href}>
                  <a
                    href={item.href}
                    className={cn(
                      'state-layer inline-flex min-h-11 items-center gap-1.5 rounded-full px-3 text-label-lg font-medium whitespace-nowrap',
                      item.featured
                        ? 'ml-1 bg-secondary-container text-on-secondary-container'
                        : 'text-on-surface-variant',
                    )}
                  >
                    {item.featured && <Icon name={item.icon} className="text-[1.125rem]" />}
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>
          <div className="ml-auto flex items-center xl:ml-2" role="group" aria-label="Acessibilidade">
            <IconButton icon="text_decrease" label="Diminuir letra" onClick={decreaseFont} disabled={!canDecrease} />
            <span className="hidden w-12 text-center text-label-md text-on-surface-variant sm:inline" aria-live="polite">
              {Math.round(fontScale * 100)}%
            </span>
            <IconButton icon="text_increase" label="Aumentar letra" onClick={increaseFont} disabled={!canIncrease} />
            <IconButton
              icon={dark ? 'light_mode' : 'dark_mode'}
              label={dark ? 'Usar tema claro' : 'Usar tema escuro'}
              onClick={toggleDark}
            />
          </div>
        </div>
      </header>

      {/* Modal navigation drawer (small screens) */}
      <div
        className={cn(
          'fixed inset-0 z-50 bg-scrim/40 transition-opacity duration-300 xl:hidden',
          drawerOpen ? 'opacity-100' : 'pointer-events-none opacity-0',
        )}
        onClick={() => setDrawerOpen(false)}
        aria-hidden="true"
      />
      <nav
        aria-label="Menu"
        aria-hidden={!drawerOpen}
        inert={!drawerOpen}
        className={cn(
          'fixed inset-y-0 left-0 z-50 w-[min(22.5rem,85vw)] rounded-r-lg bg-surface-container-low p-3 shadow-elevation-1',
          'transition-transform duration-300 ease-emphasized xl:hidden',
          drawerOpen ? 'translate-x-0' : '-translate-x-full',
        )}
      >
        <div className="flex items-center justify-between py-2 pl-4">
          <span className="text-title-md font-semibold text-on-surface-variant">Navegação</span>
          <IconButton icon="close" label="Fechar menu" onClick={() => setDrawerOpen(false)} />
        </div>
        <ul className="flex flex-col gap-1">
          {items.map((item) => (
            <li key={item.href}>
              <a
                href={item.href}
                onClick={() => setDrawerOpen(false)}
                className={cn(
                  'state-layer flex min-h-14 items-center gap-3 rounded-full px-4 text-label-lg font-medium',
                  item.featured
                    ? 'mt-1 bg-secondary-container text-on-secondary-container'
                    : 'text-on-surface-variant',
                )}
              >
                <Icon name={item.icon} />
                {item.label}
              </a>
            </li>
          ))}
        </ul>
      </nav>
    </>
  );
}
