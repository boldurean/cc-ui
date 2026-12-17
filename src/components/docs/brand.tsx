import { Link, useRouterState } from '@tanstack/react-router';
import { type CSSProperties, useEffect } from 'react';
import {
  dotRadius,
  faviconHref,
  loadingFrames,
  markDots,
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

// The mark in the page: white dots on the Cobalt tile of the glass mark, flat, as glass does not read
// at this size. While a page loads, its dots shimmer with the compact loader's rhythm.
export const BrandMark = ({ busy = false, className }: { busy?: boolean; className?: string }) => (
  <span
    aria-hidden="true"
    className={cn(
      'shrink-0 rounded-[25%] bg-linear-to-b from-blueprint-top to-blueprint-bottom inset-ring inset-ring-white/16',
      className
    )}
  >
    <svg viewBox="0 0 32 32" className="size-full">
      {markDots.map(({ key, x, y }, index) => (
        <circle
          key={key}
          cx={x}
          cy={y}
          r={dotRadius}
          fillOpacity={busy ? 1 : restOpacity.at(index)}
          style={busy ? dotStyle(index) : undefined}
          className={cn(
            'fill-white',
            busy && 'animate-loader-dot-compact motion-reduce:animate-loader-dot-reduced'
          )}
        />
      ))}
    </svg>
  </span>
);

const frameMs = 140;

// The still icon is a file, public/favicon.svg, so crawlers and bookmarks can fetch it. A test keeps
// it equal to markSvg(restOpacity).
export const restFavicon = '/favicon.svg';

// While a page loads the tab icon shimmers, a new frame every 140 ms, then rests. Browsers do not
// play an animated icon on their own, so the frames are swapped here. People who ask for less motion
// keep it still.
export const useFavicon = (busy: boolean) => {
  useEffect(() => {
    const link = document.querySelector<HTMLLinkElement>('link[rel="icon"][type="image/svg+xml"]');
    const still = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (!link || !busy || still) return undefined;

    const frames = loadingFrames.map((frame) => faviconHref(frame));
    const id = window.setInterval(() => {
      link.href = frames.at(Math.floor(Date.now() / frameMs) % frames.length) ?? restFavicon;
    }, frameMs);

    return () => {
      window.clearInterval(id);
      link.href = restFavicon;
    };
  }, [busy]);
};

export const Brand = () => {
  const busy = useNavigationBusy();

  return (
    <Link to="/" className="flex h-9 items-center gap-2.5 px-2.5">
      <BrandMark busy={busy} className="size-7" />
      <span className="text-[17px] leading-[22px] font-semibold text-foreground">CC UI</span>
    </Link>
  );
};
