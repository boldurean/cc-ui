import { useHydrated } from '@tanstack/react-router';
import {
  type MouseEvent,
  type ReactNode,
  startTransition,
  useEffect,
  useRef,
  useState,
} from 'react';
import { nodeAt, pathTo } from '@/components/docs/kit/kept-press';
import { lastLook } from '@/components/docs/kit/last-visit';
import { cn } from 'cn';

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

const controls = 'button, input, textarea, [role][tabindex]';

const useKeptPress = (isAwake: boolean) => {
  const awake = useRef<HTMLDivElement>(null);
  const [path, setPath] = useState<readonly number[]>();

  useEffect(() => {
    if (!isAwake || !path || !awake.current) return;
    const pressed = nodeAt<Element>(awake.current, path)?.closest<HTMLElement>(controls);
    pressed?.focus();
    pressed?.click();
  }, [isAwake, path]);

  const keep = ({ currentTarget, target }: MouseEvent<HTMLElement>) =>
    setPath(pathTo<Element>(currentTarget, target as Element));

  return { awake, keep };
};

const usualHeight = 280;

type SleepingProps = {
  name?: string;
  className?: string;
  isReady?: boolean;
  until?: (box: Element, wake: () => void) => (() => void) | undefined;
  children: ReactNode;
};

export const Sleeping = ({
  name,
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

  const { awake, keep } = useKeptPress(isAwake);

  useEffect(() => {
    if (isAwake || !box.current) return undefined;
    return until(box.current, () => startTransition(() => setAwake(true)));
  }, [isAwake, until]);

  return isAwake ? (
    <div key="awake" ref={awake} className={className} data-box={name}>
      {children}
    </div>
  ) : (
    <div
      key="asleep"
      ref={box}
      className={cn(className, emptyHeight !== undefined && 'rounded-2xl border')}
      data-box={name}
      style={{ minHeight: emptyHeight }}
      onClickCapture={keep}
      suppressHydrationWarning
      dangerouslySetInnerHTML={htmlFromServer}
    />
  );
};
