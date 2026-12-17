import { useHydrated } from '@tanstack/react-router';
import { type ReactNode, startTransition, useEffect, useRef, useState } from 'react';

/** Calls back once, when the element is about to scroll into view. Gives the way to stop waiting.
 *  A margin below zero waits until it really is in view. */
export const whenNear = (element: Element, act: () => void, rootMargin = '500px') => {
  const observer = new IntersectionObserver(
    (entries) => {
      if (!entries.some(({ isIntersecting }) => isIntersecting)) return;
      observer.disconnect();
      act();
    },
    { rootMargin }
  );
  observer.observe(element);
  return () => observer.disconnect();
};

/** For a part with nothing to press: the HTML from the server is all it needs. */
export const asItArrived = () => undefined;

// React leaves the inside of an element with this alone, so the HTML from the server stays, whatever
// changes above. It is one object for good: with a new one React would write it again, as nothing.
const htmlFromServer = { __html: '' };

type SleepingProps = {
  className?: string;
  /** When to wake up. Calls back at that moment and gives the way to stop waiting. */
  until?: (box: Element, wake: () => void) => (() => void) | undefined;
  children: ReactNode;
};

/** A part of a page that arrives as HTML and starts to work when people are about to reach it. A
 *  guide has up to fifty live examples, and starting all of them at once blocks the page. */
export const Sleeping = ({ className, until = whenNear, children }: SleepingProps) => {
  const box = useRef<HTMLDivElement>(null);
  // Only the first page of a visit arrives as HTML. The next ones are drawn in the browser, awake.
  const isHydrated = useHydrated();
  const [isAwake, setAwake] = useState(isHydrated || typeof document === 'undefined');

  useEffect(() => {
    if (isAwake || !box.current) return undefined;
    // A transition keeps the HTML until everything the live part needs has loaded.
    return until(box.current, () => startTransition(() => setAwake(true)));
  }, [isAwake, until]);

  return isAwake ? (
    <div key="awake" className={className}>
      {children}
    </div>
  ) : (
    <div
      key="asleep"
      ref={box}
      className={className}
      suppressHydrationWarning
      dangerouslySetInnerHTML={htmlFromServer}
    />
  );
};
