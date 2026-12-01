import * as React from 'react';
import { cx } from './cx';
export type CardProps = React.HTMLAttributes<HTMLElement> & {
  variant?: 'default' | 'sunken' | 'accent'; interactive?: boolean;
  eyebrow?: React.ReactNode; title?: React.ReactNode; footer?: React.ReactNode; as?: React.ElementType;
};
export function Card({ variant = 'default', interactive, eyebrow, title, footer, as: As = 'article', className, children, ...rest }: CardProps) {
  return (
    <As className={cx('we-card', variant !== 'default' && `we-card--${variant}`, interactive && 'we-card--interactive', className)} {...rest}>
      {eyebrow && <div className="we-eyebrow we-card__eyebrow">{eyebrow}</div>}
      {title && <h3 className="we-card__title">{title}</h3>}
      {children && <div className="we-card__body">{children}</div>}
      {footer && <div className="we-card__footer">{footer}</div>}
    </As>
  );
}
