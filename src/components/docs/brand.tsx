import { Link, useRouterState } from '@tanstack/react-router';
import { useEffect } from 'react';
import { Logo } from '@/components/brand/logo';
import { loadingIcons } from '@/components/docs/brand-mark';
import { showTabIcon } from '@/lib/tab-icon';
import { useLoaderVisible } from '@/registry/default/ui/loader';

export const useNavigationBusy = () =>
  useLoaderVisible(useRouterState({ select: (state) => state.isLoading }));

const beatMs = 450;

export const useFavicon = (busy: boolean) => {
  useEffect(() => {
    const still = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (!busy || still) return undefined;

    const id = window.setInterval(() => {
      showTabIcon(loadingIcons.at(Math.floor(Date.now() / beatMs) % loadingIcons.length));
    }, beatMs);

    return () => {
      window.clearInterval(id);
      showTabIcon();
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
