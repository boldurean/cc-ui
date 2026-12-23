'use client';

import { useReducedMotion } from 'motion/react';
import { useCallback, useState } from 'react';

// What CSS cannot do: keep a row on the screen after it was removed, let its neighbors glide, and let
// a form in steps travel with its height. Spread what these hooks return on a `motion` element. With
// reduced motion everything only fades.
const glide = { duration: 0.25, ease: [0.22, 1, 0.36, 1] } as const;

// Nobody can press a row or a step that is on its way out.
const gone = { opacity: 0, pointerEvents: 'none' } as const;
const quick = { duration: 0.15 };

const glidingRow = {
  animate: { opacity: 1, scale: 1 },
  exit: { ...gone, scale: 0.98, transition: quick },
  initial: { opacity: 0, scale: 0.98 },
  layout: 'position',
  transition: glide,
} as const;

const fadingRow = {
  animate: { opacity: 1 },
  exit: { ...gone, transition: quick },
  initial: { opacity: 0 },
  transition: quick,
} as const;

/** For each `motion.li` of a list, inside `AnimatePresence` with the mode `popLayout`. */
export const useRowMotion = () => (useReducedMotion() ? fadingRow : glidingRow);

// 1 goes on, -1 goes back. The way comes from the step before, so nobody has to pass it.
type Way = 1 | -1;

const useWay = (step: number): Way => {
  const [last, setLast] = useState<{ step: number; way: Way }>({ step, way: 1 });
  if (last.step !== step) setLast({ step, way: step > last.step ? 1 : -1 });
  return last.way;
};

// The size of the box itself, so a dialog that is still growing does not make it look smaller.
const useHeight = () => {
  const [height, setHeight] = useState<number>();
  const measure = useCallback((element: HTMLElement | null) => {
    if (element === null) return undefined;
    const observer = new ResizeObserver(([entry]) =>
      setHeight(entry?.borderBoxSize.at(0)?.blockSize)
    );
    observer.observe(element);
    return () => observer.disconnect();
  }, []);
  return { height, measure };
};

// The old step is gone before the new one is easy to read, so their words never mix.
const slideOver = (travel: number) => ({
  enter: (way: Way) => ({ opacity: 0, x: travel * way }),
  leave: (way: Way) => ({ ...gone, transition: { duration: 0.1 }, x: -travel * way }),
  rest: {
    opacity: 1,
    transition: { ...glide, opacity: { delay: 0.06, duration: 0.2 } },
    x: 0,
  },
});
const sliding = slideOver(24);
const fading = slideOver(0);

/**
 * For a form in steps. `frame` goes on the `motion.div` that takes the height, `content` on the
 * `div` inside it, `presence` on `AnimatePresence`, and `slide` on the `motion.div` of the step.
 */
export const useStepMotion = (step: number) => {
  const isCalm = useReducedMotion() === true;
  const way = useWay(step);
  const { height, measure } = useHeight();

  return {
    // The frame cuts off a tall step that leaves, so it never brings a scrollbar. The 4 px above and
    // below leave room for a focus ring.
    content: { className: 'relative py-1', ref: measure },
    frame: {
      animate: { height: height ?? 'auto' },
      className: '-my-1 min-w-0 overflow-y-clip',
      initial: false,
      transition: isCalm ? { duration: 0 } : glide,
    },
    presence: { custom: way, initial: false, mode: 'popLayout' },
    slide: {
      animate: 'rest',
      custom: way,
      exit: 'leave',
      initial: 'enter',
      variants: isCalm ? fading : sliding,
    },
  } as const;
};
