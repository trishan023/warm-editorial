export type Theme = 'light' | 'dark' | 'system';
/** Set data-theme on <html>. 'system' removes the attribute so the OS setting wins. Persists to localStorage when `persist` is true. */
export function setTheme(theme: Theme, { persist = true }: { persist?: boolean } = {}) {
  if (typeof document === 'undefined') return;
  const root = document.documentElement;
  if (theme === 'system') delete root.dataset.theme; else root.dataset.theme = theme;
  if (persist) try { localStorage.setItem('we-theme', theme); } catch { /* private mode */ }
}
export function getTheme(): Theme {
  if (typeof document === 'undefined') return 'system';
  const t = document.documentElement.dataset.theme;
  return t === 'light' || t === 'dark' ? t : 'system';
}
/** Re-apply a theme saved by setTheme(). Call once on startup. */
export function restoreTheme() {
  try { const t = localStorage.getItem('we-theme') as Theme | null; if (t) setTheme(t, { persist: false }); } catch { /* ignore */ }
}
