import { PauseIcon, PlayIcon, RotateCcwIcon } from 'lucide-react';
import { type RefObject, useEffect, useRef, useState, useSyncExternalStore } from 'react';
import { advice } from '@/components/docs/check/advice';
import { CodeView, type Mark } from '@/components/docs/check/code-view';
import {
  type Clock,
  finish,
  fixedCode,
  isFinished,
  pauseAfter,
  progressOf,
  start,
  steps,
  tick,
  typedAt,
  typedBetween,
} from '@/components/docs/check/example';
import { ExampleScreen } from '@/components/docs/check/example-screen';
import { Guideline, Stage } from '@/components/docs/check/stage';
import { whenNear } from '@/components/docs/kit/sleeping';
import { Button } from '@/registry/default/ui/button';
import { cn } from 'cn';

const calmQuery = '(prefers-reduced-motion: reduce)';
const useCalm = () =>
  useSyncExternalStore(
    (onChange) => {
      const query = window.matchMedia(calmQuery);
      query.addEventListener('change', onChange);
      return () => query.removeEventListener('change', onChange);
    },
    () => window.matchMedia(calmQuery).matches,
    () => false
  );

// Starts once people see it, and runs once. They can stop it, and a press on a step shows that step
// and stops it too. With less motion the example is mended from the start, and the steps are there
// to press.
const useExample = (box: RefObject<HTMLElement | null>) => {
  const isCalm = useCalm();
  const [isSeen, setSeen] = useState(false);
  const [clock, setClock] = useState<Clock>();
  const [isPaused, setPaused] = useState(false);
  const now = clock ?? (isCalm ? finish : start);
  const isRunning = isSeen && !isPaused && !isCalm && !isFinished(now);

  useEffect(
    () => (box.current ? whenNear(box.current, () => setSeen(true), '-25% 0px') : undefined),
    [box]
  );

  useEffect(() => {
    if (!isRunning) return undefined;
    const wait = setTimeout(() => setClock(tick(now)), pauseAfter(now));
    return () => clearTimeout(wait);
  }, [isRunning, now]);

  return {
    clock: now,
    isRunning,
    toggle: () => {
      setPaused(isRunning);
      if (isFinished(now)) setClock(start);
    },
    show: (step: number) => {
      setPaused(true);
      setClock(typedAt(step));
    },
  };
};

const stepLook = (index: number, step: number) => {
  if (index < step) return 'bg-success';
  return index === step ? 'bg-primary dark:bg-docs-ink' : 'bg-foreground/16';
};

const ExampleBar = ({ clock, isRunning, toggle, show }: ReturnType<typeof useExample>) => {
  const isDone = isFinished(clock);
  const [label, Icon] = isDone
    ? (['Play the example again', RotateCcwIcon] as const)
    : isRunning
      ? (['Pause the example', PauseIcon] as const)
      : (['Play the example', PlayIcon] as const);

  return (
    <>
      <Button aria-label={label} variant="ghost" size="icon-sm" onClick={toggle}>
        <Icon aria-hidden="true" />
      </Button>
      <ol className="flex">
        {steps.map(({ rule, line }, index) => (
          <li key={`${rule}-${line}`}>
            <button
              type="button"
              aria-label={`Fix ${index + 1} of ${steps.length}: ${advice[rule]?.rule}`}
              aria-current={index === clock.step ? 'step' : undefined}
              onClick={() => show(index)}
              className="flex h-7 w-8 cursor-pointer items-center rounded-sm px-0.5 outline-none focus-visible:ring-2 focus-visible:ring-ring max-sm:w-6"
            >
              <span
                className={cn(
                  'h-1 w-full rounded-full transition-colors',
                  stepLook(index, clock.step)
                )}
              />
            </button>
          </li>
        ))}
      </ol>
      <span className="text-sm text-muted-foreground tabular-nums">
        {isDone ? `All ${steps.length} fixed` : `${clock.step + 1} of ${steps.length}`}
      </span>
    </>
  );
};

// The line on show, and a red dot at every fault that is still there.
const marksAt = (step: number, isTyped: boolean): Partial<Record<number, Mark>> => {
  const current = steps[step];
  if (!current) return {};
  const { faults } = (isTyped ? steps[step + 1] : current) ?? { faults: [] };
  return {
    ...Object.fromEntries(faults.map((line) => [line, 'fault' as const])),
    [current.line]: isTyped ? 'fixed' : 'now',
  };
};

/** An example that mends itself, fault by fault, in the code and on the screen it draws. */
export const WatchExample = () => {
  const box = useRef<HTMLDivElement>(null);
  const example = useExample(box);
  const { clock } = example;
  const step = steps[clock.step];
  const progress = progressOf(clock);
  const isTyped = progress >= 1;
  const typing = step ? typedBetween(step.before, step.after, progress) : undefined;
  // At the end the last guideline stays, so nothing below the example jumps.
  const guideline = advice[(step ?? steps.at(-1))?.rule ?? ''];

  return (
    <div ref={box} className="my-6 [--code-height:--spacing(109)]">
      <Stage
        bar={<ExampleBar {...example} />}
        code={
          <CodeView
            code={typing?.code ?? fixedCode}
            marked={marksAt(clock.step, isTyped)}
            typed={progress > 0 ? typing?.typed : undefined}
            caret={progress > 0 && !isTyped ? typing?.caret : undefined}
          />
        }
        side={
          <ExampleScreen
            fixed={step ? clock.step + (isTyped ? 1 : 0) : steps.length}
            step={step ? clock.step : undefined}
          />
        }
        under={guideline ? <Guideline {...guideline} /> : null}
      />
    </div>
  );
};
