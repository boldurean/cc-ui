import type { Look } from '@/components/docs/brand-mark';
import { iconAt } from '@/lib/meta';

const still = { light: iconAt('favicon.svg'), dark: iconAt('favicon-dark.svg') };

export const tabIconScript = `document.head.append(Object.assign(document.createElement('link'), {
  rel: 'icon',
  type: 'image/svg+xml',
  href: document.documentElement.classList.contains('dark') ? '${still.dark}' : '${still.light}',
}))`;

export const showTabIcon = (icons: Record<Look, string> = still) => {
  const look = document.documentElement.classList.contains('dark') ? 'dark' : 'light';
  document
    .querySelector('link[rel="icon"][type="image/svg+xml"]')
    ?.setAttribute('href', icons[look]);
};
