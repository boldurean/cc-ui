'use client';

import { cn } from 'cn';
import {
  AnimatePresence,
  domAnimation,
  LazyMotion,
  MotionConfig,
  useIsPresent,
} from 'motion/react';
import * as m from 'motion/react-m';
import type React from 'react';
import { useCallback, useState } from 'react';

// 1 goes on, -1 goes back.
type Way = 1 | -1;

const glide = { duration: 0.25, ease: [0.22, 1, 0.36, 1] } as const;
const travel = 24;

// The old step is gone before the new one is easy to read, so their words never mix.
const slide = {
  enter: (way: Way) => ({ opacity: 0, x: travel * way }),
  leave: (way: Way) => ({ opacity: 0, transition: { duration: 0.1 }, x: -travel * way }),
  rest: {
    opacity: 1,
    transition: { ...glide, opacity: { delay: 0.06, duration: 0.2 } },
    x: 0,
  },
};

// The way comes from the step before, so nobody has to pass it.
const useWay = (value: number): Way => {
  const [last, setLast] = useState<{ value: number; way: Way }>({ value, way: 1 });
  if (last.value !== value) setLast({ value, way: value > last.value ? 1 : -1 });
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

const Step = ({ way, ...props }: React.ComponentProps<typeof m.div> & { way: Way }) => {
  const isPresent = useIsPresent();

  return (
    <m.div
      animate="rest"
      custom={way}
      data-slot="animated-step"
      exit="leave"
      inert={!isPresent}
      initial="enter"
      variants={slide}
      {...props}
    />
  );
};

export type AnimatedStepsProps = Omit<React.ComponentProps<typeof m.div>, 'children'> & {
  children: React.ReactNode;
  value: number;
};

// It cuts off what stands below while the height changes, so a tall step that leaves never brings a
// scrollbar. The 4 px above and below leave room for a focus ring, and nothing is cut at the sides.
export function AnimatedSteps({
  children,
  className,
  value,
  ...props
}: AnimatedStepsProps): React.ReactElement {
  const way = useWay(value);
  const { height, measure } = useHeight();

  return (
    <LazyMotion features={domAnimation}>
      <MotionConfig reducedMotion="user" transition={glide}>
        <m.div
          animate={{ height: height ?? 'auto' }}
          className={cn('-my-1 min-w-0 overflow-y-clip', className)}
          data-slot="animated-steps"
          initial={false}
          {...props}
        >
          <div className="relative py-1" ref={measure}>
            <AnimatePresence custom={way} initial={false} mode="popLayout">
              <Step key={value} way={way}>
                {children}
              </Step>
            </AnimatePresence>
          </div>
        </m.div>
      </MotionConfig>
    </LazyMotion>
  );
}
