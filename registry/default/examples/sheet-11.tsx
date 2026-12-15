'use client';

import { ChevronRightIcon, ClockIcon, DatabaseBackupIcon } from 'lucide-react';
import { useState } from 'react';
import { Button } from '@/registry/default/ui/button';
import { Field, FieldError, FieldLabel } from '@/registry/default/ui/field';
import { InputGroup, InputGroupAddon, InputGroupInput } from '@/registry/default/ui/input-group';
import {
  Select,
  SelectItem,
  SelectPopup,
  SelectTrigger,
  SelectValue,
} from '@/registry/default/ui/select';
import {
  Sheet,
  SheetDescription,
  SheetFooter,
  SheetHeader,
  SheetPanel,
  SheetPopup,
  SheetTitle,
  SheetTrigger,
} from '@/registry/default/ui/sheet';
import { Spinner } from '@/registry/default/ui/spinner';

const everyNight = { value: 'nights', label: 'Every night', days: [0, 1, 2, 3, 4, 5, 6] };
const rhythms = [
  everyNight,
  { value: 'workdays', label: 'Monday to Friday', days: [1, 2, 3, 4, 5] },
  { value: 'sundays', label: 'Every Sunday', days: [0] },
];

type Rhythm = typeof everyNight;

// Now is Tuesday 15 December 2026, 14:20.
const nowMinutes = 14 * 60 + 20;
const dayAfter = (days: number) => new Date(Date.UTC(2026, 11, 15 + days));
const write = (weekday: 'long' | 'short') =>
  new Intl.DateTimeFormat('en-GB', { weekday, timeZone: 'UTC' });
const longDay = write('long');
const shortDay = write('short');

const minutesOf = (time: string) => {
  const found = /^([01]?\d|2[0-3]):([0-5]\d)$/.exec(time.trim());
  return found === null ? undefined : Number(found.at(1)) * 60 + Number(found.at(2));
};

const timeText = (minutes: number) =>
  `${Math.floor(minutes / 60)}:${String(minutes % 60).padStart(2, '0')}`;

// 22 days always hold three runs, also when there is one a week.
const nextRuns = (days: number[], start: number) =>
  Array.from({ length: 22 }, (_, ahead) => ({ ahead, wait: ahead * 1440 + start - nowMinutes }))
    .filter(({ ahead, wait }) => wait > 0 && days.includes(dayAfter(ahead).getUTCDay()))
    .slice(0, 3);

type Run = ReturnType<typeof nextRuns>[number];

// Tonight starts at 18:00 and ends at 6:00 in the morning.
const closeDays = [
  { until: 18 * 60 - nowMinutes, name: 'Today' },
  { until: 1440 + 6 * 60 - nowMinutes, name: 'Tonight' },
];
const dayName = ({ ahead, wait }: Run) =>
  closeDays.find(({ until }) => wait < until)?.name ?? longDay.format(dayAfter(ahead));
const waitText = (run: Run) =>
  run.wait < 1440
    ? `In ${Math.floor(run.wait / 60)} h ${run.wait % 60} min`
    : `In ${run.ahead} ${run.ahead === 1 ? 'night' : 'nights'}`;

const lastNights = [
  { day: 2, minutes: 26 },
  { day: 3, minutes: 27 },
  { day: 4, minutes: 26 },
  { day: 5, minutes: 31 },
  { day: 6, minutes: 28 },
  { day: 7, minutes: 21 },
  { day: 8, minutes: 21 },
  { day: 9, minutes: 31 },
  { day: 10, minutes: 33 },
  { day: 11, minutes: 32 },
  { day: 12, minutes: 36 },
  { day: 13, minutes: 34 },
  { day: 14, minutes: 25 },
  { day: 15, minutes: 38 },
];

const RunRow = ({ run, start }: { run: Run; start: number }) => {
  const day = dayAfter(run.ahead);

  return (
    <li className="group flex items-center gap-3 text-sm">
      <span
        aria-hidden="true"
        className="flex size-10 shrink-0 flex-col items-center justify-center rounded-lg bg-muted leading-none group-first:bg-primary group-first:text-primary-foreground"
      >
        <span className="text-[.6875rem] leading-3.5">{shortDay.format(day)}</span>
        <span className="font-semibold tabular-nums">{day.getUTCDate()}</span>
      </span>
      <span className="flex-1 font-medium">
        {dayName(run)}, {timeText(start)}
      </span>
      <span className="text-muted-foreground tabular-nums">{waitText(run)}</span>
    </li>
  );
};

const LastNights = () => (
  <div className="flex flex-col gap-3">
    <p className="flex justify-between gap-4 text-sm">
      <span className="font-medium">Last 14 nights</span>
      <span className="text-muted-foreground">All went well</span>
    </p>
    <div aria-hidden="true" className="flex h-8 items-end gap-1.5">
      {lastNights.map(({ day, minutes }) => (
        <span
          className="flex-1 rounded-sm bg-foreground/16"
          key={day}
          style={{ height: `${(minutes / 38) * 100}%` }}
        />
      ))}
    </div>
  </div>
);

type TimeFieldProps = { start: number; onChange: (start: number) => void };

const TimeField = ({ start, onChange }: TimeFieldProps) => {
  const [text, setText] = useState(timeText(start));
  const wrong = minutesOf(text) === undefined;
  const type = (next: string) => {
    setText(next);
    onChange(minutesOf(next) ?? start);
  };

  return (
    <Field className="w-28 shrink-0" invalid={wrong}>
      <FieldLabel>Starts at</FieldLabel>
      <InputGroup>
        <InputGroupInput autoComplete="off" onValueChange={type} value={text} />
        <InputGroupAddon align="inline-end">
          <ClockIcon aria-hidden="true" />
        </InputGroupAddon>
      </InputGroup>
      <FieldError errors={wrong ? ['Like 2:00 or 23:30'] : []} />
    </Field>
  );
};

type RhythmFieldProps = { rhythm: Rhythm; onChange: (rhythm: Rhythm) => void };

const RhythmField = ({ rhythm, onChange }: RhythmFieldProps) => (
  <Field className="min-w-0 flex-1">
    <FieldLabel>Runs</FieldLabel>
    <Select onValueChange={(next: Rhythm | null) => onChange(next ?? rhythm)} value={rhythm}>
      <SelectTrigger className="min-w-0">
        <SelectValue />
      </SelectTrigger>
      <SelectPopup>
        {rhythms.map((option) => (
          <SelectItem key={option.value} value={option}>
            {option.label}
          </SelectItem>
        ))}
      </SelectPopup>
    </Select>
  </Field>
);

const JobFooter = () => {
  const [running, setRunning] = useState(false);

  return (
    <SheetFooter className="flex-row items-center justify-between">
      <p
        aria-live="polite"
        className="flex min-w-0 items-center gap-2 text-muted-foreground text-sm"
      >
        {running ? <Spinner aria-hidden="true" /> : null}
        {running ? 'Copying 42 servers' : 'Last night took 38 minutes'}
      </p>
      <Button onClick={() => setRunning(!running)} variant="outline">
        {running ? 'Stop' : 'Run now'}
      </Button>
    </SheetFooter>
  );
};

const JobRow = ({ when }: { when: string }) => (
  <SheetTrigger className="flex w-full max-w-82 cursor-pointer items-center gap-3 rounded-xl border bg-background p-3 text-start shadow-xs/5 outline-none transition-colors hover:bg-muted/72 focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-1 focus-visible:ring-offset-background">
    <DatabaseBackupIcon aria-hidden="true" className="mx-1 size-4.5 text-muted-foreground" />
    <span className="flex min-w-0 flex-1 flex-col">
      <span className="font-medium text-sm leading-5">Night backup</span>
      <span className="text-muted-foreground text-xs leading-4">{when}</span>
    </span>
    <ChevronRightIcon aria-hidden="true" className="size-4 text-muted-foreground" />
  </SheetTrigger>
);

export function Sheet11() {
  const [rhythm, setRhythm] = useState(everyNight);
  const [start, setStart] = useState(2 * 60);

  return (
    <Sheet>
      <JobRow when={`${rhythm.label}, ${timeText(start)}`} />
      <SheetPopup>
        <SheetHeader>
          <SheetTitle>Night backup</SheetTitle>
          <SheetDescription>Copies 42 servers from Dublin to Cork</SheetDescription>
        </SheetHeader>
        <SheetPanel className="flex flex-col gap-6">
          <div className="flex gap-3">
            <RhythmField onChange={setRhythm} rhythm={rhythm} />
            <TimeField onChange={setStart} start={start} />
          </div>
          <div className="flex flex-col gap-3">
            <p className="font-medium text-sm">Next three times</p>
            <ul aria-live="polite" className="flex flex-col gap-3">
              {nextRuns(rhythm.days, start).map((run) => (
                <RunRow key={run.ahead} run={run} start={start} />
              ))}
            </ul>
          </div>
          <LastNights />
        </SheetPanel>
        <JobFooter />
      </SheetPopup>
    </Sheet>
  );
}
