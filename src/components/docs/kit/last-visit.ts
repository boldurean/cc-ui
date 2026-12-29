import { type RefObject, useLayoutEffect } from 'react';

type Look = { height: number; inView: boolean };

const looks = new Map<string, Look>();

export const lastLook = (box: string) => looks.get(box);

const lookOf = (box: HTMLElement): Look => {
  const { bottom, height, top } = box.getBoundingClientRect();
  return { height, inView: bottom > 0 && top < window.innerHeight };
};

const looksOn = (page: HTMLElement) =>
  [...page.querySelectorAll<HTMLElement>('[data-box]')].flatMap((box) =>
    box.dataset.box && box.offsetHeight > 0 ? [[box.dataset.box, lookOf(box)] as const] : []
  );

export const useRememberLooks = (page: RefObject<HTMLElement | null>) =>
  useLayoutEffect(() => {
    const element = page.current;
    return () => {
      if (element) looksOn(element).forEach(([box, look]) => looks.set(box, look));
    };
  }, [page]);
