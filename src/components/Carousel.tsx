import { useCallback, useRef, useState, type KeyboardEvent } from 'react';
import { IconButton } from './IconButton';
import { cn } from './cn';

export interface CarouselItem {
  src: string;
  alt: string;
  caption?: string;
}

interface CarouselProps {
  items: CarouselItem[];
  label: string;
  className?: string;
}

/**
 * M3-style hero carousel. Never auto-advances: older users control the pace.
 * Works with buttons, arrow keys, swipe (scroll snap) and the dot indicators.
 */
export function Carousel({ items, label, className }: CarouselProps) {
  const [index, setIndex] = useState(0);
  const trackRef = useRef<HTMLDivElement>(null);

  const goTo = useCallback(
    (next: number) => {
      const clamped = (next + items.length) % items.length;
      setIndex(clamped);
      const track = trackRef.current;
      track?.scrollTo({ left: clamped * track.clientWidth, behavior: 'smooth' });
    },
    [items.length],
  );

  const onScroll = () => {
    const track = trackRef.current;
    if (!track) return;
    const next = Math.round(track.scrollLeft / track.clientWidth);
    if (next !== index) setIndex(next);
  };

  const onKeyDown = (e: KeyboardEvent) => {
    if (e.key === 'ArrowRight') {
      e.preventDefault();
      goTo(index + 1);
    } else if (e.key === 'ArrowLeft') {
      e.preventDefault();
      goTo(index - 1);
    }
  };

  return (
    <div
      className={cn('relative', className)}
      role="region"
      aria-roledescription="carrossel"
      aria-label={label}
      onKeyDown={onKeyDown}
    >
      <div
        ref={trackRef}
        onScroll={onScroll}
        tabIndex={0}
        className="flex snap-x snap-mandatory overflow-x-auto scroll-smooth rounded-xl [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
      >
        {items.map((item, i) => (
          <figure
            key={item.src}
            className="relative w-full shrink-0 snap-center"
            role="group"
            aria-roledescription="slide"
            aria-label={`${i + 1} de ${items.length}`}
            aria-hidden={i !== index}
          >
            <img
              src={item.src}
              alt={item.alt}
              loading={i === 0 ? 'eager' : 'lazy'}
              className="aspect-[4/3] w-full object-cover md:aspect-[16/9]"
            />
            {item.caption && (
              <figcaption className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/75 to-transparent px-6 pt-16 pb-6 text-title-md text-white md:text-title-lg">
                {item.caption}
              </figcaption>
            )}
          </figure>
        ))}
      </div>

      <div className="mt-4 flex items-center justify-between gap-4">
        <IconButton icon="arrow_back" label="Foto anterior" variant="tonal" onClick={() => goTo(index - 1)} />
        <div className="flex items-center gap-2" role="tablist" aria-label="Escolher foto">
          {items.map((item, i) => (
            <button
              key={item.src}
              type="button"
              role="tab"
              aria-selected={i === index}
              aria-label={`Ir para a foto ${i + 1}`}
              onClick={() => goTo(i)}
              className="flex size-8 items-center justify-center"
            >
              <span
                className={cn(
                  'block h-2.5 rounded-full transition-all duration-300 ease-emphasized',
                  i === index ? 'w-8 bg-primary' : 'w-2.5 bg-outline-variant',
                )}
              />
            </button>
          ))}
        </div>
        <IconButton icon="arrow_forward" label="Próxima foto" variant="tonal" onClick={() => goTo(index + 1)} />
      </div>
    </div>
  );
}
