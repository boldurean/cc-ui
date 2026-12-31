import { CatchBoundary, useRouter } from '@tanstack/react-router';
import {
  createContext,
  type ReactNode,
  Suspense,
  use,
  useEffect,
  useLayoutEffect,
  useState,
} from 'react';
import { PartError } from '@/components/page-notices';
import { late } from '@/lib/late';
import { saveTheme, showsDark, type Theme } from '@/lib/preferences';
import { showTabIcon } from '@/lib/tab-icon';

type SearchState = { open: boolean; setOpen: (open: boolean) => void };

const SearchContext = createContext<SearchState>({ open: false, setOpen: () => undefined });

export const useSearch = () => use(SearchContext);

const wakeSearchIndex = () => fetch('/api/search?query=a').catch(() => undefined);

const DocsSearchDialog = late(async () => {
  void wakeSearchIndex();
  return (await import('@/components/docs/search')).DocsSearchDialog;
});

export const prepareSearch = () => void DocsSearchDialog.ready();

const isSearchKey = (event: KeyboardEvent) =>
  event.key.toLowerCase() === 'k' && (event.metaKey || event.ctrlKey);

const useSearchHotkey = (setOpen: (open: boolean) => void) =>
  useEffect(() => {
    const onKey = (event: KeyboardEvent) => {
      if (event.key === 'Meta' || event.key === 'Control') prepareSearch();
      if (!isSearchKey(event)) return;
      event.preventDefault();
      setOpen(true);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [setOpen]);

export const SearchProvider = ({ children }: { children: ReactNode }) => {
  const [open, setOpen] = useState(false);
  const [wanted, setWanted] = useState(false);
  if (open && !wanted) setWanted(true);
  useSearchHotkey(setOpen);

  return (
    <SearchContext value={{ open, setOpen }}>
      {children}
      <CatchBoundary getResetKey={() => 'search'} errorComponent={PartError}>
        <Suspense>
          {wanted ? <DocsSearchDialog open={open} onOpenChange={setOpen} /> : null}
        </Suspense>
      </CatchBoundary>
    </SearchContext>
  );
};

const darkQuery = '(prefers-color-scheme: dark)';

const paint = (theme: Theme) => {
  const root = document.documentElement;
  root.classList.toggle('dark', showsDark(theme, window.matchMedia(darkQuery).matches));
  root.classList.toggle('light', theme === 'light');
  showTabIcon();
};

export const useThemeChoice = () => {
  const router = useRouter();

  return async (theme: Theme) => {
    paint(theme);
    await saveTheme({ data: theme });
    await router.invalidate();
  };
};

export const useFollowSystemTheme = (theme: Theme) => {
  useLayoutEffect(() => {
    if (theme !== 'system') return undefined;
    const query = window.matchMedia(darkQuery);
    const follow = () => paint('system');
    follow();
    query.addEventListener('change', follow);
    return () => query.removeEventListener('change', follow);
  }, [theme]);
};
