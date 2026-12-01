import * as React from 'react';
export type FieldProps = {
    label: React.ReactNode;
    help?: React.ReactNode;
    error?: React.ReactNode;
    className?: string;
    children: React.ReactElement;
};
/** <Field label="Amount" error="Use numbers only"><Input /></Field>. Sets aria-invalid on the control when error is set. */
export declare function Field({ label, help, error, className, children }: FieldProps): React.JSX.Element;
export declare const Input: React.ForwardRefExoticComponent<React.InputHTMLAttributes<HTMLInputElement> & React.RefAttributes<HTMLInputElement>>;
export declare const Select: React.ForwardRefExoticComponent<React.SelectHTMLAttributes<HTMLSelectElement> & React.RefAttributes<HTMLSelectElement>>;
export declare const Textarea: React.ForwardRefExoticComponent<React.TextareaHTMLAttributes<HTMLTextAreaElement> & React.RefAttributes<HTMLTextAreaElement>>;
export declare function InputGroup({ icon, className, children }: {
    icon?: React.ReactNode;
    className?: string;
    children: React.ReactNode;
}): React.JSX.Element;
export type CheckProps = Omit<React.InputHTMLAttributes<HTMLInputElement>, 'type'> & {
    label: React.ReactNode;
    switch?: boolean;
};
export declare const Check: React.ForwardRefExoticComponent<Omit<React.InputHTMLAttributes<HTMLInputElement>, "type"> & {
    label: React.ReactNode;
    switch?: boolean;
} & React.RefAttributes<HTMLInputElement>>;
