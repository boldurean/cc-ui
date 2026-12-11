import { useRouterState } from '@tanstack/react-router';
import { type CSSProperties, useEffect, useSyncExternalStore } from 'react';
import {
  faviconHref,
  loadingFrames,
  markDots,
  type MarkTheme,
  restOpacity,
} from '@/components/docs/brand-mark';
import { dotTiming, loaderRhythms, seedFrom, useLoaderVisible } from '@/registry/default/ui/loader';
import { cn } from 'cn';

// True while a route loads, shown only after 300 ms and kept for at least 500 ms, as the loader is.
export const useNavigationBusy = () =>
  useLoaderVisible(useRouterState({ select: (state) => state.isLoading }));

const seed = seedFrom('cc-ui-mark');

const dotStyle = (index: number) => {
  const { cycle, delay } = dotTiming(seed, index, loaderRhythms.compact);
  return { '--dot-cycle': `${cycle}ms`, '--dot-delay': `${delay}ms` } as CSSProperties;
};

// The mark in the page: ink tile and dots from the theme tokens, so it turns over in dark mode.
// While a page loads, its dots shimmer with the compact loader's rhythm.
export const BrandMark = ({ busy = false, className }: { busy?: boolean; className?: string }) => (
  <svg aria-hidden="true" viewBox="0 0 32 32" className={cn('shrink-0', className)}>
    <rect width="32" height="32" rx="8" className="fill-foreground" />
    {markDots.map(({ key, x, y }, index) => (
      <circle
        key={key}
        cx={x}
        cy={y}
        r="2.5"
        fillOpacity={busy ? 1 : restOpacity.at(index)}
        style={busy ? dotStyle(index) : undefined}
        className={cn(
          'fill-background',
          busy && 'animate-loader-dot-compact motion-reduce:animate-loader-dot-reduced'
        )}
      />
    ))}
  </svg>
);

const frameMs = 140;

// The still icon is a file, public/favicon.svg, so crawlers and bookmarks can fetch it. A test keeps
// it equal to markSvg(restOpacity). Once the page runs, the icon follows the page's own theme.
export const restFavicon = '/favicon.svg';

// The theme the page shows right now, read from the html class, which the theme switch and the
// device both change. The server cannot know it, so it says 'auto'.
const watchHtmlClass = (onChange: () => void) => {
  const observer = new MutationObserver(onChange);
  observer.observe(document.documentElement, { attributes: true, attributeFilter: ['class'] });
  return () => observer.disconnect();
};

const pageTheme = (): MarkTheme =>
  document.documentElement.classList.contains('dark') ? 'dark' : 'light';

const usePageTheme = () => useSyncExternalStore(watchHtmlClass, pageTheme, (): MarkTheme => 'auto');

// The tab icon matches the page: a dark tile on light pages, a light tile on dark ones. While a
// page loads it shimmers, a new frame every 140 ms, then rests. Browsers do not play an animated
// icon on their own, so the frames are swapped here. People who ask for less motion keep it still.
export const useFavicon = (busy: boolean) => {
  const theme = usePageTheme();

  useEffect(() => {
    const link = document.querySelector<HTMLLinkElement>('link[rel="icon"][type="image/svg+xml"]');
    if (!link) return undefined;
    const rest = faviconHref(restOpacity, theme);
    link.href = rest;

    const still = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (!busy || still) return undefined;

    const frames = loadingFrames.map((frame) => faviconHref(frame, theme));
    const id = window.setInterval(() => {
      link.href = frames.at(Math.floor(Date.now() / frameMs) % frames.length) ?? rest;
    }, frameMs);

    return () => {
      window.clearInterval(id);
      link.href = rest;
    };
  }, [busy, theme]);
};
