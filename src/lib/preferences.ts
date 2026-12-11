import { createServerFn } from '@tanstack/react-start';
import { getCookie, setCookie } from '@tanstack/react-start/server';

// Preferences the server needs before it renders: the theme and whether the sidebar is open.
// Light, dark or whatever the system says. The choice lives in a cookie, so the server renders
// the right class into <html> and the page never flashes the other theme.
export const themes = ['light', 'dark', 'system'] as const;
export type Theme = (typeof themes)[number];

const cookieName = 'theme';
const oneYear = 60 * 60 * 24 * 365;

// The barrier: a cookie is user input, so only our own three values get through.
export const toTheme = (value: unknown): Theme =>
  themes.find((theme) => theme === value) ?? 'system';

const classes: Record<Theme, string | undefined> = {
  light: 'light',
  dark: 'dark',
  system: undefined,
};

export const themeClass = (theme: Theme) => classes[theme];

// Whether the page shows dark: a pinned choice wins, System asks the device.
export const showsDark = (theme: Theme, systemDark: boolean) =>
  theme === 'dark' || (theme === 'system' && systemDark);

// For 'system' only: runs before the first paint and asks the OS, which the server cannot see.
export const systemThemeScript =
  "if(matchMedia('(prefers-color-scheme: dark)').matches)document.documentElement.classList.add('dark')";

// The sidebar writes its own cookie (sidebar_state), so the server can render it open or
// closed from the first byte. Anything but 'false' means open.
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
