import { useHydrated } from '@tanstack/react-router';
import { type ReactNode, startTransition, useEffect, useRef, useState } from 'react';
import { lastLook } from '@/components/docs/kit/last-visit';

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

const usualHeight = 280;

type SleepingProps = {
  name?: string;
  className?: string;
  isReady?: boolean;
  until?: (box: Element, wake: () => void) => (() => void) | undefined;
  children: ReactNode;
};

export const Sleeping = ({
  name = '',
  className,
  isReady = true,
  until = whenNear,
  children,
}: SleepingProps) => {
  const box = useRef<HTMLDivElement>(null);
  const isHydrated = useHydrated();
  const [isAwake, setAwake] = useState(typeof document === 'undefined' || (isHydrated && isReady));
  const [emptyHeight] = useState(() =>
    isHydrated ? (lastLook(name)?.height ?? usualHeight) : undefined
  );

  useEffect(() => {
    if (isAwake || !box.current) return undefined;
    return until(box.current, () => startTransition(() => setAwake(true)));
  }, [isAwake, until]);

  return isAwake ? (
    <div key="awake" className={className} data-awake={isHydrated ? '' : undefined} data-box={name}>
      {children}
    </div>
  ) : (
    <div
      key="asleep"
      ref={box}
      className={className}
      data-box={name}
      style={{ minHeight: emptyHeight }}
      suppressHydrationWarning
      dangerouslySetInnerHTML={htmlFromServer}
    />
  );
};
