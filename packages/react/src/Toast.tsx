import * as React from 'react';
import { cx } from './cx';

export type ToastVariant = 'neutral' | 'success' | 'error' | 'loading';
export type ToastOptions = { message: React.ReactNode; variant?: ToastVariant; action?: { label: string; onClick: () => void }; duration?: number; onDismiss?: () => void };
type Item = ToastOptions & { id: number };
export const TOAST_DURATION = 4000;
/** Spec: auto-dismiss after 4s, not while focused (or hovered); errors never auto-dismiss; loading stays until updated. */
export const toastAutoDismisses = (variant: ToastVariant = 'neutral', duration = TOAST_DURATION) =>
  variant !== 'error' && variant !== 'loading' && duration > 0 && duration !== Infinity;

type Api = { show: (o: ToastOptions) => number; update: (id: number, o: Partial<ToastOptions>) => void; dismiss: (id: number) => void };
const Ctx = React.createContext<Api | null>(null);
export function useToast(): Api {
  const c = React.useContext(Ctx);
  if (!c) throw new Error('useToast() needs <ToastProvider> above it');
  return c;
}

/** Renders the .we-toast-region. Pass noTabbar on screens without a bottom tab bar.
 *  While any toast shows, <body> gets the `has-toast` class so screens can add bottom padding (spec: content must scroll clear). */
export function ToastProvider({ children, noTabbar }: { children: React.ReactNode; noTabbar?: boolean }) {
  const [items, setItems] = React.useState<Item[]>([]);
  const seq = React.useRef(0);
  const dismiss = React.useCallback((id: number) => setItems(xs => { xs.find(x => x.id === id)?.onDismiss?.(); return xs.filter(x => x.id !== id); }), []);
  const api = React.useMemo<Api>(() => ({
    show: o => { const id = ++seq.current; setItems(xs => [...xs, { ...o, id }]); return id; },
    update: (id, o) => setItems(xs => xs.map(x => (x.id === id ? { ...x, ...o } : x))),
    dismiss,
  }), [dismiss]);
  React.useEffect(() => {
    if (typeof document === 'undefined') return;
    document.body.classList.toggle('has-toast', items.length > 0);
    return () => document.body.classList.remove('has-toast');
  }, [items.length]);
  return (
    <Ctx.Provider value={api}>
      {children}
      <div className={cx('we-toast-region', noTabbar && 'we-toast-region--no-tabbar')} aria-live="polite">
        {items.map(t => <Toast key={t.id} {...t} onClose={() => dismiss(t.id)} />)}
      </div>
    </Ctx.Provider>
  );
}

const icon = (v: ToastVariant) => v === 'success'
  ? <svg className="we-toast__icon we-toast__icon--success" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" aria-hidden="true"><path d="m5 12.5 4.5 4.5L19 7.5" /></svg>
  : v === 'error'
    ? <svg className="we-toast__icon we-toast__icon--error" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" aria-hidden="true"><circle cx="12" cy="12" r="8.5" /><path d="M12 7.5v5.5M12 16.2v.3" /></svg>
    : v === 'loading' ? <span className="we-spinner" aria-hidden="true" /> : null;

/** A single toast. Use it standalone (pass onClose) or via useToast().show(). */
export function Toast({ message, variant = 'neutral', action, duration = TOAST_DURATION, onClose, className }: ToastOptions & { onClose?: () => void; className?: string }) {
  const [paused, setPaused] = React.useState({ focus: false, hover: false });
  const remaining = React.useRef(duration);
  React.useEffect(() => { remaining.current = duration; }, [duration, variant, message]);
  React.useEffect(() => {
    if (!onClose || !toastAutoDismisses(variant, duration) || paused.focus || paused.hover) return;
    const started = Date.now();
    const t = setTimeout(onClose, remaining.current);
    return () => { clearTimeout(t); remaining.current -= Date.now() - started; };
  }, [variant, duration, message, paused.focus, paused.hover, onClose]);
  const ref = React.useRef<HTMLDivElement>(null);
  return (
    <div ref={ref} className={cx('we-toast', className)} role={variant === 'error' ? 'alert' : 'status'} aria-live={variant === 'error' ? 'assertive' : 'polite'}
      onFocus={() => setPaused(p => ({ ...p, focus: true }))}
      onBlur={e => { if (!ref.current?.contains(e.relatedTarget as Node)) setPaused(p => ({ ...p, focus: false })); }}
      onMouseEnter={() => setPaused(p => ({ ...p, hover: true }))} onMouseLeave={() => setPaused(p => ({ ...p, hover: false }))}>
      {icon(variant)}
      <span className="we-toast__msg">{message}</span>
      {action && <button type="button" className="we-toast__action" onClick={() => { action.onClick(); onClose?.(); }}>{action.label}</button>}
    </div>
  );
}
