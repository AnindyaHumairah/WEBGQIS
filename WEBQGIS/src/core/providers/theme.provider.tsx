'use client';

import { createContext, useCallback, useContext, useEffect, useState } from 'react';

import { getThemeCssVariables, themeConfig } from '@/configs/theme.config';

type Theme = 'light' | 'dark';

interface ThemeContextType {
  theme: Theme;
  toggleTheme: () => void;
}

const ThemeContext = createContext<ThemeContextType | undefined>(undefined);

export function ThemeProvider({ children }: { children: React.ReactNode }) {
  const [theme, setTheme] = useState<Theme>('light');
  const [mounted, setMounted] = useState(false);

  const applyTheme = useCallback((nextTheme: Theme) => {
    const root = document.documentElement;
    root.classList.toggle('dark', nextTheme === 'dark');
    Object.entries(getThemeCssVariables(themeConfig[nextTheme])).forEach(([name, value]) => {
      root.style.setProperty(name, value);
    });
  }, []);

  useEffect(() => {
    const storedTheme = localStorage.getItem('theme');
    const initialTheme: Theme = storedTheme === 'dark' ? 'dark' : 'light';
    applyTheme(initialTheme);
    setTheme(initialTheme);
    setMounted(true);
  }, [applyTheme]);

  const toggleTheme = () => {
    const newTheme = theme === 'light' ? 'dark' : 'light';
    setTheme(newTheme);
    applyTheme(newTheme);
    localStorage.setItem('theme', newTheme);
  };

  // Prevent hydration mismatch
  if (!mounted) {
    return null;
  }

  return <ThemeContext.Provider value={{ theme, toggleTheme }}>{children}</ThemeContext.Provider>;
}

export function useTheme() {
  const context = useContext(ThemeContext);
  if (context === undefined) {
    throw new Error('useTheme must be used within a ThemeProvider');
  }
  return context;
}
