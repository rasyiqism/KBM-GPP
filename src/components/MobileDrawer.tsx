import { useEffect, useRef } from 'react';
import { AppIcon } from './AppIcon';

interface MobileDrawerProps {
  open: boolean;
  onClose: () => void;
  title: string;
  side?: 'left' | 'right';
  children: React.ReactNode;
}

export function MobileDrawer({
  open,
  onClose,
  title,
  side = 'left',
  children,
}: MobileDrawerProps) {
  const dialogRef = useRef<HTMLDialogElement | null>(null);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;

    if (open && !dialog.open) {
      dialog.showModal();
    } else if (!open && dialog.open) {
      dialog.close();
    }
  }, [open]);

  const handleBackdropClick = (e: React.MouseEvent<HTMLDialogElement>) => {
    if (e.target === dialogRef.current) {
      onClose();
    }
  };

  return (
    <dialog
      ref={dialogRef}
      aria-label={title}
      onClose={onClose}
      onClick={handleBackdropClick}
      className={`fixed inset-y-0 m-0 h-[100svh] max-h-none w-[min(22rem,86vw)] max-w-none border-0 bg-white p-0 text-stone-900 shadow-2xl backdrop:bg-stone-950/50 ${
        side === 'right' ? 'ml-auto mr-0' : 'mr-auto ml-0'
      }`}
    >
      <div className="flex h-full flex-col">
        <div className="flex items-center justify-between border-b border-stone-200 px-4 py-2.5">
          <h2 className="text-sm font-bold text-stone-900">{title}</h2>
          <button
            type="button"
            onClick={onClose}
            aria-label={`Tutup ${title}`}
            className="inline-flex min-h-[44px] min-w-[44px] items-center justify-center rounded-lg text-stone-600 hover:bg-stone-100 hover:text-stone-900"
          >
            <AppIcon name="x" className="h-5 w-5" />
          </button>
        </div>
        <div className="flex-1 overflow-y-auto p-4">{children}</div>
      </div>
    </dialog>
  );
}
