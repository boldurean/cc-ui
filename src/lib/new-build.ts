import type { AnyRouter } from '@tanstack/react-router';

// Every release gives our files new names. For a minute after it, a page and its files can come from
// two different releases: a page that was open before asks for a file that is gone, and a new page
// asks a server that does not have its files yet. Loading the page again sets both right, the second
// one maybe not at the first try.
const key = 'cc-ui-new-build';
const waits = [0, 3000, 8000, 20_000, 30_000];
const calmMs = 120_000;

type LoadNewBuild = (href: string, most?: number) => boolean;

declare global {
  interface Window {
    loadNewBuild?: LoadNewBuild;
  }
}

/** Runs in the head, as without our files nothing else can. It adds window.loadNewBuild, which loads
 *  a page again: at once, then after longer and longer waits. Each page counts its own tries, as the
 *  scenes in frames load at the same moment as the page around them. It says false when it has tried
 *  often enough, so a file that is missing for good never makes a page reload forever, and when there
 *  is no network. Whoever asks may want fewer tries than all of them. People who went on to another page in the meantime stay there. React puts the
 *  styles above this script, so it first looks whether they came, then listens for the rest while the
 *  page loads. */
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

/** Loads a page from the server instead of from the files we have. False when that did not help. */
export const loadNewBuild: LoadNewBuild = (href, most) =>
  window.loadNewBuild?.(href, most) ?? false;

// What Chrome, Firefox, Safari and Vite say when a file does not come.
const missingFile =
  /dynamically imported module|importing a module script failed|unable to preload css/i;

export const isMissingFile = (error: unknown) =>
  error instanceof Error && missingFile.test(error.message);

// What Chrome, Firefox and Safari say when the server gives no answer at all.
const noAnswer = /^(failed to fetch|networkerror when attempting.*|load failed.*)$/i;

/** Loading the page again would only take people to the browser's own page about the network. */
export const isNoAnswer = (error: unknown) =>
  error instanceof Error && noAnswer.test(error.message);

/** Runs when the files of the first page did not come. React would put an empty screen in place of
 *  the page. So it waits for good instead, and the page stays as the server sent it: people can read
 *  it and its links work, until the new one loads. */
export const keepServerPage = (error: unknown) => {
  reportError(error);
  loadNewBuild(window.location.href);
  return new Promise<never>(() => undefined);
};

/** A page that was open before the release. The page people asked for is loaded whole, with its new
 *  files. A link they only point at must not take them off the page they are reading: it waits for
 *  the click. */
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

  // Vite's own event: a file the page loads on demand is gone.
  window.addEventListener('vite:preloadError', handleOldBuild, { once: true });
};
