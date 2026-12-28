import { useHydrated } from '@tanstack/react-router';
import { type ReactNode, startTransition, useEffect, useRef, useState } from 'react';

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

export const asItArrived = () => undefined;

const htmlFromServer = { __html: '' };

type SleepingProps = {
  className?: string;
  until?: (box: Element, wake: () => void) => (() => void) | undefined;
  children: ReactNode;
};

export const Sleeping = ({ className, until = whenNear, children }: SleepingProps) => {
  const box = useRef<HTMLDivElement>(null);
  const isHydrated = useHydrated();
  const [isAwake, setAwake] = useState(isHydrated || typeof document === 'undefined');

  useEffect(() => {
    if (isAwake || !box.current) return undefined;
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
