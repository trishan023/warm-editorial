import * as React from 'react';
export type CardProps = React.HTMLAttributes<HTMLElement> & {
    variant?: 'default' | 'sunken' | 'accent';
    interactive?: boolean;
    eyebrow?: React.ReactNode;
    title?: React.ReactNode;
    footer?: React.ReactNode;
    as?: React.ElementType;
};
export declare function Card({ variant, interactive, eyebrow, title, footer, as: As, className, children, ...rest }: CardProps): React.JSX.Element;
