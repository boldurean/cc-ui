import type { AnyRouter } from '@tanstack/react-router';

const moves = new Set<string>();

export const hasMoved = () => typeof document === 'undefined' || moves.size > 0;

const rememberPlace = () => document.dispatchEvent(new Event('scroll'));

const isSeen = (element: Element | null) =>
  element !== null && getComputedStyle(element).opacity !== '0';

const timeToLeave = 1700;
const markAlive = (moment: 'now' | '') =>
  document.documentElement.setAttribute('data-alive', moment);
const comeAlive = () => {
  markAlive(isSeen(document.querySelector('[data-slot=page-start]')) ? 'now' : '');
  setTimeout(markAlive, timeToLeave, '');
};

export const followPageStart = (router: AnyRouter) => {
  if (typeof document === 'undefined') return;
  router.subscribe('onBeforeNavigate', ({ toLocation }) => moves.add(toLocation.href));
  const stop = router.subscribe('onRendered', () => {
    stop();
    rememberPlace();
    setTimeout(comeAlive);
  });
};
