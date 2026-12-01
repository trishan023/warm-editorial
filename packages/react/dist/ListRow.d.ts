import * as React from 'react';
export declare function List({ plain, className, ...p }: React.HTMLAttributes<HTMLUListElement> & {
    plain?: boolean;
}): React.JSX.Element;
export type ListRowProps = Omit<React.HTMLAttributes<HTMLElement>, 'title'> & {
    title: React.ReactNode;
    meta?: React.ReactNode;
    lead?: React.ReactNode;
    trail?: React.ReactNode;
    serif?: boolean;
    selected?: boolean;
    disabled?: boolean;
    chevron?: boolean;
    href?: string;
    as?: React.ElementType;
};
/** One row inside <List>. Renders <li><a|button|div class="we-row">. */
export declare function ListRow({ title, meta, lead, trail, serif, selected, disabled, chevron, href, as, className, onClick, ...rest }: ListRowProps): React.JSX.Element;
