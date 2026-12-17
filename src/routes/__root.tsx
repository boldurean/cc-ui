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
import { missingFileScript } from '@/lib/new-build';
import { getPreferences, systemThemeScript, themeClass } from '@/lib/preferences';
import textFont from '@fontsource-variable/inter-tight/files/inter-tight-latin-wght-normal.woff2?url';
import appCss from '@/styles/app.css?url';
import { cn } from 'cn';
import { shareMeta, siteDescription, siteMeta, siteName } from '@/lib/meta';
import { restFavicon, useFavicon, useNavigationBusy } from '@/components/docs/brand';

const rootApi = getRouteApi('__root__');

const RootComponent = () => {
  const { theme } = rootApi.useLoaderData();
  useFavicon(useNavigationBusy());
  useFollowSystemTheme(theme);
  // The home page is one plain surface. The ground around it, such as the scrollbar's gutter and the
  // bounce at the page's ends, takes the same color. Not html:has() in the CSS: that makes the
  // browser look at the whole page again after every change.
  const isHome = useLocation({ select: ({ pathname }) => pathname === '/' });
  const ground = isHome ? 'bg-background' : 'bg-canvas';

  return (
    <html lang="en" className={cn(ground, themeClass(theme))} suppressHydrationWarning>
      <head>
        <ScriptOnce>{missingFileScript}</ScriptOnce>
        {theme === 'system' ? <ScriptOnce>{systemThemeScript}</ScriptOnce> : null}
        <HeadContent />
      </head>
      {/* relative: dialog backdrops cover the screen on iOS 26 Safari. isolate: popups stay on top. */}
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
      // Asked for at once, not only after the stylesheet names it, so words show in it sooner.
      { rel: 'preload', as: 'font', type: 'font/woff2', href: textFont, crossOrigin: 'anonymous' },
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
