import { register, init, getLocaleFromNavigator } from 'svelte-i18n';

register('en', () => import('./locales/en.json'));
register('vi', () => import('./locales/vi.json'));

init({
  fallbackLocale: 'vi',
  initialLocale: window.localStorage.getItem('theme-lang') || 'vi',
});
