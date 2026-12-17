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

type SearchState = { open: boolean; setOpen: (open: boolean) => void };

const SearchContext = createContext<SearchState>({ open: false, setOpen: () => undefined });

export const useSearch = () => use(SearchContext);

// Most people never open the search, so it loads when they reach for it: the pointer on the field,
// or ⌘ and Ctrl going down before the K.
const DocsSearchDialog = late(
  async () => (await import('@/components/docs/search')).DocsSearchDialog
);

export const prepareSearch = () => void DocsSearchDialog.ready();

const isSearchKey = (event: KeyboardEvent) =>
  event.key.toLowerCase() === 'k' && (event.metaKey || event.ctrlKey);

// ⌘K or Ctrl K opens search from anywhere on the site.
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
  // Stays once it is there, so it can close with its own motion.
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
};

// Paints the page at once, then saves the choice and reloads the root data, so the server
// renders the same class from now on.
export const useThemeChoice = () => {
  const router = useRouter();

  return async (theme: Theme) => {
    paint(theme);
    await saveTheme({ data: theme });
    await router.invalidate();
  };
};

// On System the server cannot know the device, so the page asks it after every render that
// rewrites the html class, and again whenever the device switches, at sunset for example.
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
