import { createServerFn } from '@tanstack/react-start';
import { getCookie, setCookie } from '@tanstack/react-start/server';

export const themes = ['light', 'dark', 'system'] as const;
export type Theme = (typeof themes)[number];

const cookieName = 'theme';
const oneYear = 60 * 60 * 24 * 365;

export const toTheme = (value: unknown): Theme =>
  themes.find((theme) => theme === value) ?? 'system';

const classes: Record<Theme, string | undefined> = {
  light: 'light',
  dark: 'dark',
  system: undefined,
};

export const themeClass = (theme: Theme) => classes[theme];

export const showsDark = (theme: Theme, systemDark: boolean) =>
  theme === 'dark' || (theme === 'system' && systemDark);

export const systemThemeScript =
  "if(matchMedia('(prefers-color-scheme: dark)').matches)document.documentElement.classList.add('dark')";

const sidebarCookie = 'sidebar_state';

export const toSidebarOpen = (value: unknown) => value !== 'false';

export const getPreferences = createServerFn({ method: 'GET' }).handler(() => ({
  theme: toTheme(getCookie(cookieName)),
  sidebarOpen: toSidebarOpen(getCookie(sidebarCookie)),
}));

export const saveTheme = createServerFn({ method: 'POST' })
  .validator(toTheme)
  .handler(({ data }) => {
    setCookie(cookieName, data, { path: '/', maxAge: oneYear, sameSite: 'lax' });
    return data;
  });
