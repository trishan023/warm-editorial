export type Theme = 'light' | 'dark' | 'system';
/** Set data-theme on <html>. 'system' removes the attribute so the OS setting wins. Persists to localStorage when `persist` is true. */
export declare function setTheme(theme: Theme, { persist }?: {
    persist?: boolean;
}): void;
export declare function getTheme(): Theme;
/** Re-apply a theme saved by setTheme(). Call once on startup. */
export declare function restoreTheme(): void;
