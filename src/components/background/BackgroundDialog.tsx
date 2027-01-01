import { X } from 'lucide-react';
import { useId, useLayoutEffect, useRef, type ReactNode } from 'react';

type Props = { title: string; opener: HTMLButtonElement; onDismiss: () => void; children: ReactNode; wide?: boolean };

export default function BackgroundDialog({ title, opener, onDismiss, children, wide }: Props) {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const pressedBackdrop = useRef(false);
  const titleId = useId();

  useLayoutEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;
    dialog.showModal();
    return () => {
      dialog.close();
      opener.focus({ preventScroll: true });
    };
  }, [opener]);

  return (
    <dialog
      ref={dialogRef}
      aria-labelledby={titleId}
      className={wide ? 'background-dialog background-dialog-wide' : 'background-dialog'}
      data-lenis-prevent
      onCancel={(event) => { event.preventDefault(); onDismiss(); }}
      onPointerDown={(event) => { pressedBackdrop.current = event.currentTarget === event.target; }}
      onClick={(event) => { if (pressedBackdrop.current && event.currentTarget === event.target) onDismiss(); }}
      onKeyDown={(event) => {
        if (event.key !== 'Tab') return;
        const controls = [...event.currentTarget.querySelectorAll<HTMLElement>('button:not([disabled]), a[href]')];
        const first = controls[0];
        const last = controls.at(-1);
        if (event.shiftKey && document.activeElement === first) {
          event.preventDefault();
          last?.focus();
        } else if (!event.shiftKey && document.activeElement === last) {
          event.preventDefault();
          first?.focus();
        }
      }}
    >
      <div className="background-dialog-inner">
        <header className="background-dialog-heading">
          <h2 id={titleId}>{title}</h2>
          <button type="button" className="background-close" onClick={onDismiss}><X size={16} aria-hidden="true" /> Close</button>
        </header>
        {children}
      </div>
    </dialog>
  );
}
