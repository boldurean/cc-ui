import { type RefObject, useLayoutEffect } from 'react';

export type Seen = { height: number; inView: boolean };
type Visit = { picked?: string; pieces: Readonly<Record<string, Seen>> };

const firstVisit: Visit = { pieces: {} };
const visits = new Map<'last', Visit>();

export const lastVisit = () => visits.get('last') ?? firstVisit;

const seenOf = (piece: HTMLElement): Seen => {
  const { bottom, height, top } = piece.getBoundingClientRect();
  return { height, inView: bottom > 0 && top < window.innerHeight };
};

const piecesOn = (page: HTMLElement) =>
  [...page.querySelectorAll<HTMLElement>('[data-piece]')].flatMap((piece) =>
    piece.offsetHeight > 0 ? [[piece.dataset.piece ?? '', seenOf(piece)] as const] : []
  );

export const useRememberVisit = (page: RefObject<HTMLElement | null>, picked: string) =>
  useLayoutEffect(() => {
    const element = page.current;
    return () => {
      if (element) visits.set('last', { picked, pieces: Object.fromEntries(piecesOn(element)) });
    };
  }, [page, picked]);
