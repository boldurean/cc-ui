import { useHydrated } from '@tanstack/react-router';
import { type ReactNode, Suspense, use, useEffect, useRef, useState } from 'react';

/** Calls back once, when the element is about to scroll into view. Gives the way to stop waiting. */
export const whenNear = (element: Element, act: () => void) => {
  const observer = new IntersectionObserver(
    (entries) => {
      if (!entries.some(({ isIntersecting }) => isIntersecting)) return;
      observer.disconnect();
      act();
    },
    { rootMargin: '500px' }
  );
  observer.observe(element);
  return () => observer.disconnect();
};

type Gate = { opened: Promise<void>; open: () => void };

const createGate = (): Gate => {
  const waiting = new Set<() => void>();
  const opened = new Promise<void>((resolve) => void waiting.add(resolve));
  return { opened, open: () => waiting.forEach((resolve) => resolve()) };
};

const Behind = ({ gate, children }: { gate?: Gate; children: ReactNode }) => {
  if (gate) use(gate.opened);
  return children;
};

// When something above changes, such as the theme, a filter or the search, React drops the HTML of
// every part that still sleeps. This puts the same HTML back in the same moment, so nothing moves.
const SameHtml = ({ read }: { read: () => string }) => {
  const [html] = useState(read);
  return <div className="contents" dangerouslySetInnerHTML={{ __html: html }} />;
};

/** For a part with nothing to press: the HTML from the server is all it needs. */
export const asItArrived = () => undefined;

type SleepingProps = {
  className?: string;
  /** When to wake up. Calls back at that moment and gives the way to stop waiting. */
  until?: (box: Element, wake: () => void) => (() => void) | undefined;
  /** Shows while a part that is drawn in the browser still loads. */
  fallback?: ReactNode;
  children: ReactNode;
};

/** A part of a page that arrives as HTML and starts to work when people are about to reach it. A
 *  guide has up to fifty live examples, and starting all of them at once blocks the page. */
export const Sleeping = ({
  className,
  until = whenNear,
  fallback = null,
  children,
}: SleepingProps) => {
  const box = useRef<HTMLDivElement>(null);
  const isHydrated = useHydrated();
  // Only the first page of a visit arrives as HTML. The next ones are drawn in the browser, awake.
  const [gate] = useState(() =>
    isHydrated || typeof document === 'undefined' ? undefined : createGate()
  );

  useEffect(() => (gate && box.current ? until(box.current, gate.open) : undefined), [gate, until]);

  return (
    <div ref={box} className={className}>
      <Suspense fallback={gate ? <SameHtml read={() => box.current?.innerHTML ?? ''} /> : fallback}>
        <Behind gate={gate}>{children}</Behind>
      </Suspense>
    </div>
  );
};
