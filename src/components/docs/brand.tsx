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

export const useNavigationBusy = () =>
  useLoaderVisible(useRouterState({ select: (state) => state.isLoading }));

const seed = seedFrom('cc-ui-mark');

const dotStyle = (index: number) => {
  const { cycle, delay } = dotTiming(seed, index, loaderRhythms.compact);
  return { '--dot-cycle': `${cycle}ms`, '--dot-delay': `${delay}ms` } as CSSProperties;
};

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

export const restFavicon = '/favicon.svg';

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
