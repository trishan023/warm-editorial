import * as React from 'react';
import { cx } from './cx';
export type ButtonProps = React.ButtonHTMLAttributes<HTMLButtonElement> & {
  variant?: 'primary' | 'accent' | 'secondary' | 'ghost' | 'danger';
  size?: 'sm' | 'md' | 'lg';
  block?: boolean; icon?: boolean; loading?: boolean;
};
export const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(function Button(
  { variant = 'primary', size = 'md', block, icon, loading, className, children, disabled, type = 'button', ...rest }, ref) {
  return (
    <button ref={ref} type={type} aria-busy={loading || undefined} disabled={disabled}
      className={cx('we-btn', variant !== 'primary' && `we-btn--${variant}`, size !== 'md' && `we-btn--${size}`, block && 'we-btn--block', icon && 'we-btn--icon', className)} {...rest}>
      {loading && <span className="we-spinner" aria-hidden="true" />}{children}
    </button>
  );
});
