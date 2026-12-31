import {
  createRootRoute,
  getRouteApi,
  HeadContent,
  Outlet,
  ScriptOnce,
  Scripts,
  useLocation,
} from '@tanstack/react-router';
import { SearchProvider, useFollowSystemTheme } from '@/components/docs/providers';
import { holdPressScript } from '@/lib/asleep';
import { missingFileScript } from '@/lib/new-build';
import { getPreferences, systemThemeScript, themeClass } from '@/lib/preferences';
import textFont from '@fontsource-variable/inter-tight/files/inter-tight-latin-wght-normal.woff2?url';
import appCss from '@/styles/app.css?url';
import { cn } from 'cn';
import { iconAt, shareMeta, siteDescription, siteMeta, siteName } from '@/lib/meta';
import { tabIconScript } from '@/lib/tab-icon';
import { useFavicon, useNavigationBusy } from '@/components/docs/brand';

const rootApi = getRouteApi('__root__');

const RootComponent = () => {
  const { theme } = rootApi.useLoaderData();
  useFavicon(useNavigationBusy());
  useFollowSystemTheme(theme);
  const isHome = useLocation({ select: ({ pathname }) => pathname === '/' });
  const ground = isHome ? 'bg-background' : 'bg-canvas';

  return (
    <html lang="en" className={themeClass(theme)} suppressHydrationWarning>
      <head>
        <ScriptOnce>{missingFileScript}</ScriptOnce>
        <ScriptOnce>{holdPressScript}</ScriptOnce>
        {theme === 'system' ? <ScriptOnce>{systemThemeScript}</ScriptOnce> : null}
        <ScriptOnce>{tabIconScript}</ScriptOnce>
        <HeadContent />
      </head>
      <body className={cn('relative flex min-h-screen flex-col font-sans antialiased', ground)}>
        <SearchProvider>
          <div className="isolate flex flex-1 flex-col">
            <Outlet />
          </div>
        </SearchProvider>
        <Scripts />
      </body>
    </html>
  );
};

export const Route = createRootRoute({
  head: () => ({
    meta: [
      { charSet: 'utf-8' },
      { name: 'viewport', content: 'width=device-width, initial-scale=1' },
      { name: 'theme-color', media: '(prefers-color-scheme: light)', content: '#f3f3f4' },
      { name: 'theme-color', media: '(prefers-color-scheme: dark)', content: '#0f0f11' },
      ...siteMeta,
      ...shareMeta({ title: siteName, description: siteDescription, path: '/' }),
    ],
    links: [
      { rel: 'preload', as: 'font', type: 'font/woff2', href: textFont, crossOrigin: 'anonymous' },
      { rel: 'stylesheet', href: appCss },
      { rel: 'icon', href: iconAt('favicon.ico'), sizes: '32x32' },
      { rel: 'apple-touch-icon', href: iconAt('apple-touch-icon.png') },
      { rel: 'manifest', href: '/site.webmanifest' },
    ],
  }),
  loader: () => getPreferences(),
  staleTime: Number.POSITIVE_INFINITY,
  component: RootComponent,
});
