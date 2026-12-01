import * as React from 'react';
import { cx } from './cx';
export type SheetProps = { open: boolean; onClose: () => void; title?: React.ReactNode; actions?: React.ReactNode; children?: React.ReactNode; className?: string; 'aria-label'?: string };
function useEscape(open: boolean, onClose: () => void) {
  React.useEffect(() => {
    if (!open) return;
    const h = (e: KeyboardEvent) => { if (e.key === 'Escape') onClose(); };
    document.addEventListener('keydown', h); return () => document.removeEventListener('keydown', h);
  }, [open, onClose]);
}
/** Mobile bottom sheet: grabber, serif title, stacked full-width actions (primary first). */
export function Sheet({ open, onClose, title, actions, children, className, ...a }: SheetProps) {
  useEscape(open, onClose);
  if (!open) return null;
  return (<>
    <div className="we-scrim" onClick={onClose} />
    <div className={cx('we-sheet', className)} role="dialog" aria-modal="true" aria-label={a['aria-label']}>
      <div className="we-sheet__grabber" />
      {title && <h3 className="we-sheet__title">{title}</h3>}
      {children}
      {actions && <div className="we-sheet__actions">{actions}</div>}
    </div>
  </>);
}
/** Desktop modal: max 480px, actions right-aligned (Cancel ghost, then primary). */
export function Modal({ open, onClose, title, actions, children, className, ...a }: SheetProps) {
  useEscape(open, onClose);
  if (!open) return null;
  return (<>
    <div className="we-scrim" onClick={onClose} />
    <div className={cx('we-modal', className)} role="dialog" aria-modal="true" aria-label={a['aria-label']}>
      {title && <h3 className="we-sheet__title">{title}</h3>}
      {children}
      {actions && <div className="we-sheet__actions">{actions}</div>}
    </div>
  </>);
}
