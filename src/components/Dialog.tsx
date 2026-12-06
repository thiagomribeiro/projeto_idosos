import { useEffect, useRef, type ReactNode } from 'react';
import { Button } from './Button';
import { Icon } from './Icon';

interface DialogProps {
  open: boolean;
  onClose: () => void;
  title: string;
  icon?: string;
  children: ReactNode;
  closeLabel?: string;
}

/** M3 basic dialog built on the native <dialog> element (focus trap and Esc for free). */
export function Dialog({ open, onClose, title, icon, children, closeLabel = 'Entendi' }: DialogProps) {
  const ref = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    const dialog = ref.current;
    if (!dialog) return;
    if (open && !dialog.open) dialog.showModal();
    if (!open && dialog.open) dialog.close();
  }, [open]);

  return (
    <dialog
      ref={ref}
      onClose={onClose}
      onClick={(e) => e.target === ref.current && onClose()}
      aria-labelledby="dialog-title"
      className="m-auto w-[min(36rem,calc(100vw-2rem))] max-h-[85vh] rounded-xl bg-surface-container-high p-0 text-on-surface shadow-elevation-3"
    >
      <div className="flex flex-col gap-4 p-6">
        {icon && <Icon name={icon} className="self-center text-[2rem] text-secondary" />}
        <h2 id="dialog-title" className={icon ? 'text-center text-headline-sm' : 'text-headline-sm'}>
          {title}
        </h2>
        <div className="text-body-lg text-on-surface-variant">{children}</div>
        <div className="flex justify-end pt-2">
          <Button variant="text" onClick={onClose}>
            {closeLabel}
          </Button>
        </div>
      </div>
    </dialog>
  );
}
