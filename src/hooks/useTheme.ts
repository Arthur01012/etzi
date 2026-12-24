import { useEffect, useState } from 'react';
import { siteConfig } from '../config/site';

export type ThemeMode = 'ink' | 'strawberry';

export function useTheme() {
  const [theme, setTheme] = useState<ThemeMode>(() => {
    const saved = localStorage.getItem(siteConfig.storageKeys.theme);
    return saved === 'strawberry' ? 'strawberry' : siteConfig.defaultTheme;
  });

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme);
    localStorage.setItem(siteConfig.storageKeys.theme, theme);

    const themeColor =
      theme === 'ink' ? siteConfig.themeColorDark : siteConfig.themeColorLight;
    let meta = document.querySelector<HTMLMetaElement>('meta[name="theme-color"][data-dynamic="true"]');
    if (!meta) {
      meta = document.createElement('meta');
      meta.name = 'theme-color';
      meta.setAttribute('data-dynamic', 'true');
      document.head.appendChild(meta);
    }
    meta.content = themeColor;
  }, [theme]);

  const toggleTheme = () => setTheme((prev) => (prev === 'ink' ? 'strawberry' : 'ink'));

  return { theme, setTheme, toggleTheme };
}
