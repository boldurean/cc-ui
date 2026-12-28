import { useHydrated } from '@tanstack/react-router';
import {
  type ComponentProps,
  type MouseEvent,
  type ReactNode,
  startTransition,
  useEffect,
  useRef,
  useState,
} from 'react';
import { nodeAt, pathTo } from '@/components/docs/kit/kept-press';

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

type SleepingProps = {
  className?: string;
  waiting?: ComponentProps<'div'>;
  until?: (box: Element, wake: () => void) => (() => void) | undefined;
  children: ReactNode;
};

export const Sleeping = ({ className, waiting, until = whenNear, children }: SleepingProps) => {
  const box = useRef<HTMLDivElement>(null);
  const isHydrated = useHydrated();
  const [isAwake, setAwake] = useState(
    typeof document === 'undefined' || (isHydrated && waiting === undefined)
  );

  const { awake, keep } = useKeptPress(isAwake);

  useEffect(() => {
    if (isAwake || !box.current) return undefined;
    return until(box.current, () => startTransition(() => setAwake(true)));
  }, [isAwake, until]);

  return isAwake ? (
    <div key="awake" ref={awake} className={className}>
      {children}
    </div>
  ) : (
    <div
      key="asleep"
      ref={box}
      className={className}
      onClickCapture={keep}
      {...waiting}
      suppressHydrationWarning
      dangerouslySetInnerHTML={htmlFromServer}
    />
  );
};
