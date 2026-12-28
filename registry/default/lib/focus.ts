import type { FocusEvent } from 'react';

export const bringIntoView = ({ currentTarget, target }: FocusEvent<HTMLElement>) => {
  const isInside = target !== currentTarget && currentTarget.contains(target);
  if (!isInside || !target.matches(':focus-visible') || target.matches(':active')) return;
  target.scrollIntoView({ block: 'nearest', inline: 'nearest' });
};
