'use client';

import { CalendarIcon, CircleAlertIcon, CircleCheckIcon } from 'lucide-react';
import { type RefObject, useRef, useState } from 'react';
import { Alert, AlertAction, AlertDescription, AlertTitle } from '@/registry/default/ui/alert';
import { Button } from '@/registry/default/ui/button';
import { Calendar } from '@/registry/default/ui/calendar';
import {
  Card,
  CardAction,
  CardDescription,
  CardFooter,
  CardHeader,
  CardPanel,
  CardTitle,
} from '@/registry/default/ui/card';
import { Field, FieldLabel } from '@/registry/default/ui/field';
import { Label } from '@/registry/default/ui/label';
import { Popover, PopoverPopup, PopoverTrigger } from '@/registry/default/ui/popover';
import {
  Select,
  SelectItem,
  SelectPopup,
  SelectTrigger,
  SelectValue,
} from '@/registry/default/ui/select';

// How many days the server is on its way to each site.
const daysTo = { 'Dublin, Hall 1': 14, 'Cork, Hall 1': 16, 'Leeds, Hall 1': 6 };

type Site = keyof typeof daysTo;

const today = new Date(2026, 11, 15);
const closed = [{ dayOfWeek: [0, 6] }, new Date(2026, 11, 25), new Date(2027, 0, 1)];

const weekdayFormat = new Intl.DateTimeFormat('en-GB', { weekday: 'long' });
const dayFormat = new Intl.DateTimeFormat('en-GB', { day: 'numeric', month: 'long' });

const nameOf = (day: Date) => `${weekdayFormat.format(day)} ${dayFormat.format(day)}`;
const firstDayIn = (site: Site) => new Date(2026, 11, 15 + daysTo[site]);

// Rounded, because a day is an hour shorter or longer when the clocks change.
const daysBetween = (from: Date, to: Date) =>
  Math.round((to.getTime() - from.getTime()) / 86_400_000);

const verdictOn = (missing: number) => {
  if (missing > 0) return `${missing} ${missing === 1 ? 'day' : 'days'} too soon`;
  return missing === 0 ? 'Just in time' : 'In time';
};

type SiteFieldProps = { site: Site; onChange: (site: Site) => void };

const SiteField = ({ site, onChange }: SiteFieldProps) => (
  <Field>
    <FieldLabel>Deliver to</FieldLabel>
    <Select onValueChange={(next) => onChange(next ?? site)} value={site}>
      <SelectTrigger>
        <SelectValue />
      </SelectTrigger>
      <SelectPopup>
        {Object.keys(daysTo).map((name) => (
          <SelectItem key={name} value={name}>
            {name}
          </SelectItem>
        ))}
      </SelectPopup>
    </Select>
  </Field>
);

type DayProps = { day: Date; firstDay: Date; onChange: (day: Date) => void };
type DayFieldProps = DayProps & { triggerRef: RefObject<HTMLButtonElement | null> };

const DayField = ({ day, firstDay, onChange, triggerRef }: DayFieldProps) => {
  const [open, setOpen] = useState(false);
  const pick = (next: Date) => {
    onChange(next);
    setOpen(false);
  };

  return (
    <div className="flex flex-col items-start gap-2">
      <Label htmlFor="needed-by" id="needed-by-label">
        Needed by
      </Label>
      <Popover onOpenChange={setOpen} open={open}>
        <PopoverTrigger
          aria-describedby="needed-by-note"
          aria-invalid={day < firstDay || undefined}
          aria-labelledby="needed-by-label needed-by"
          id="needed-by"
          ref={triggerRef}
          render={
            <Button
              className="w-full justify-start font-normal *:data-[slot=button-label]:min-w-0 aria-invalid:border-destructive/36"
              variant="outline"
            />
          }
        >
          <CalendarIcon aria-hidden="true" />
          <span className="truncate">
            {nameOf(day)} {day.getFullYear()}
          </span>
        </PopoverTrigger>
        <PopoverPopup align="start" className="w-(--anchor-width) min-w-64 max-w-82">
          <Calendar
            className="w-full [--cell-size:--spacing(8.5)]"
            classNames={{
              day: 'h-[calc(var(--cell-size)+--spacing(1))] py-0.5',
              day_button: 'mx-auto',
              month_grid: 'w-full',
            }}
            defaultMonth={day}
            disabled={[{ before: firstDay }, ...closed]}
            mode="single"
            onSelect={pick}
            required
            selected={day}
            startMonth={today}
            today={today}
            weekStartsOn={1}
          />
        </PopoverPopup>
      </Popover>
    </div>
  );
};

type DayNoteProps = DayProps & { days: number };

const DayNote = ({ day, days, firstDay, onChange }: DayNoteProps) => {
  const missing = daysBetween(day, firstDay);
  const isLate = missing > 0;

  return (
    <Alert
      id="needed-by-note"
      role={isLate ? 'alert' : 'note'}
      variant={isLate ? 'error' : 'default'}
    >
      {isLate ? <CircleAlertIcon aria-hidden="true" /> : <CircleCheckIcon aria-hidden="true" />}
      <AlertTitle>{verdictOn(missing)}</AlertTitle>
      <AlertDescription>
        It takes {days} days to come. The first day is {nameOf(firstDay)}.
      </AlertDescription>
      <AlertAction>
        <Button
          disabled={missing === 0}
          focusableWhenDisabled
          onClick={() => onChange(firstDay)}
          size="sm"
          variant="outline"
        >
          Use {dayFormat.format(firstDay)}
        </Button>
      </AlertAction>
    </Alert>
  );
};

export function DatePicker8() {
  const dayRef = useRef<HTMLButtonElement>(null);
  const [site, setSite] = useState<Site>('Dublin, Hall 1');
  const [day, setDay] = useState(new Date(2026, 11, 21));
  const firstDay = firstDayIn(site);
  const isLate = day < firstDay;
  // A day that is too soon orders nothing. The focus shows where to go, the note says why.
  const order = () => isLate && dayRef.current?.focus({ focusVisible: true });

  return (
    <Card className="w-full max-w-md">
      <CardHeader>
        <CardTitle>GPU server, 4U</CardTitle>
        <CardDescription>SR-440 from Hartmann</CardDescription>
        <CardAction className="self-start font-medium text-sm tabular-nums">€38,000</CardAction>
      </CardHeader>
      <CardPanel className="flex flex-col gap-4">
        <SiteField onChange={setSite} site={site} />
        <DayField day={day} firstDay={firstDay} onChange={setDay} triggerRef={dayRef} />
        <DayNote day={day} days={daysTo[site]} firstDay={firstDay} onChange={setDay} />
      </CardPanel>
      <CardFooter>
        <CardDescription aria-live="polite">
          {isLate ? 'The day has to change first' : `Comes by ${dayFormat.format(day)}`}
        </CardDescription>
        <Button onClick={order}>Place order</Button>
      </CardFooter>
    </Card>
  );
}
