'use client';

import { CheckIcon, ClockIcon, MinusIcon, PauseIcon } from 'lucide-react';
import { type ReactElement, useEffect, useState } from 'react';
import {
  AlertDialog,
  AlertDialogClose,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogPopup,
  AlertDialogTitle,
  AlertDialogTrigger,
} from '@/registry/default/ui/alert-dialog';
import { Badge } from '@/registry/default/ui/badge';
import { Button } from '@/registry/default/ui/button';
import { Frame, FrameHeader, FramePanel, FrameTitle } from '@/registry/default/ui/frame';
import { Spinner } from '@/registry/default/ui/spinner';
import { Toolbar, ToolbarButton } from '@/registry/default/ui/toolbar';

type Part = {
  name: string;
  start: number;
  minutes: number;
  count: number;
  unit: string;
  wait?: string;
  good: string;
};

// Each part starts in the minute in which the one before it ends.
const parts: Part[] = [
  {
    name: 'Power',
    start: 0,
    minutes: 2,
    count: 2,
    unit: 'feeds tested',
    good: 'Both feeds are good',
  },
  {
    name: 'Network',
    start: 2,
    minutes: 4,
    count: 48,
    unit: 'ports tested',
    wait: 'Waits for the power',
    good: '48 ports have a link',
  },
  {
    name: 'Disks',
    start: 6,
    minutes: 18,
    count: 24,
    unit: 'tested',
    wait: 'Waits for the network',
    good: '24 disks are good',
  },
  {
    name: 'Heat',
    start: 24,
    minutes: 20,
    count: 10,
    unit: 'sensors read',
    wait: 'Waits for the disks',
    good: 'No sensor is too hot',
  },
];

const allMinutes = parts.reduce((sum, { minutes }) => sum + minutes, 0);

// One minute of the test takes three seconds here.
const minuteLength = 3000;

type Mode = 'running' | 'paused' | 'stopped';
type Test = { passed: number; mode: Mode };

const passMinute = (test: Test): Test => ({
  ...test,
  passed: Math.min(allMinutes, test.passed + 1),
});

const restart = (): Test => ({ passed: 0, mode: 'running' });

// What the badge says, and what the first button does, in each state of the test.
const states = {
  running: {
    name: 'Running',
    variant: 'success',
    action: 'Pause',
    press: (test: Test): Test => ({ ...test, mode: 'paused' }),
  },
  paused: {
    name: 'Paused',
    variant: 'secondary',
    action: 'Resume',
    press: (test: Test): Test => ({ ...test, mode: 'running' }),
  },
  stopped: { name: 'Stopped', variant: 'secondary', action: 'Restart', press: restart },
  passed: { name: 'Passed', variant: 'success', action: 'Restart', press: restart },
} as const;

const readState = ({ passed, mode }: Test) => (passed === allMinutes ? 'passed' : mode);

const isDone = ({ start, minutes }: Part, passed: number) => passed >= start + minutes;

const readPart = (part: Part, { passed, mode }: Test) => {
  if (isDone(part, passed)) return 'done';
  if (passed >= part.start) return mode;
  return mode === 'stopped' ? 'untested' : 'waiting';
};

const tested = ({ start, minutes, count, unit }: Part, passed: number) =>
  `${Math.floor(((passed - start) * count) / minutes)} of ${count} ${unit}`;
const left = ({ start, minutes }: Part, passed: number) => `${start + minutes - passed} min left`;
const lasts = ({ minutes }: Part) => `${minutes} min`;

type PartLook = {
  word: string;
  icon: ReactElement;
  note: (part: Part, passed: number) => string | undefined;
  time: (part: Part, passed: number) => string;
};

const partLooks: Record<ReturnType<typeof readPart>, PartLook> = {
  done: {
    word: 'Done',
    icon: <CheckIcon className="size-4 text-success-foreground" />,
    note: ({ good }) => good,
    time: lasts,
  },
  running: { word: 'Running', icon: <Spinner />, note: tested, time: left },
  paused: {
    word: 'Paused',
    icon: <PauseIcon className="size-4 text-muted-foreground" />,
    note: tested,
    time: left,
  },
  stopped: {
    word: 'Stopped',
    icon: <MinusIcon className="size-4 text-muted-foreground" />,
    note: tested,
    time: () => 'Stopped',
  },
  waiting: {
    word: 'Waiting',
    icon: <ClockIcon className="size-4 text-muted-foreground" />,
    note: ({ wait }) => wait,
    time: lasts,
  },
  untested: {
    word: 'Left out',
    icon: <MinusIcon className="size-4 text-muted-foreground" />,
    note: () => 'Not tested',
    time: lasts,
  },
};

const PartRow = ({ part, test }: { part: Part; test: Test }) => {
  const { word, icon, note, time } = partLooks[readPart(part, test)];
  return (
    <li className="flex items-center gap-3 border-t px-4 py-2.5">
      <span aria-hidden="true" className="flex w-5 shrink-0 justify-center">
        {icon}
      </span>
      <div className="min-w-0 flex-1">
        <p className="font-medium text-sm leading-5">
          {part.name}
          <span className="sr-only">, {word}</span>
        </p>
        <p className="text-muted-foreground text-xs leading-4 tabular-nums">
          {note(part, test.passed)}
        </p>
      </div>
      <p className="shrink-0 text-muted-foreground text-xs tabular-nums">
        {time(part, test.passed)}
      </p>
    </li>
  );
};

type StopDialogProps = { disabled: boolean; onStop: () => void };

const StopDialog = ({ disabled, onStop }: StopDialogProps) => {
  const [open, setOpen] = useState(false);
  return (
    // The button keeps its focus while it is off, so a press on it must not open the question.
    <AlertDialog onOpenChange={(next) => setOpen(next && !disabled)} open={open}>
      <ToolbarButton
        className="@max-2xs:px-1.5"
        disabled={disabled}
        render={<AlertDialogTrigger render={<Button variant="ghost" />} />}
      >
        Stop…
      </ToolbarButton>
      <AlertDialogPopup className="sm:max-w-sm">
        <AlertDialogHeader>
          <AlertDialogTitle>Stop testing rack C4?</AlertDialogTitle>
          <AlertDialogDescription>
            The results so far stay here. The next test starts again from the power.
          </AlertDialogDescription>
        </AlertDialogHeader>
        <AlertDialogFooter>
          <AlertDialogClose render={<Button variant="ghost" />}>Keep testing</AlertDialogClose>
          <AlertDialogClose onClick={onStop} render={<Button variant="destructive" />}>
            Stop test
          </AlertDialogClose>
        </AlertDialogFooter>
      </AlertDialogPopup>
    </AlertDialog>
  );
};

type TestToolsProps = { test: Test; onChange: (test: Test) => void };

const TestTools = ({ test, onChange }: TestToolsProps) => {
  const state = readState(test);
  const { name, variant, action, press } = states[state];
  return (
    <Toolbar aria-label="Test" className="bg-muted/72 @max-2xs:gap-1">
      <p aria-live="polite" className="me-auto flex items-center ps-1.5">
        <Badge variant={variant}>{name}</Badge>
      </p>
      <ToolbarButton
        className="min-w-20 @max-2xs:min-w-0 @max-2xs:px-2"
        onClick={() => onChange(press(test))}
        render={<Button variant="outline" />}
      >
        {action}
      </ToolbarButton>
      <StopDialog
        disabled={state === 'stopped' || state === 'passed'}
        onStop={() => onChange({ ...test, mode: 'stopped' })}
      />
    </Toolbar>
  );
};

export function Toolbar16() {
  const [test, setTest] = useState<Test>({ passed: 18, mode: 'running' });
  const isRunning = readState(test) === 'running';
  const step = parts.filter((part) => isDone(part, test.passed)).length + 1;

  useEffect(() => {
    if (!isRunning) return undefined;
    const timer = window.setInterval(() => setTest(passMinute), minuteLength);
    return () => window.clearInterval(timer);
  }, [isRunning]);

  return (
    <Frame className="@container w-full max-w-82">
      <FrameHeader className="h-12 flex-row items-center justify-between px-4 py-0">
        <FrameTitle>Testing rack C4</FrameTitle>
        <p className="text-muted-foreground text-sm tabular-nums">
          Step {Math.min(step, parts.length)} of {parts.length}
        </p>
      </FrameHeader>
      <FramePanel className="overflow-hidden p-0">
        <div className="p-2">
          <TestTools onChange={setTest} test={test} />
        </div>
        <ul aria-label="Parts of the test">
          {parts.map((part) => (
            <PartRow key={part.name} part={part} test={test} />
          ))}
        </ul>
      </FramePanel>
    </Frame>
  );
}
