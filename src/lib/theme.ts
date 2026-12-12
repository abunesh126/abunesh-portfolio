export type ThemeMode = 'auto' | 'dark' | 'light';
export const getSystemTheme = (): 'dark' | 'light' =>
  window.matchMedia('(prefers-color-scheme: light)').matches ? 'light' : 'dark';
export function applyTheme(mode: ThemeMode) {
  const resolved = mode === 'auto' ? getSystemTheme() : mode;
  document.documentElement.dataset.theme = resolved;
  document.documentElement.dataset.themeMode = mode;
}
