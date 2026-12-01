import * as React from 'react';
import { cx } from './cx';
export type FieldProps = { label: React.ReactNode; help?: React.ReactNode; error?: React.ReactNode; className?: string; children: React.ReactElement };
/** <Field label="Amount" error="Use numbers only"><Input /></Field>. Sets aria-invalid on the control when error is set. */
export function Field({ label, help, error, className, children }: FieldProps) {
  const child = error ? React.cloneElement(children as React.ReactElement<any>, { 'aria-invalid': true }) : children;
  return (
    <label className={cx('we-field', error && 'we-field--error', className)}>
      <span className="we-label">{label}</span>{child}
      {(error || help) && <span className="we-help">{error || help}</span>}
    </label>
  );
}
export const Input = React.forwardRef<HTMLInputElement, React.InputHTMLAttributes<HTMLInputElement>>(function Input({ className, ...p }, ref) {
  return <input ref={ref} className={cx('we-input', className)} {...p} />;
});
export const Select = React.forwardRef<HTMLSelectElement, React.SelectHTMLAttributes<HTMLSelectElement>>(function Select({ className, ...p }, ref) {
  return <select ref={ref} className={cx('we-select', className)} {...p} />;
});
export const Textarea = React.forwardRef<HTMLTextAreaElement, React.TextareaHTMLAttributes<HTMLTextAreaElement>>(function Textarea({ className, ...p }, ref) {
  return <textarea ref={ref} className={cx('we-textarea', className)} {...p} />;
});
export function InputGroup({ icon, className, children }: { icon?: React.ReactNode; className?: string; children: React.ReactNode }) {
  return <div className={cx('we-input-group', className)}>{icon}{children}</div>;
}
export type CheckProps = Omit<React.InputHTMLAttributes<HTMLInputElement>, 'type'> & { label: React.ReactNode; switch?: boolean };
export const Check = React.forwardRef<HTMLInputElement, CheckProps>(function Check({ label, switch: sw, className, style, ...p }, ref) {
  return (
    <label className={cx('we-check', className)} style={sw ? { justifyContent: 'space-between', ...style } : style}>
      {sw ? <><span>{label}</span><input ref={ref} type="checkbox" className="we-switch" {...p} /></> : <><input ref={ref} type="checkbox" {...p} />{label}</>}
    </label>
  );
});
