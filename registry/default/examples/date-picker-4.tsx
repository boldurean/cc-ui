'use client';

import { cn } from 'cn';
import { CalendarIcon } from 'lucide-react';
import { useState } from 'react';
import { Avatar, AvatarFallback } from '@/registry/default/ui/avatar';
import { Button } from '@/registry/default/ui/button';
import { Calendar } from '@/registry/default/ui/calendar';
import { Card, CardDescription, CardFooter, CardPanel } from '@/registry/default/ui/card';
import { Field, FieldLabel } from '@/registry/default/ui/field';
import { Label } from '@/registry/default/ui/label';
import { Popover, PopoverPopup, PopoverTrigger } from '@/registry/default/ui/popover';
import { RadioGroupPrimitive, RadioPrimitive } from '@/registry/default/ui/radio-group';
import { SegmentedControl, SegmentedControlItem } from '@/registry/default/ui/segmented-control';
import {
  Select,
  SelectItem,
  SelectPopup,
  SelectTrigger,
  SelectValue,
} from '@/registry/default/ui/select';
import { Textarea } from '@/registry/default/ui/textarea';

const sites = {
  'Dublin, Hall 1': 'Dublin',
  'Dublin, Hall 2': 'Dublin',
  'Cork, Hall 1': 'Cork',
};

const engineers = {
  'Tim Collins': {
    first: 'Tim',
    initials: 'TC',
    color: 'bg-jade-500/12 text-jade-700 dark:bg-jade-400/16 dark:text-jade-300',
  },
  'Anton Klymko': {
    first: 'Anton',
    initials: 'AK',
    color: 'bg-citron-400/12 text-citron-700 dark:bg-citron-300/16 dark:text-citron-300',
  },
};

type Site = keyof typeof sites;
type Engineer = keyof typeof engineers;

const times = ['9:00', '11:00', '14:00'];

const today = new Date(2026, 11, 15);
const holidays = [new Date(2026, 11, 25), new Date(2027, 0, 1)];

const weekdayFormat = new Intl.DateTimeFormat('en-GB', { weekday: 'long' });
const dayFormat = new Intl.DateTimeFormat('en-GB', { day: 'numeric', month: 'long' });

const EngineerLine = ({ name }: { name: Engineer }) => {
  const { initials, color } = engineers[name];

  return (
    <span className="flex items-center gap-2">
      <Avatar aria-hidden="true" className="[--avatar-size:--spacing(5)]">
        <AvatarFallback className={cn('text-[.5rem]', color)}>{initials}</AvatarFallback>
      </Avatar>
      <span className="truncate">{name}</span>
    </span>
  );
};

type DayFieldProps = { day: Date; onChange: (day: Date) => void };

const DayField = ({ day, onChange }: DayFieldProps) => {
  const [open, setOpen] = useState(false);
  const pick = (next: Date) => {
    onChange(next);
    setOpen(false);
  };

  return (
    <div className="flex min-w-0 flex-col items-start gap-2">
      <Label htmlFor="visit-day" id="visit-day-label">
        Day
      </Label>
      <Popover onOpenChange={setOpen} open={open}>
        <PopoverTrigger
          aria-labelledby="visit-day-label visit-day"
          id="visit-day"
          render={<Button className="w-full justify-start font-normal" variant="outline" />}
        >
          <CalendarIcon aria-hidden="true" />
          {dayFormat.format(day)} {day.getFullYear()}
        </PopoverTrigger>
        <PopoverPopup align="start" className="w-(--anchor-width) min-w-64">
          <Calendar
            autoFocus
            className="w-full [--cell-size:--spacing(8.5)]"
            classNames={{ day_button: 'mx-auto', month_grid: 'w-full' }}
            defaultMonth={day}
            disabled={[{ before: today }, ...holidays]}
            mode="single"
            onSelect={pick}
            required
            selected={day}
            today={today}
            weekStartsOn={1}
          />
        </PopoverPopup>
      </Popover>
    </div>
  );
};

type SiteFieldProps = { site: Site; onChange: (site: Site) => void };

const SiteField = ({ site, onChange }: SiteFieldProps) => (
  <Field>
    <FieldLabel>Site</FieldLabel>
    <Select onValueChange={(next) => onChange(next ?? site)} value={site}>
      <SelectTrigger>
        <SelectValue />
      </SelectTrigger>
      <SelectPopup>
        {Object.keys(sites).map((name) => (
          <SelectItem key={name} value={name}>
            {name}
          </SelectItem>
        ))}
      </SelectPopup>
    </Select>
  </Field>
);

type EngineerFieldProps = { engineer: Engineer; onChange: (engineer: Engineer) => void };

const EngineerField = ({ engineer, onChange }: EngineerFieldProps) => (
  <Field>
    <FieldLabel>Field engineer</FieldLabel>
    <Select onValueChange={(next) => onChange(next ?? engineer)} value={engineer}>
      <SelectTrigger>
        <SelectValue>{(name: Engineer) => <EngineerLine name={name} />}</SelectValue>
      </SelectTrigger>
      <SelectPopup>
        {(Object.keys(engineers) as Engineer[]).map((name) => (
          <SelectItem key={name} value={name}>
            <EngineerLine name={name} />
          </SelectItem>
        ))}
      </SelectPopup>
    </Select>
  </Field>
);

type TimeFieldProps = { time: string; onChange: (time: string) => void };

const TimeField = ({ time, onChange }: TimeFieldProps) => (
  <div className="flex min-w-0 flex-col gap-2">
    <p className="font-medium text-base/4.5 sm:text-sm/4" id="arrive-at">
      Arrive at
    </p>
    <SegmentedControl
      aria-labelledby="arrive-at"
      className="w-full"
      render={<RadioGroupPrimitive onValueChange={(next) => onChange(String(next))} value={time} />}
    >
      {times.map((name) => (
        <SegmentedControlItem
          className="flex-1 tabular-nums"
          key={name}
          render={<RadioPrimitive.Root value={name} />}
        >
          {name}
        </SegmentedControlItem>
      ))}
    </SegmentedControl>
  </div>
);

export function DatePicker4() {
  const [site, setSite] = useState<Site>('Dublin, Hall 2');
  const [engineer, setEngineer] = useState<Engineer>('Tim Collins');
  const [day, setDay] = useState(new Date(2027, 0, 7));
  const [time, setTime] = useState('11:00');

  return (
    <Card className="@container w-full max-w-2xl">
      <CardPanel className="grid grid-cols-2 gap-x-6 gap-y-5 @max-lg:grid-cols-1">
        <SiteField onChange={setSite} site={site} />
        <DayField day={day} onChange={setDay} />
        <EngineerField engineer={engineer} onChange={setEngineer} />
        <TimeField onChange={setTime} time={time} />
        <Field className="col-span-full">
          <FieldLabel>Work</FieldLabel>
          <Textarea defaultValue="Build and test rack D8. The rack and two rail kits arrive on 6 January." />
        </Field>
      </CardPanel>
      <CardFooter className="@max-sm:flex-wrap">
        <CardDescription aria-live="polite" className="@max-sm:basis-full @max-sm:py-1">
          {engineers[engineer].first} builds a rack in {sites[site]} on {weekdayFormat.format(day)}{' '}
          {dayFormat.format(day)} at {time}
        </CardDescription>
        <Button className="@max-sm:flex-1">Plan visit</Button>
      </CardFooter>
    </Card>
  );
}
