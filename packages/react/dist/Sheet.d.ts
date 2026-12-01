import * as React from 'react';
export type SheetProps = {
    open: boolean;
    onClose: () => void;
    title?: React.ReactNode;
    actions?: React.ReactNode;
    children?: React.ReactNode;
    className?: string;
    'aria-label'?: string;
};
/** Mobile bottom sheet: grabber, serif title, stacked full-width actions (primary first). */
export declare function Sheet({ open, onClose, title, actions, children, className, ...a }: SheetProps): React.JSX.Element | null;
/** Desktop modal: max 480px, actions right-aligned (Cancel ghost, then primary). */
export declare function Modal({ open, onClose, title, actions, children, className, ...a }: SheetProps): React.JSX.Element | null;
