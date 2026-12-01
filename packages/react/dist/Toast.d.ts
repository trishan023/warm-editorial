import * as React from 'react';
export type ToastVariant = 'neutral' | 'success' | 'error' | 'loading';
export type ToastOptions = {
    message: React.ReactNode;
    variant?: ToastVariant;
    action?: {
        label: string;
        onClick: () => void;
    };
    duration?: number;
    onDismiss?: () => void;
};
export declare const TOAST_DURATION = 4000;
/** Spec: auto-dismiss after 4s, not while focused (or hovered); errors never auto-dismiss; loading stays until updated. */
export declare const toastAutoDismisses: (variant?: ToastVariant, duration?: number) => boolean;
type Api = {
    show: (o: ToastOptions) => number;
    update: (id: number, o: Partial<ToastOptions>) => void;
    dismiss: (id: number) => void;
};
export declare function useToast(): Api;
/** Renders the .we-toast-region. Pass noTabbar on screens without a bottom tab bar.
 *  While any toast shows, <body> gets the `has-toast` class so screens can add bottom padding (spec: content must scroll clear). */
export declare function ToastProvider({ children, noTabbar }: {
    children: React.ReactNode;
    noTabbar?: boolean;
}): React.JSX.Element;
/** A single toast. Use it standalone (pass onClose) or via useToast().show(). */
export declare function Toast({ message, variant, action, duration, onClose, className }: ToastOptions & {
    onClose?: () => void;
    className?: string;
}): React.JSX.Element;
export {};
