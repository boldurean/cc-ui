'use client';

import { CheckIcon, CircleIcon } from 'lucide-react';
import { useState } from 'react';
import { Button } from '@/registry/default/ui/button';
import {
  Frame,
  FrameDescription,
  FrameHeader,
  FramePanel,
  FrameTitle,
} from '@/registry/default/ui/frame';
import { Progress } from '@/registry/default/ui/progress';

const steps = [
  { name: 'Address and opening hours', finished: '8 December' },
  { name: 'Racks and power', finished: '11 December' },
  { name: 'Invite the team', finished: 'Yesterday' },
  { name: 'Connect the first switch', action: 'Connect', finished: 'Today' },
  { name: 'Count the first stock', action: 'Mark done', note: 'About a day', finished: 'Today' },
];

const doneAtFirst = 3;

const looks = {
  done: {
    word: 'Done',
    Icon: CheckIcon,
    icon: 'text-muted-foreground',
    ink: 'text-muted-foreground',
  },
  next: { word: 'Next', Icon: CircleIcon, icon: '', ink: 'font-semibold' },
  later: { word: 'Later', Icon: CircleIcon, icon: 'opacity-24', ink: '' },
} as const;

const stateOf = (index: number, done: number) => {
  if (index < done) return 'done';
  return index === done ? 'next' : 'later';
};

// One turn of the ring is as long as the list, so one step is one part of the circle.
const Ring = ({ done }: { done: number }) => (
  <Progress
    aria-label="Steps done"
    className="size-12 shrink-0"
    getAriaValueText={() => `${done} of ${steps.length} steps`}
    max={steps.length}
    value={done}
  >
    <svg
      aria-hidden="true"
      className="size-full -rotate-90 fill-none"
      strokeWidth="6"
      viewBox="0 0 48 48"
    >
      <circle className="stroke-input" cx="24" cy="24" r="20" />
      <circle
        className="stroke-primary transition-[stroke-dashoffset] duration-500 motion-reduce:transition-none"
        cx="24"
        cy="24"
        pathLength={steps.length}
        r="20"
        strokeDasharray={steps.length}
        strokeDashoffset={steps.length - done}
        strokeLinecap="round"
      />
    </svg>
  </Progress>
);

type StepRowProps = {
  step: (typeof steps)[number];
  state: keyof typeof looks;
  autoFocus: boolean;
  onDone: () => void;
};

const StepRow = ({ step, state, autoFocus, onDone }: StepRowProps) => {
  const { word, Icon, icon, ink } = looks[state];

  return (
    <li className="flex min-h-11 items-center gap-3 border-t px-4 py-2 text-sm first:border-t-0">
      <Icon aria-hidden="true" className={`size-4 shrink-0 ${icon}`} />
      <p className={`min-w-0 flex-1 ${ink}`}>
        {step.name}
        <span className="sr-only">, {word}</span>
      </p>
      {state === 'next' ? (
        <Button
          autoFocus={autoFocus}
          className="-my-1"
          onClick={onDone}
          size="sm"
          variant="outline"
        >
          {step.action}
        </Button>
      ) : (
        <p className="shrink-0 text-muted-foreground">
          {state === 'done' ? step.finished : step.note}
        </p>
      )}
    </li>
  );
};

export function Progress13() {
  const [done, setDone] = useState(doneAtFirst);

  return (
    <Frame className="w-full max-w-md">
      <FrameHeader className="flex-row items-center gap-4 px-4 py-4">
        <Ring done={done} />
        <div className="flex flex-col gap-0.5">
          <FrameTitle className="text-base">Get Dublin ready</FrameTitle>
          <FrameDescription aria-live="polite">
            {done} of {steps.length} done, opens on 4 January
          </FrameDescription>
        </div>
      </FrameHeader>
      <FramePanel className="overflow-hidden p-0">
        <ul>
          {steps.map((step, index) => (
            // The button moves down one row, and the keyboard goes with it.
            <StepRow
              autoFocus={done > doneAtFirst}
              key={step.name}
              onDone={() => setDone(done + 1)}
              state={stateOf(index, done)}
              step={step}
            />
          ))}
        </ul>
      </FramePanel>
    </Frame>
  );
}
