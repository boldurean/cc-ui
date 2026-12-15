'use client';

import { CheckIcon, ChevronLeftIcon, ChevronRightIcon } from 'lucide-react';
import { useState } from 'react';
import { Button } from '@/registry/default/ui/button';
import {
  Empty,
  EmptyContent,
  EmptyDescription,
  EmptyHeader,
  EmptyMedia,
  EmptyTitle,
} from '@/registry/default/ui/empty';

const doneDays = [
  {
    name: 'Monday, 14 December',
    signed: ['8:00', '9:30', '11:00', '13:30', '15:00'],
    title: 'No stops left on Monday',
    note: 'All five were signed. The last one was Cork at 15:00.',
    next: 'See today',
  },
  {
    name: 'Tuesday, 15 December',
    signed: ['7:30', '8:15', '9:00', '9:45', '10:30', '11:15', '13:00', '14:00'],
    title: 'No stops left today',
    note: 'All eight are signed. Tomorrow starts with Dublin at 7:30.',
    next: 'See tomorrow',
  },
];

const openDay = {
  name: 'Wednesday, 16 December',
  stops: [
    { time: '7:30', place: 'Dublin, office', load: '12 docking stations' },
    { time: '9:15', place: 'Dublin, warehouse', load: '3 servers' },
    { time: '13:00', place: 'Cork, data center', load: '2 switches' },
    { time: '14:30', place: 'Cork, office', load: '6 laptops' },
  ],
};

type DoneDay = (typeof doneDays)[number];

const SignedStops = ({ times }: { times: string[] }) => (
  <div
    aria-hidden="true"
    className="relative flex @max-sm:gap-2.5 gap-4 before:absolute before:inset-x-2 before:top-1/2 before:h-0.5 before:-translate-y-1/2 before:bg-success"
  >
    {times.map((time) => (
      <span
        className="relative flex size-5 items-center justify-center rounded-full bg-success text-background"
        key={time}
      >
        <CheckIcon className="size-3" strokeWidth={3} />
      </span>
    ))}
  </div>
);

const NoStops = ({ day, onNext }: { day: DoneDay; onNext: () => void }) => (
  <Empty className="min-h-70 px-4 pt-6 pb-12 md:pt-6 md:pb-12">
    <EmptyHeader className="max-w-58">
      <EmptyMedia>
        <SignedStops times={day.signed} />
      </EmptyMedia>
      <EmptyTitle className="font-semibold text-base">{day.title}</EmptyTitle>
      <EmptyDescription>{day.note}</EmptyDescription>
    </EmptyHeader>
    <EmptyContent>
      <Button onClick={onNext} variant="outline">
        {day.next}
      </Button>
    </EmptyContent>
  </Empty>
);

const OpenStops = () => (
  <ul className="min-h-70">
    {openDay.stops.map(({ time, place, load }) => (
      <li className="flex h-14 items-center gap-3 border-t px-4" key={time}>
        <p className="w-10 shrink-0 text-right text-muted-foreground text-sm tabular-nums">
          {time}
        </p>
        <div className="min-w-0">
          <p className="truncate font-medium text-sm leading-5">{place}</p>
          <p className="truncate text-muted-foreground text-xs leading-4">{load}</p>
        </div>
      </li>
    ))}
  </ul>
);

export function Empty4() {
  const [dayIndex, setDayIndex] = useState(1);
  const doneDay = doneDays.at(dayIndex);

  return (
    <div className="@container w-full max-w-md overflow-hidden rounded-2xl border bg-background shadow-xs/5">
      <div className="flex h-14 items-center justify-between px-2">
        <Button
          aria-label="Day before"
          disabled={dayIndex === 0}
          onClick={() => setDayIndex(dayIndex - 1)}
          size="icon"
          variant="ghost"
        >
          <ChevronLeftIcon aria-hidden="true" />
        </Button>
        <p aria-live="polite" className="font-semibold text-sm">
          {doneDay?.name ?? openDay.name}
        </p>
        <Button
          aria-label="Day after"
          disabled={doneDay === undefined}
          onClick={() => setDayIndex(dayIndex + 1)}
          size="icon"
          variant="ghost"
        >
          <ChevronRightIcon aria-hidden="true" />
        </Button>
      </div>
      {doneDay ? <NoStops day={doneDay} onNext={() => setDayIndex(dayIndex + 1)} /> : <OpenStops />}
    </div>
  );
}
