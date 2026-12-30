'use client';

import { createContext, type ReactNode, use, useEffect, useState } from 'react';

const themes = ['system', 'light', 'dark'] as const;

export type Theme = (typeof themes)[number];

const storageKey = 'theme';
const darkQuery = '(prefers-color-scheme: dark)';

const savedTheme = (): Theme => {
  const saved = localStorage.getItem(storageKey);
  return themes.find((theme) => theme === saved) ?? 'system';
};

const paint = (theme: Theme) => {
  const isDark = theme === 'dark' || (theme === 'system' && matchMedia(darkQuery).matches);
  document.documentElement.classList.toggle('dark', isDark);
};

type ThemeChoice = { theme: Theme; setTheme: (theme: Theme) => void };

const ThemeContext = createContext<ThemeChoice | null>(null);

export const ThemeProvider = ({ children }: { children: ReactNode }) => {
  const [theme, setChosen] = useState(savedTheme);

  useEffect(() => {
    const system = matchMedia(darkQuery);
    const follow = () => paint(theme);
    follow();
    system.addEventListener('change', follow);
    return () => system.removeEventListener('change', follow);
  }, [theme]);

  useEffect(() => {
    const followOtherTabs = ({ key }: StorageEvent) => {
      if (key === storageKey) setChosen(savedTheme());
    };
    window.addEventListener('storage', followOtherTabs);
    return () => window.removeEventListener('storage', followOtherTabs);
  }, []);

  const setTheme = (next: Theme) => {
    localStorage.setItem(storageKey, next);
    setChosen(next);
  };

  return <ThemeContext value={{ theme, setTheme }}>{children}</ThemeContext>;
};

export const useTheme = () => {
  const choice = use(ThemeContext);
  if (choice === null) throw new Error('useTheme needs a ThemeProvider around it');
  return choice;
};
