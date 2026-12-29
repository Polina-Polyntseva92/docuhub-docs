import { storage } from '../utils/helpers';

const THEME_STORAGE_KEY = 'docuhub_theme_v1';

export const initTheme = () => {
  const toggleBtn = document.querySelector('.theme-toggle');
  const iconEl = document.querySelector('.theme-toggle__icon');

  if (!toggleBtn || !iconEl) return;

  const prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
  let currentTheme =
    storage.get(THEME_STORAGE_KEY) || (prefersDark ? 'dark' : 'light');

  const applyTheme = (theme) => {
    document.documentElement.dataset.theme = theme;
    const isDark = theme === 'dark';
    iconEl.textContent = isDark ? '☀️' : '🌙';
    toggleBtn.setAttribute('aria-pressed', String(isDark));
  };

  applyTheme(currentTheme);

  toggleBtn.addEventListener('click', () => {
    currentTheme = currentTheme === 'dark' ? 'light' : 'dark';
    applyTheme(currentTheme);
    storage.set(THEME_STORAGE_KEY, currentTheme);
  });
};
