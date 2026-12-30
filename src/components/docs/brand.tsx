import { Link, useRouterState } from '@tanstack/react-router';
import { type ComponentProps, type CSSProperties, useEffect } from 'react';
import { type Light, lights, loadingIcons, places } from '@/components/docs/brand-mark';
import { iconAt } from '@/lib/meta';
import { useLoaderVisible } from '@/registry/default/ui/loader';
import { cn } from 'cn';

export const useNavigationBusy = () =>
  useLoaderVisible(useRouterState({ select: (state) => state.isLoading }));

const edge = 2.5;
const pitch = 6;

const Square = ({
  x,
  y,
  ...props
}: Omit<ComponentProps<'rect'>, 'x' | 'y'> & Pick<Light, 'x' | 'y'>) => (
  <rect x={edge + x * pitch} y={edge + y * pitch} width={5} height={5} rx={1.25} {...props} />
);

const stepOf = ({ step: [right, down] }: Light) =>
  ({ '--step': `${right * pitch}px ${down * pitch}px` }) as CSSProperties;

export const BrandMark = ({ busy = false, className }: { busy?: boolean; className?: string }) => (
  <span aria-hidden="true" className={cn('shrink-0 rounded-[26%] bg-cobalt-800', className)}>
    <svg viewBox="0 0 28 28" className="size-full">
      {places.map(({ x, y }) => (
        <Square key={`${x}-${y}`} x={x} y={y} className="fill-white/13" />
      ))}
      {lights.map((light) => (
        <Square
          key={light.part}
          x={light.x}
          y={light.y}
          style={stepOf(light)}
          className={cn(
            light.part === 'button' ? 'fill-ember-400' : 'fill-white',
            busy && 'motion-safe:animate-mark-step motion-reduce:animate-pulse'
          )}
        />
      ))}
    </svg>
  </span>
);

const beatMs = 450;

export const restFavicon = iconAt('favicon.svg');

export const useFavicon = (busy: boolean) => {
  useEffect(() => {
    const link = document.querySelector<HTMLLinkElement>('link[rel="icon"][type="image/svg+xml"]');
    const still = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (!link || !busy || still) return undefined;

    const id = window.setInterval(() => {
      link.href =
        loadingIcons.at(Math.floor(Date.now() / beatMs) % loadingIcons.length) ?? restFavicon;
    }, beatMs);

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
