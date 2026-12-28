import { type ComponentType, createElement, use } from 'react';
import { once } from '@/lib/once';

export const late = <Props extends object>(load: () => Promise<ComponentType<Props>>) => {
  const file = once(load);
  const Late = (props: Props) => createElement(use(file('')), props);
  return Object.assign(Late, { ready: () => file('') });
};
