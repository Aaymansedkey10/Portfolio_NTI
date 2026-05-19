/**
 * Theme module — dark/light toggle with localStorage persistence
 */

const STORAGE_KEY = 'portfolio-theme';

/** Apply theme class to document root */
export function applyTheme(theme) {
  const isDark = theme === 'dark';
  document.documentElement.classList.toggle('dark', isDark);
  localStorage.setItem(STORAGE_KEY, theme);

  const toggle = document.getElementById('theme-toggle');
  const iconDark = document.getElementById('theme-icon-dark');
  const iconLight = document.getElementById('theme-icon-light');

  if (toggle) toggle.setAttribute('aria-pressed', String(isDark));
  if (iconDark) iconDark.classList.toggle('hidden', !isDark);
  if (iconLight) iconLight.classList.toggle('hidden', isDark);
}

/** Read saved theme or system preference */
export function getPreferredTheme() {
  const saved = localStorage.getItem(STORAGE_KEY);
  if (saved === 'dark' || saved === 'light') return saved;
  return window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
}

/** Initialize theme before paint (called from inline script in head) */
export function initThemeEarly() {
  applyTheme(getPreferredTheme());
}

/** Bind theme toggle button */
export function initThemeToggle() {
  const toggle = document.getElementById('theme-toggle');
  if (!toggle) return;

  toggle.addEventListener('click', () => {
    const next = document.documentElement.classList.contains('dark') ? 'light' : 'dark';
    applyTheme(next);
  });
}
