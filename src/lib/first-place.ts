import type { AnyRouter } from '@tanstack/react-router';

const moves = new Set<string>();

export const hasMoved = () => typeof document === 'undefined' || moves.size > 0;

const rememberPlace = () => document.dispatchEvent(new Event('scroll'));
const markAlive = () => document.documentElement.setAttribute('data-alive', '');

export const keepFirstPlace = (router: AnyRouter) => {
  if (typeof document === 'undefined') return;
  router.subscribe('onBeforeNavigate', ({ toLocation }) => moves.add(toLocation.href));
  const stop = router.subscribe('onRendered', () => {
    stop();
    rememberPlace();
    markAlive();
  });
};
