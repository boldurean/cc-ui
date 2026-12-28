'use client';

import { useCallback, useSyncExternalStore } from 'react';

export const breakpoints = {
  '2xl': 96,
  '3xl': 100,
  '4xl': 125,
  lg: 64,
  md: 48,
  sm: 40,
  xl: 80,
} as const;

type Breakpoint = keyof typeof breakpoints;

type BreakpointQuery = Breakpoint | `max-${Breakpoint}` | `${Breakpoint}:max-${Breakpoint}`;

const widthOf = (value: Breakpoint | number) =>
  typeof value === 'number' ? `${value}px` : `${breakpoints[value]}rem`;

const from = (value: Breakpoint | number) => `(width >= ${widthOf(value)})`;
const below = (value: Breakpoint | number) => `(width < ${widthOf(value)})`;

const isBreakpoint = (word: string): word is Breakpoint => word in breakpoints;

const partOf = (word: string) => {
  const name = word.replace(/^max-/, '');
  if (!isBreakpoint(name)) return [];
  return [word === name ? from(name) : below(name)];
};

const partsOf = ({ min, max, pointer }: MediaQueryInput) => [
  ...(min === undefined ? [] : [from(min)]),
  ...(max === undefined ? [] : [below(max)]),
  ...(pointer === undefined ? [] : [`(pointer: ${pointer})`]),
];

const everyScreen = '(width >= 0px)';

export const parseQuery = (query: BreakpointQuery | MediaQueryInput | (string & {})) => {
  if (typeof query !== 'string') return partsOf(query).join(' and ') || everyScreen;
  if (query.startsWith('(')) return query;
  return query.split(':').flatMap(partOf).join(' and ') || query;
};

function getServerSnapshot(): boolean {
  return false;
}

export type MediaQueryInput = {
  min?: Breakpoint | number;
  max?: Breakpoint | number;
  pointer?: 'coarse' | 'fine';
};

export function useMediaQuery(query: BreakpointQuery | MediaQueryInput | (string & {})): boolean {
  const mediaQuery = parseQuery(query);

  const subscribe = useCallback(
    (callback: () => void) => {
      if (typeof window === 'undefined') return () => {};
      const mql = window.matchMedia(mediaQuery);
      mql.addEventListener('change', callback);
      return () => mql.removeEventListener('change', callback);
    },
    [mediaQuery]
  );

  const getSnapshot = useCallback(() => {
    if (typeof window === 'undefined') return false;
    return window.matchMedia(mediaQuery).matches;
  }, [mediaQuery]);

  return useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot);
}

export function useIsMobile(): boolean {
  return useMediaQuery('max-md');
}
