import * as React from 'react';
export type TopBarProps = React.HTMLAttributes<HTMLElement> & {
    title?: React.ReactNode;
    wordmark?: React.ReactNode;
    leading?: React.ReactNode;
    actions?: React.ReactNode;
    scrolled?: boolean;
};
export declare function TopBar({ title, wordmark, leading, actions, scrolled, className, ...rest }: TopBarProps): React.JSX.Element;
/** `unread` shows the clay dot on the icon; give `unreadLabel` (e.g. "Notes, 2 unread") so screen readers hear it. */
export type Tab = {
    key: string;
    label: React.ReactNode;
    icon?: React.ReactNode;
    href?: string;
    onClick?: () => void;
    unread?: boolean;
    unreadLabel?: string;
};
export declare function TabBar({ tabs, current, className, ...rest }: React.HTMLAttributes<HTMLElement> & {
    tabs: Tab[];
    current: string;
}): React.JSX.Element;
export type SideNavItem = {
    key: string;
    label: React.ReactNode;
    icon?: React.ReactNode;
    href?: string;
    onClick?: () => void;
} | {
    section: React.ReactNode;
};
export declare function SideNav({ items, current, className, ...rest }: React.HTMLAttributes<HTMLElement> & {
    items: SideNavItem[];
    current?: string;
}): React.JSX.Element;
export declare function Segmented<T extends string>({ options, value, onChange, label, className }: {
    options: {
        value: T;
        label: React.ReactNode;
    }[];
    value: T;
    onChange: (v: T) => void;
    label?: string;
    className?: string;
}): React.JSX.Element;
export declare function Chip({ pressed, className, ...p }: React.ButtonHTMLAttributes<HTMLButtonElement> & {
    pressed?: boolean;
}): React.JSX.Element;
