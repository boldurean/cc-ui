'use client';

import { useEffect, useState } from 'react';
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
import { Button } from '@/registry/default/ui/button';

const minute = 60;
const secondsAtStart = 48;
const spokenMarks = [10, 30];

const words = {
  counting: {
    title: 'Stay signed in?',
    about: 'In less than a minute you are signed out. The order you started is saved.',
    stay: 'Stay signed in',
    leave: 'Sign out now',
  },
  over: {
    title: 'You are signed out',
    about: 'The minute is over. The order you started is saved and waits for you here.',
    stay: 'Sign in again',
    leave: 'Go to the home page',
  },
};

type RunningProps = { running: boolean };

const useCountdown = (start: number, { running }: RunningProps) => {
  const [left, setLeft] = useState(start);

  useEffect(() => {
    if (!running || left === 0) return undefined;
    const timer = window.setTimeout(() => setLeft(left - 1), 1000);
    return () => window.clearTimeout(timer);
  }, [left, running]);

  return left;
};

// A screen reader says the time twice and then the end, not every second.
const spokenTime = (left: number) => {
  if (left === 0) return words.over.title;
  const mark = spokenMarks.find((seconds) => left <= seconds);
  return mark === undefined ? '' : `${mark} seconds left`;
};

const Ring = ({ left }: { left: number }) => (
  <div className="relative mx-auto mt-2 mb-6 size-26.5" role="timer">
    <svg
      aria-hidden="true"
      className="size-full -rotate-90 fill-none"
      strokeWidth="6"
      viewBox="0 0 106 106"
    >
      <circle className="stroke-foreground/10" cx="53" cy="53" r="50" />
      {left > 0 && (
        <circle
          className="stroke-primary transition-[stroke-dasharray] duration-1000 ease-linear motion-reduce:transition-none"
          cx="53"
          cy="53"
          pathLength={minute}
          r="50"
          strokeDasharray={`${left} ${minute}`}
          strokeLinecap="round"
        />
      )}
    </svg>
    <p className="absolute inset-0 flex flex-col items-center justify-center text-muted-foreground text-xs leading-4">
      <span className="font-bold text-3xl text-foreground leading-8 tabular-nums">{left}</span>
      {left === 1 ? 'second' : 'seconds'}
    </p>
  </div>
);

// The popup leaves the page when it closes, so every opening starts with all its seconds.
const LastMinute = ({ running }: RunningProps) => {
  const left = useCountdown(secondsAtStart, { running });
  const { title, about, stay, leave } = left > 0 ? words.counting : words.over;

  return (
    <>
      <AlertDialogHeader className="pb-4">
        <AlertDialogTitle>{title}</AlertDialogTitle>
        <AlertDialogDescription>{about}</AlertDialogDescription>
      </AlertDialogHeader>
      <Ring left={left} />
      <p aria-live="polite" className="sr-only">
        {spokenTime(left)}
      </p>
      <AlertDialogFooter>
        {/* First in the code, so the focus starts here and an early Enter signs nobody out. */}
        <AlertDialogClose render={<Button className="order-1" />}>{stay}</AlertDialogClose>
        <AlertDialogClose render={<Button variant="outline" />}>{leave}</AlertDialogClose>
      </AlertDialogFooter>
    </>
  );
};

export function AlertDialog18() {
  const [running, setRunning] = useState(false);

  return (
    <AlertDialog onOpenChange={() => setRunning(false)}>
      <AlertDialogTrigger render={<Button variant="outline" />}>
        Skip to the last minute…
      </AlertDialogTrigger>
      {/* The count waits for the focus, so no second is gone before people can answer. */}
      <AlertDialogPopup className="sm:max-w-96" onFocus={() => setRunning(true)}>
        <LastMinute running={running} />
      </AlertDialogPopup>
    </AlertDialog>
  );
}
