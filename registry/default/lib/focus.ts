import type { FocusEvent } from 'react';

/** For `onFocus` of a box that scrolls. A browser leaves a control where it is as long as a part of it
 *  is in view, so people would come to half a tab with half a ring. This moves the whole of it in.
 *  Under a press nothing moves, or the control would run away from the finger. */
export const bringIntoView = ({ currentTarget, target }: FocusEvent<HTMLElement>) => {
  const isInside = target !== currentTarget && currentTarget.contains(target);
  if (!isInside || !target.matches(':focus-visible') || target.matches(':active')) return;
  target.scrollIntoView({ block: 'nearest', inline: 'nearest' });
};
