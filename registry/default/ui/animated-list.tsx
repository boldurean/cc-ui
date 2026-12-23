'use client';

import { cn } from 'cn';
import { AnimatePresence, motion, MotionConfig, useIsPresent } from 'motion/react';
import type React from 'react';

const glide = { duration: 0.25, ease: [0.22, 1, 0.36, 1] } as const;
const faded = { opacity: 0, scale: 0.98 };
const shown = { opacity: 1, scale: 1 };

// A row that leaves is taken out of the list at once and fades where it stood, so the rows below
// start to close the gap right away.
export function AnimatedList({
  children,
  className,
  ...props
}: React.ComponentProps<'ul'>): React.ReactElement {
  return (
    <MotionConfig reducedMotion="user" transition={glide}>
      <ul
        className={cn('relative flex min-w-0 flex-col', className)}
        data-slot="animated-list"
        {...props}
      >
        <AnimatePresence initial={false} mode="popLayout">
          {children}
        </AnimatePresence>
      </ul>
    </MotionConfig>
  );
}

// A leaving row is inert, so nobody can press its button a second time.
export function AnimatedListItem({
  className,
  ...props
}: React.ComponentProps<typeof motion.li>): React.ReactElement {
  const isPresent = useIsPresent();

  return (
    <motion.li
      animate={shown}
      className={cn('min-w-0', className)}
      data-slot="animated-list-item"
      exit={{ ...faded, transition: { duration: 0.15 } }}
      inert={!isPresent}
      initial={faded}
      layout="position"
      {...props}
    />
  );
}
