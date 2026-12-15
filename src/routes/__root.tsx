import {
  createRootRoute,
  getRouteApi,
  HeadContent,
  Outlet,
  ScriptOnce,
  Scripts,
} from '@tanstack/react-router';
import { SearchProvider, useFollowSystemTheme } from '@/components/docs/providers';
import { missingFileScript } from '@/lib/new-build';
import { getPreferences, systemThemeScript, themeClass } from '@/lib/preferences';
import appCss from '@/styles/app.css?url';
import { cn } from 'cn';
import { shareMeta, siteDescription, siteMeta, siteName } from '@/lib/meta';
import { restFavicon, useFavicon, useNavigationBusy } from '@/components/docs/brand';

const fontsUrl =
  'https://fonts.googleapis.com/css2?family=Inter+Tight:wght@400;500;600;700&family=JetBrains+Mono:wght@400;500&display=swap';

const rootApi = getRouteApi('__root__');

const RootComponent = () => {
  const { theme } = rootApi.useLoaderData();
  useFavicon(useNavigationBusy());
  useFollowSystemTheme(theme);

  return (
    <html lang="en" className={cn('bg-canvas', themeClass(theme))} suppressHydrationWarning>
      <head>
        <ScriptOnce>{missingFileScript}</ScriptOnce>
        {theme === 'system' ? <ScriptOnce>{systemThemeScript}</ScriptOnce> : null}
        <HeadContent />
      </head>
      {/* relative: dialog backdrops cover the screen on iOS 26 Safari. isolate: popups stay on top. */}
      <body className="relative flex min-h-screen flex-col bg-canvas font-sans antialiased">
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
      { rel: 'preconnect', href: 'https://fonts.googleapis.com' },
      { rel: 'preconnect', href: 'https://fonts.gstatic.com', crossOrigin: 'anonymous' },
      { rel: 'stylesheet', href: fontsUrl },
      { rel: 'stylesheet', href: appCss },
      { rel: 'icon', href: '/favicon.ico', sizes: '32x32' },
      { rel: 'icon', type: 'image/svg+xml', href: restFavicon },
      { rel: 'apple-touch-icon', href: '/apple-touch-icon.png' },
      { rel: 'manifest', href: '/site.webmanifest' },
    ],
  }),
  // Preferences only change when a switch saves them and invalidates the router.
  loader: () => getPreferences(),
  staleTime: Number.POSITIVE_INFINITY,
  component: RootComponent,
});
