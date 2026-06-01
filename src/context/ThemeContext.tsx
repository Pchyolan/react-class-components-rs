import {
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from 'react';

import {
  ThemeContext,
  type ThemeContextValue,
} from './theme-context';

type Theme = 'light' | 'dark';

interface ThemeProviderProperties {
  children: ReactNode;
}

export function ThemeProvider({
  children,
}: ThemeProviderProperties) {
  const [theme, setTheme] =
    useState<Theme>('light');

  useEffect(() => {
    document.documentElement.setAttribute(
      'data-theme',
      theme,
    );
  }, [theme]);

  const toggleTheme = () => {
    setTheme((previousTheme) =>
      previousTheme === 'light'
        ? 'dark'
        : 'light',
    );
  };

  const value = useMemo<ThemeContextValue>(
    () => ({
      theme,
      toggleTheme,
    }),
    [theme],
  );

  return (
    <ThemeContext.Provider value={value}>
      {children}
    </ThemeContext.Provider>
  );
}