'use client';

import { defaultDateLib, labelDayButton } from '@daypicker/react';
import { useState } from 'react';
import { Button } from '@/registry/default/ui/button';
import { Calendar } from '@/registry/default/ui/calendar';
import {
  Card,
  CardDescription,
  CardFooter,
  CardHeader,
  CardPanel,
  CardTitle,
} from '@/registry/default/ui/card';
import { RadioGroupPrimitive, RadioPrimitive } from '@/registry/default/ui/radio-group';
import { SegmentedControl, SegmentedControlItem } from '@/registry/default/ui/segmented-control';

const today = new Date(2026, 11, 15);
const january = new Date(2027, 0, 1);

// Every Tuesday of 2027.
const tuesdays = Array.from({ length: 52 }, (_, week) => new Date(2027, 0, 5 + week * 7));

const rhythms = {
  weekly: { name: 'Weekly', when: 'on Tuesdays', takes: () => true },
  other: {
    name: '2 weeks',
    when: 'every other Tuesday',
    takes: (_: Date, week: number) => week % 2 === 0,
  },
  monthly: {
    name: 'Monthly',
    when: 'on the first Tuesday',
    takes: (day: Date) => day.getDate() <= 7,
  },
};

type Rhythm = keyof typeof rhythms;

const monthFormat = new Intl.DateTimeFormat('en-GB', { month: 'long' });
const dayFormat = new Intl.DateTimeFormat('en-GB', { day: 'numeric', month: 'long' });

const has = (days: Date[], day: Date) => days.some((one) => defaultDateLib.isSameDay(one, day));
const without = (days: Date[], gone: Date[]) => days.filter((day) => !has(gone, day));
const turn = (days: Date[], day: Date) => (has(days, day) ? without(days, [day]) : [...days, day]);

const checksIn = (month: Date, checks: Date[]) => {
  const count = checks.filter((day) => defaultDateLib.isSameMonth(day, month)).length;
  return `${count === 0 ? 'No' : count} ${count === 1 ? 'check' : 'checks'} in ${monthFormat.format(month)}`;
};

const skippedText = (days: Date[]) => {
  if (days.length > 1) return `${days.length} checks are skipped`;
  return days.map((day) => `${dayFormat.format(day)} is skipped`).at(0) ?? 'No check is skipped';
};

type RhythmPickerProps = { rhythm: Rhythm; onPick: (rhythm: Rhythm) => void };

const RhythmPicker = ({ rhythm, onPick }: RhythmPickerProps) => (
  <SegmentedControl
    aria-label="How often"
    className="w-full"
    render={
      <RadioGroupPrimitive onValueChange={(value) => onPick(value as Rhythm)} value={rhythm} />
    }
  >
    {Object.entries(rhythms).map(([id, { name }]) => (
      <SegmentedControlItem
        className="flex-1 @max-2xs:px-1 @max-2xs:text-sm"
        key={id}
        render={<RadioPrimitive.Root value={id} />}
      >
        {name}
      </SegmentedControlItem>
    ))}
  </SegmentedControl>
);

// The button stays when there is nothing to put back, so it keeps its place and the focus.
const SkippedLine = ({ days, onBack }: { days: Date[]; onBack: () => void }) => (
  <div className="flex min-h-14 items-center justify-between gap-3 border-t pt-3 text-sm">
    <p aria-live="polite" className={days.length === 0 ? 'text-muted-foreground' : undefined}>
      {skippedText(days)}
    </p>
    <Button
      className="data-disabled:pointer-events-none"
      disabled={days.length === 0}
      focusableWhenDisabled
      onClick={onBack}
      size="sm"
      variant="outline"
    >
      {days.length > 1 ? 'Put them back' : 'Put it back'}
    </Button>
  </div>
);

export function Calendar17() {
  const [rhythm, setRhythm] = useState<Rhythm>('weekly');
  const [month, setMonth] = useState(january);
  const [skipped, setSkipped] = useState([new Date(2027, 0, 19)]);
  const [extra, setExtra] = useState<Date[]>([]);
  const planned = tuesdays.filter(rhythms[rhythm].takes);
  const off = planned.filter((day) => has(skipped, day));
  const checks = [...without(planned, skipped), ...without(extra, planned)];
  // A press skips a planned check, and adds one on any other day.
  const press = (day: Date) =>
    has(planned, day) ? setSkipped(turn(skipped, day)) : setExtra(turn(extra, day));

  return (
    <Card className="@container w-full max-w-82">
      <CardHeader className="@max-2xs:px-4">
        <CardTitle>Check the server room</CardTitle>
        <CardDescription aria-live="polite">Cork, {rhythms[rhythm].when} at 9:00</CardDescription>
      </CardHeader>
      <CardPanel className="flex flex-col gap-3 @max-2xs:px-4">
        <RhythmPicker onPick={setRhythm} rhythm={rhythm} />
        <Calendar
          className="w-full [--cell-size:--spacing(8.5)]"
          classNames={{
            day_button: 'mx-auto w-full max-w-(--cell-size)',
            month_grid: 'w-full',
            weekday: 'nth-2:text-foreground',
          }}
          disabled={{ before: new Date(2026, 11, 16) }}
          endMonth={new Date(2027, 11)}
          labels={{
            labelDayButton: (date, ...rest) =>
              `${labelDayButton(date, ...rest)}${has(off, date) ? ', skipped' : ''}`,
          }}
          mode="multiple"
          modifiers={{ skipped: off }}
          modifiersClassNames={{
            skipped:
              '*:border *:border-foreground/40 *:border-dashed *:text-muted-foreground *:line-through',
          }}
          month={month}
          onMonthChange={setMonth}
          onSelect={(_, day) => press(day)}
          selected={checks}
          startMonth={today}
          today={today}
          weekStartsOn={1}
        />
        <SkippedLine days={off} onBack={() => setSkipped(without(skipped, off))} />
      </CardPanel>
      <CardFooter>
        <CardDescription aria-live="polite">{checksIn(month, checks)}</CardDescription>
        <Button>Save</Button>
      </CardFooter>
    </Card>
  );
}
