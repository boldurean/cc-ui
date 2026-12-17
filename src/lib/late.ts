import { type ComponentType, createElement, use } from 'react';
import { once } from '@/lib/once';

/** A component in a file of its own, so only a page that shows it loads it. `ready` starts that
 *  early, so it is there when people need it. */
export const late = <Props extends object>(load: () => Promise<ComponentType<Props>>) => {
  const file = once(load);
  const Late = (props: Props) => createElement(use(file('')), props);
  return Object.assign(Late, { ready: () => file('') });
};
