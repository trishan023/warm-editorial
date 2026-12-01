import * as React from 'react';
export type BadgeProps = React.HTMLAttributes<HTMLSpanElement> & {
    variant?: 'neutral' | 'accent' | 'success' | 'warning' | 'error' | 'info' | 'outline';
    dot?: boolean;
};
export declare function Badge({ variant, dot, className, children, ...p }: BadgeProps): React.JSX.Element;
export declare function Alert({ variant, icon, className, children, ...p }: React.HTMLAttributes<HTMLDivElement> & {
    variant?: 'info' | 'success' | 'warning' | 'error';
    icon?: React.ReactNode;
}): React.JSX.Element;
export declare function Spinner({ large, className }: {
    large?: boolean;
    className?: string;
}): React.JSX.Element;
export declare function Skeleton({ className, ...p }: React.HTMLAttributes<HTMLDivElement>): React.JSX.Element;
export declare function Progress({ value, className, label }: {
    value: number;
    className?: string;
    label?: string;
}): React.JSX.Element;
export declare function Avatar({ small, className, ...p }: React.HTMLAttributes<HTMLSpanElement> & {
    small?: boolean;
}): React.JSX.Element;
export type StateProps = {
    kind?: 'empty' | 'error' | 'success' | 'loading';
    art?: React.ReactNode;
    icon?: React.ReactNode;
    title: React.ReactNode;
    body?: React.ReactNode;
    actions?: React.ReactNode;
    className?: string;
};
/** Empty / error / success / loading state block. */
export declare function State({ kind, art, icon, title, body, actions, className }: StateProps): React.JSX.Element;
