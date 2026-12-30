import { Link, useRouterState } from '@tanstack/react-router';
import { useEffect } from 'react';
import { Logo } from '@/components/brand/logo';
import { loadingIcons } from '@/components/docs/brand-mark';
import { iconAt } from '@/lib/meta';
import { useLoaderVisible } from '@/registry/default/ui/loader';

export const useNavigationBusy = () =>
  useLoaderVisible(useRouterState({ select: (state) => state.isLoading }));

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
      <Logo busy={busy} className="size-7 shrink-0" />
      <span className="text-[17px] leading-[22px] font-semibold text-foreground">CC UI</span>
    </Link>
  );
};
