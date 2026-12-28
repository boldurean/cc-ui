import type { AnyRouter } from '@tanstack/react-router';

const key = 'cc-ui-new-build';
const waits = [0, 3000, 8000, 20_000, 30_000];
const calmMs = 120_000;

type LoadNewBuild = (href: string, most?: number) => boolean;

declare global {
  interface Window {
    loadNewBuild?: LoadNewBuild;
  }
}

export const missingFileScript = `(() => {
const own = (url) => String(url || '').startsWith(location.origin + '/assets/');
const key = () => '${key} ' + location.pathname;
const last = () => JSON.parse(sessionStorage.getItem(key())) || { tries: 0, at: 0 };
const go = (href, from) => {
  window.loadNewBuild = load;
  if (location.href === href) return location.reload();
  if (location.href === from) location.assign(href);
};
const load = (href, most = ${waits.length}) => {
  if (!navigator.onLine) return false;
  try {
    const { tries, at } = last();
    const done = Date.now() - at > ${calmMs} ? 0 : tries;
    const wait = ${JSON.stringify(waits)}[done];
    if (wait === undefined || done >= most) return false;
    sessionStorage.setItem(key(), JSON.stringify({ tries: done + 1, at: Date.now() + wait }));
    window.loadNewBuild = () => true;
    setTimeout(go, wait, href, location.href);
    return true;
  } catch { return false }
};
window.loadNewBuild = load;
const again = () => window.loadNewBuild(location.href);
addEventListener('error', ({ target }) => {
  if (document.readyState !== 'complete' && target && own(target.src || target.href)) again();
}, true);
document.querySelectorAll('link[rel=stylesheet]').forEach((link) => own(link.href) && !link.sheet && again());
})()`;

export const loadNewBuild: LoadNewBuild = (href, most) =>
  window.loadNewBuild?.(href, most) ?? false;

const missingFile =
  /dynamically imported module|importing a module script failed|unable to preload css/i;

export const isMissingFile = (error: unknown) =>
  error instanceof Error && missingFile.test(error.message);

const noAnswer = /^(failed to fetch|networkerror when attempting.*|load failed.*)$/i;

export const isNoAnswer = (error: unknown) =>
  error instanceof Error && noAnswer.test(error.message);

export const keepServerPage = (error: unknown) => {
  reportError(error);
  loadNewBuild(window.location.href);
  return new Promise<never>(() => undefined);
};

export const followNewBuild = (router: AnyRouter) => {
  if (typeof window === 'undefined') return;

  const load = ({ href }: { href: string }) =>
    void loadNewBuild(new URL(href, window.location.origin).href);

  const handleOldBuild = () => {
    if (router.state.status === 'pending') return load(router.latestLocation);
    router.subscribe('onBeforeNavigate', ({ pathChanged, toLocation }) => {
      if (pathChanged) load(toLocation);
    });
  };

  window.addEventListener('vite:preloadError', handleOldBuild, { once: true });
};
