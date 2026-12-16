'use client';

import { useEffect, useState } from 'react';
import { Button } from '@/registry/default/ui/button';
import {
  Frame,
  FrameFooter,
  FrameHeader,
  FramePanel,
  FrameTitle,
} from '@/registry/default/ui/frame';
import { toastManager } from '@/registry/default/ui/toast';

const toastId = 'server-updates';

const days = [
  { name: 'Mon', date: 14, events: [{ name: 'Rack D1', start: 9, hours: 2.5 }] },
  { name: 'Tue', date: 15, events: [{ name: 'Cork visit', start: 10, hours: 4 }] },
  { name: 'Wed', date: 16, events: [{ name: 'Fan swap', start: 9, hours: 2 }] },
  { name: 'Thu', date: 17, events: [{ name: 'Training', start: 11, hours: 3 }] },
  { name: 'Fri', date: 18, events: [{ name: 'Count', start: 10, hours: 2 }] },
];
const today = 15;

type Day = (typeof days)[number];
type DayEvent = Day['events'][number];

// The last server waits for this one. Its update can follow right after.
const blocker = 'Fan swap';
const update: DayEvent = { name: 'Update', start: 11, hours: 2 };

const steps = {
  ready: { note: '8 servers need an update', action: 'Update them', next: 'updating' },
  updating: { note: '8 servers need an update', action: 'Update them', next: 'updating' },
  partly: { note: '7 of 8 updated, one is off', action: 'Show it', next: 'shown' },
  shown: { note: 'SR-110 waits for the fan swap', action: 'Plan the update', next: 'planned' },
  planned: { note: 'SR-110 follows at 11:00', action: 'Remove the update', next: 'shown' },
} as const;

type Step = keyof typeof steps;

const closeToast = () => toastManager.close(toastId);

const showUpdating = () =>
  toastManager.add({ id: toastId, type: 'loading', title: 'Updating 8 servers' });

const showLeftOut = (onShow: () => void) =>
  toastManager.add({
    id: toastId,
    type: 'warning',
    title: '7 of 8 servers updated',
    description: 'The last one is switched off',
    timeout: 0,
    actionProps: {
      children: 'Show it',
      onClick: () => {
        closeToast();
        onShow();
      },
    },
  });

const useUpdates = () => {
  const [step, setStep] = useState<Step>('ready');

  useEffect(() => {
    if (step !== 'updating') return undefined;

    const timer = setTimeout(() => {
      setStep('partly');
      showLeftOut(() => setStep('shown'));
    }, 2000);

    return () => clearTimeout(timer);
  }, [step]);

  useEffect(() => closeToast, []);

  const goOn = () => {
    setStep(steps[step].next);
    return step === 'ready' ? showUpdating() : closeToast();
  };

  return { step, goOn };
};

const hourHeight = 28;
const firstHour = 9;

const looks = {
  plain: 'bg-muted',
  marked: 'bg-primary/8 ring-1 ring-primary ring-inset',
  added: 'border border-primary border-dashed bg-primary/8',
};

const EventBlock = ({ event, look }: { event: DayEvent; look: keyof typeof looks }) => (
  <li
    className={`absolute inset-x-1 rounded-md px-2 py-1.5 text-xs leading-4 ${looks[look]}`}
    style={{
      top: 12 + (event.start - firstHour) * hourHeight,
      height: event.hours * hourHeight,
    }}
  >
    <p className="truncate font-medium">{event.name}</p>
    <p className="text-muted-foreground tabular-nums">{event.start}:00</p>
  </li>
);

// The narrow calendar keeps the three days in the middle.
const DayColumn = ({ day, step }: { day: Day; step: Step }) => {
  const isBlocked = day.events.some(({ name }) => name === blocker);
  const isShown = step === 'shown' || step === 'planned';

  return (
    <li className="min-w-0 flex-1 not-first:border-s @max-sm:first:hidden @max-sm:nth-2:border-s-0 @max-sm:last:hidden">
      <p
        aria-current={day.date === today ? 'date' : undefined}
        className="flex h-9 items-center justify-center gap-1 border-b text-muted-foreground text-xs tabular-nums aria-[current=date]:font-semibold aria-[current=date]:text-foreground"
      >
        <span>{day.name}</span>
        <span>{day.date}</span>
      </p>
      <ul className="relative h-44">
        {day.events.map((event) => (
          <EventBlock
            event={event}
            key={event.name}
            look={isBlocked && isShown ? 'marked' : 'plain'}
          />
        ))}
        {isBlocked && step === 'planned' && <EventBlock event={update} look="added" />}
      </ul>
    </li>
  );
};

export function Toast25() {
  const { step, goOn } = useUpdates();
  const { note, action } = steps[step];

  return (
    <Frame className="@container w-full max-w-md">
      <FrameHeader className="h-12 flex-row items-center justify-between gap-4 px-4 py-0">
        <FrameTitle>Week 51</FrameTitle>
        <p className="text-muted-foreground text-sm tabular-nums">14 – 18 December</p>
      </FrameHeader>
      <FramePanel className="overflow-hidden p-0">
        <ol className="flex">
          {days.map((day) => (
            <DayColumn day={day} key={day.name} step={step} />
          ))}
        </ol>
      </FramePanel>
      <FrameFooter className="flex items-center justify-between gap-x-4 gap-y-2 ps-4 pe-1 pt-2 pb-1 @max-sm:flex-col @max-sm:items-stretch @max-sm:px-1">
        <p aria-live="polite" className="text-muted-foreground text-sm @max-sm:px-3">
          {note}
        </p>
        <Button
          focusableWhenDisabled
          loading={step === 'updating'}
          onClick={goOn}
          variant={step === 'planned' ? 'outline' : 'default'}
        >
          {action}
        </Button>
      </FrameFooter>
    </Frame>
  );
}
