import * as React from 'react';
import { cx } from './cx';
export function List({ plain, className, ...p }: React.HTMLAttributes<HTMLUListElement> & { plain?: boolean }) {
  return <ul className={cx('we-list', plain && 'we-list--plain', className)} {...p} />;
}
export type ListRowProps = Omit<React.HTMLAttributes<HTMLElement>, 'title'> & {
  title: React.ReactNode; meta?: React.ReactNode; lead?: React.ReactNode; trail?: React.ReactNode;
  serif?: boolean; selected?: boolean; disabled?: boolean; chevron?: boolean; href?: string; as?: React.ElementType;
};
/** One row inside <List>. Renders <li><a|button|div class="we-row">. */
export function ListRow({ title, meta, lead, trail, serif, selected, disabled, chevron, href, as, className, onClick, ...rest }: ListRowProps) {
  const As: React.ElementType = as || (href ? 'a' : onClick ? 'button' : 'div');
  return (
    <li>
      <As className={cx('we-row', className)} href={href} onClick={onClick} aria-selected={selected || undefined} aria-disabled={disabled || undefined}
        {...(As === 'button' ? { type: 'button', disabled } : {})} {...rest}>
        {lead && <span className="we-row__lead">{lead}</span>}
        <span className="we-row__main">
          <span className={cx('we-row__title', serif && 'we-row__title--serif')}>{title}</span>
          {meta && <span className="we-row__meta">{meta}</span>}
        </span>
        {trail && <span className="we-row__trail">{trail}</span>}
        {chevron && <svg className="we-row__chev" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.6} strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="m9 6 6 6-6 6" /></svg>}
      </As>
    </li>
  );
}
