/**
 * Theme module — dark/light toggle with localStorage persistence
 */

const STORAGE_KEY = 'portfolio-theme';

function applyTheme(isDark) {
  document.documentElement.classList.toggle('dark', isDark);
  const toggle = document.getElementById('theme-toggle');
  const iconDark = document.getElementById('theme-icon-dark');
  const iconLight = document.getElementById('theme-icon-light');

  if (toggle) {
    toggle.setAttribute('aria-pressed', String(isDark));
    toggle.setAttribute('aria-label', isDark ? 'Switch to light mode' : 'Switch to dark mode');
  }
  if (iconDark) iconDark.classList.toggle('hidden', !isDark);
  if (iconLight) iconLight.classList.toggle('hidden', isDark);
}

export function initTheme() {
  const stored = localStorage.getItem(STORAGE_KEY);
  const prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
  const isDark = stored === 'dark' || (!stored && document.documentElement.classList.contains('dark'));

  applyTheme(isDark);

  const toggle = document.getElementById('theme-toggle');
  if (!toggle) return;

  toggle.addEventListener('click', () => {
    const nextDark = !document.documentElement.classList.contains('dark');
    localStorage.setItem(STORAGE_KEY, nextDark ? 'dark' : 'light');
    applyTheme(nextDark);
  });
}
