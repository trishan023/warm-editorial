import * as React from 'react';
import { cx } from './cx';
export type TopBarProps = React.HTMLAttributes<HTMLElement> & { title?: React.ReactNode; wordmark?: React.ReactNode; leading?: React.ReactNode; actions?: React.ReactNode; scrolled?: boolean };
export function TopBar({ title, wordmark, leading, actions, scrolled, className, ...rest }: TopBarProps) {
  return (
    <header className={cx('we-topbar', scrolled && 'is-scrolled', className)} {...rest}>
      {leading}
      {wordmark && <span className="we-wordmark" style={{ flex: 1 }}>{wordmark}</span>}
      {title && <span className={cx('we-topbar__title', !wordmark && 'we-topbar__title--center')}>{title}</span>}
      {actions && <div className="we-topbar__actions">{actions}</div>}
    </header>
  );
}
/** `unread` shows the clay dot on the icon; give `unreadLabel` (e.g. "Notes, 2 unread") so screen readers hear it. */
export type Tab = { key: string; label: React.ReactNode; icon?: React.ReactNode; href?: string; onClick?: () => void; unread?: boolean; unreadLabel?: string };
export function TabBar({ tabs, current, className, ...rest }: React.HTMLAttributes<HTMLElement> & { tabs: Tab[]; current: string }) {
  return (
    <nav className={cx('we-tabbar', className)} {...rest}>
      {tabs.map(t => (
        <a key={t.key} className="we-tab" href={t.href} onClick={t.onClick} aria-current={t.key === current ? 'page' : undefined}
          aria-label={t.unread ? t.unreadLabel : undefined}>
          {t.icon}<span>{t.label}</span>{t.unread && <span className="we-tab__dot" />}
        </a>
      ))}
    </nav>
  );
}
export type SideNavItem = { key: string; label: React.ReactNode; icon?: React.ReactNode; href?: string; onClick?: () => void } | { section: React.ReactNode };
export function SideNav({ items, current, className, ...rest }: React.HTMLAttributes<HTMLElement> & { items: SideNavItem[]; current?: string }) {
  return (
    <nav className={cx('we-sidenav', className)} {...rest}>
      {items.map((it, i) => 'section' in it
        ? <span key={i} className="we-eyebrow we-sidenav__label">{it.section}</span>
        : <a key={it.key} className="we-sidenav__item" href={it.href} onClick={it.onClick} aria-current={it.key === current ? 'page' : undefined}>{it.icon}{it.label}</a>)}
    </nav>
  );
}
export function Segmented<T extends string>({ options, value, onChange, label, className }: { options: { value: T; label: React.ReactNode }[]; value: T; onChange: (v: T) => void; label?: string; className?: string }) {
  return (
    <div className={cx('we-segmented', className)} role="tablist" aria-label={label}>
      {options.map(o => <button key={o.value} type="button" role="tab" aria-selected={o.value === value} onClick={() => onChange(o.value)}>{o.label}</button>)}
    </div>
  );
}
export function Chip({ pressed, className, ...p }: React.ButtonHTMLAttributes<HTMLButtonElement> & { pressed?: boolean }) {
  return <button type="button" className={cx('we-chip', className)} aria-pressed={pressed} {...p} />;
}
