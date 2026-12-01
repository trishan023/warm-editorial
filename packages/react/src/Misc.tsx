import * as React from 'react';
import { cx } from './cx';
export type BadgeProps = React.HTMLAttributes<HTMLSpanElement> & { variant?: 'neutral' | 'accent' | 'success' | 'warning' | 'error' | 'info' | 'outline'; dot?: boolean };
export function Badge({ variant = 'neutral', dot, className, children, ...p }: BadgeProps) {
  return <span className={cx('we-badge', variant !== 'neutral' && `we-badge--${variant}`, className)} {...p}>{dot && <span className="we-dot" />}{children}</span>;
}
export function Alert({ variant = 'info', icon, className, children, ...p }: React.HTMLAttributes<HTMLDivElement> & { variant?: 'info' | 'success' | 'warning' | 'error'; icon?: React.ReactNode }) {
  return <div className={cx('we-alert', `we-alert--${variant}`, className)} role={variant === 'error' ? 'alert' : undefined} {...p}>{icon}<span>{children}</span></div>;
}
export function Spinner({ large, className }: { large?: boolean; className?: string }) {
  return <span className={cx('we-spinner', large && 'we-spinner--lg', className)} aria-hidden="true" />;
}
export function Skeleton({ className, ...p }: React.HTMLAttributes<HTMLDivElement>) {
  return <div className={cx('we-skeleton', className)} aria-hidden="true" {...p} />;
}
export function Progress({ value, className, label }: { value: number; className?: string; label?: string }) {
  const v = Math.max(0, Math.min(100, value));
  return <div className={cx('we-progress', className)} role="progressbar" aria-valuenow={v} aria-valuemin={0} aria-valuemax={100} aria-label={label}><span style={{ width: `${v}%` }} /></div>;
}
export function Avatar({ small, className, ...p }: React.HTMLAttributes<HTMLSpanElement> & { small?: boolean }) {
  return <span className={cx('we-avatar', small && 'we-avatar--sm', className)} {...p} />;
}
export type StateProps = { kind?: 'empty' | 'error' | 'success' | 'loading'; art?: React.ReactNode; icon?: React.ReactNode; title: React.ReactNode; body?: React.ReactNode; actions?: React.ReactNode; className?: string };
/** Empty / error / success / loading state block. */
export function State({ kind = 'empty', art, icon, title, body, actions, className }: StateProps) {
  return (
    <div className={cx('we-state', className)} aria-busy={kind === 'loading' || undefined}>
      {art && <div className="we-state__art">{art}</div>}
      {icon && <div className={cx('we-state__icon', (kind === 'error' || kind === 'success') && `we-state__icon--${kind}`)}>{icon}</div>}
      {kind === 'loading' && !icon && !art && <span className="we-spinner we-spinner--lg" aria-hidden="true" />}
      <h3 className="we-state__title">{title}</h3>
      {body && <p className="we-state__body">{body}</p>}
      {actions && <div className="we-state__actions">{actions}</div>}
    </div>
  );
}
