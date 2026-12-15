import type { AnyRouter } from '@tanstack/react-router';

// Every release gives our files new names and takes the old ones away. A page that opened at that
// moment, or was open before it, then asks for a file that is gone. The new page has the new names,
// so one reload sets it right.
const key = 'cc-ui-reloaded-at';
const pauseMs = 10_000;

/** One reload per pause, so a file that is missing for good never makes the page reload forever. */
export const mayReload = (last: string | null, now: number) => now - Number(last ?? 0) > pauseMs;

// Loads a page from the server instead of from the files we have. Assigning the address we are at
// would only jump to its #part, so that one reloads.
const loadOnce = (href: string) => {
  if (!mayReload(sessionStorage.getItem(key), Date.now())) return;
  sessionStorage.setItem(key, String(Date.now()));
  if (href === window.location.href) return window.location.reload();
  window.location.assign(href);
};

/** Runs in the head, as without our files nothing else can. React puts the styles above it, so it
 *  first looks whether they came, then listens for the rest while the page loads. Later a link to
 *  preload fails here too, and the router below takes care of it. */
export const missingFileScript = `(function(){
var own=function(u){return String(u||'').indexOf(location.origin+'/assets/')===0};
var again=function(){try{var n=Date.now();if(n-Number(sessionStorage.getItem('${key}')||0)<=${pauseMs})return;sessionStorage.setItem('${key}',String(n));location.reload()}catch(_){}};
addEventListener('error',function(e){var f=e.target;if(document.readyState!=='complete'&&f&&own(f.src||f.href))again()},true);
document.querySelectorAll('link[rel=stylesheet]').forEach(function(l){if(own(l.href)&&!l.sheet)again()})
})()`;

/** A page that was open before the release. The page people asked for is loaded whole, with its new
 *  files. A link they only point at must not take them off the page they are reading: it waits for
 *  the click. */
export const followNewBuild = (router: AnyRouter) => {
  if (typeof window === 'undefined') return;

  const load = ({ href }: { href: string }) => loadOnce(new URL(href, window.location.origin).href);

  const handleOldBuild = () => {
    if (router.state.status === 'pending') return load(router.latestLocation);
    router.subscribe('onBeforeNavigate', ({ pathChanged, toLocation }) => {
      if (pathChanged) load(toLocation);
    });
  };

  // Vite's own event: a file the page loads on demand is gone.
  window.addEventListener('vite:preloadError', handleOldBuild, { once: true });
};
