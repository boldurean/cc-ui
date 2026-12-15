'use client';

import { useState } from 'react';
import { Button } from '@/registry/default/ui/button';
import { Field, FieldLabel } from '@/registry/default/ui/field';
import { Fieldset, FieldsetLegend } from '@/registry/default/ui/fieldset';
import { Frame, FrameFooter, FrameHeader, FramePanel } from '@/registry/default/ui/frame';
import { Input } from '@/registry/default/ui/input';
import { Switch } from '@/registry/default/ui/switch';

type Day = { name: string; open: boolean; from: string; to: string };

const week: Day[] = [
  { name: 'Monday', open: true, from: '7:00', to: '16:00' },
  { name: 'Tuesday', open: true, from: '7:00', to: '16:00' },
  { name: 'Wednesday', open: true, from: '7:00', to: '16:00' },
  { name: 'Thursday', open: true, from: '7:00', to: '19:00' },
  { name: 'Friday', open: false, from: '7:00', to: '16:00' },
];

// Minutes since midnight, or null when the text is not a time.
const minutesOf = (time: string) => {
  const [, hours, minutes] = /^(\d{1,2}):([0-5]\d)$/.exec(time.trim()) ?? [];
  if (hours === undefined || Number(hours) > 24) return null;
  return Number(hours) * 60 + Number(minutes);
};

// Null means the two times don't make a day.
const hoursOf = ({ from, to }: Day) => {
  const [start, end] = [minutesOf(from), minutesOf(to)];
  if (start === null || end === null || end <= start) return null;
  return (end - start) / 60;
};

const asText = (hours: number) => hours.toLocaleString('en', { maximumFractionDigits: 1 });

const weekHours = (days: Day[]) =>
  days.filter(({ open }) => open).reduce((sum, day) => sum + (hoursOf(day) ?? 0), 0);

const likeMonday = (days: Day[]) => days.map((day) => ({ ...day, ...days.at(0), name: day.name }));

type DayPartProps = { day: Day; onChange: (change: Partial<Day>) => void };

const Times = ({ day, onChange }: DayPartProps) => {
  const wrong = hoursOf(day) === null ? true : undefined;

  return (
    <div className="flex items-center gap-2 @max-sm:order-last @max-sm:basis-full @max-sm:ps-10">
      <Input
        aria-invalid={wrong}
        aria-label={`${day.name}, opens at`}
        className="w-18"
        onValueChange={(from) => onChange({ from })}
        value={day.from}
      />
      <span aria-hidden="true" className="text-muted-foreground">
        –
      </span>
      <Input
        aria-invalid={wrong}
        aria-label={`${day.name}, closes at`}
        className="w-18"
        onValueChange={(to) => onChange({ to })}
        value={day.to}
      />
    </div>
  );
};

const DayHours = ({ day }: { day: Day }) => {
  const hours = hoursOf(day);
  if (!day.open) return <span className="text-muted-foreground">Closed</span>;
  if (hours === null) return <span className="text-destructive-foreground">Check</span>;
  return <span className="text-muted-foreground">{asText(hours)} h</span>;
};

const DayRow = ({ day, onChange }: DayPartProps) => (
  <li className="flex min-h-12 flex-wrap items-center gap-x-2 gap-y-2 border-t px-4 py-2 text-sm first:border-t-0">
    <Field className="min-w-0 flex-1 flex-row items-center gap-3">
      <Switch checked={day.open} onCheckedChange={(open) => onChange({ open })} />
      <FieldLabel className={day.open ? undefined : 'font-normal text-muted-foreground'}>
        {day.name}
      </FieldLabel>
    </Field>
    {day.open && <Times day={day} onChange={onChange} />}
    <span className="min-w-11 text-right tabular-nums">
      <DayHours day={day} />
    </span>
  </li>
);

export function Fieldset3() {
  const [days, setDays] = useState(week);
  const change = (name: string, part: Partial<Day>) =>
    setDays(days.map((day) => (day.name === name ? { ...day, ...part } : day)));

  return (
    <Fieldset className="w-full min-w-0 max-w-md">
      <Frame className="@container">
        <FrameHeader className="h-12 flex-row items-center justify-between gap-4 px-4 py-0">
          <FieldsetLegend className="text-sm">Opening hours</FieldsetLegend>
          <p className="text-muted-foreground text-sm">Dublin</p>
        </FrameHeader>
        <FramePanel className="p-0">
          <ul>
            {days.map((day) => (
              <DayRow day={day} key={day.name} onChange={(part) => change(day.name, part)} />
            ))}
          </ul>
        </FramePanel>
        <FrameFooter className="flex items-center justify-between gap-4 ps-4 pe-1 pt-2 pb-1">
          <p aria-live="polite" className="text-muted-foreground text-sm tabular-nums">
            {asText(weekHours(days))} hours a week
          </p>
          <Button onClick={() => setDays(likeMonday(days))} variant="outline">
            Copy Monday to all
          </Button>
        </FrameFooter>
      </Frame>
    </Fieldset>
  );
}
