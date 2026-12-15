'use client';

import { cn } from 'cn';
import { useState } from 'react';
import { Button, buttonVariants } from '@/registry/default/ui/button';
import { Calendar } from '@/registry/default/ui/calendar';
import {
  Dialog,
  DialogClose,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogPanel,
  DialogPopup,
  DialogTitle,
  DialogTrigger,
} from '@/registry/default/ui/dialog';
import { RadioGroupPrimitive, RadioPrimitive } from '@/registry/default/ui/radio-group';

const slots = [
  { id: '8', time: '8:00 – 10:00', full: false },
  { id: '10', time: '10:00 – 12:00', full: false },
  { id: '12', time: '12:00 – 14:00', full: false },
  { id: '14', time: '14:00 – 16:00', full: true },
  { id: '16', time: '16:00 – 18:00', full: false },
];

const dayFormat = new Intl.DateTimeFormat('en-GB', {
  weekday: 'long',
  day: 'numeric',
  month: 'long',
});

const isWeekend = (date: Date) => date.getDay() % 6 === 0;

const nextWorkday = (date: Date): Date => {
  const next = new Date(date.getFullYear(), date.getMonth(), date.getDate() + 1);
  return isWeekend(next) ? nextWorkday(next) : next;
};

type SlotsProps = { value: string; onValueChange: (value: string) => void };

// One slot is always chosen, so these are radios that look like buttons.
const Slots = ({ value, onValueChange }: SlotsProps) => (
  <RadioGroupPrimitive
    aria-label="Time"
    className="grid flex-1 grid-cols-2 content-start gap-2 sm:grid-cols-1 sm:pt-9"
    onValueChange={(next) => onValueChange(String(next))}
    value={value}
  >
    {slots.map(({ id, time, full }) => (
      <RadioPrimitive.Root
        className={cn(
          buttonVariants({ variant: 'outline' }),
          'w-full tabular-nums data-checked:border-primary data-checked:bg-primary/8 data-checked:text-primary data-disabled:opacity-64'
        )}
        disabled={full}
        key={id}
        value={id}
      >
        {time}
      </RadioPrimitive.Root>
    ))}
  </RadioGroupPrimitive>
);

export const Dialog12 = () => {
  const [today] = useState(() => new Date());
  const [day, setDay] = useState(() => nextWorkday(today));
  const [slot, setSlot] = useState('10');

  return (
    <Dialog>
      <DialogTrigger render={<Button variant="outline" />}>Pick a delivery slot…</DialogTrigger>
      <DialogPopup className="sm:max-w-119" showCloseButton={false}>
        <DialogHeader>
          <DialogTitle>Pick a delivery slot</DialogTitle>
          <DialogDescription>We deliver to Leeds on working days.</DialogDescription>
        </DialogHeader>
        <DialogPanel className="flex flex-col gap-5 max-sm:items-stretch sm:flex-row">
          <Calendar
            className="max-sm:mx-auto"
            defaultMonth={day}
            disabled={[{ before: nextWorkday(today) }, isWeekend]}
            mode="single"
            onSelect={setDay}
            required
            selected={day}
            weekStartsOn={1}
          />
          <Slots onValueChange={setSlot} value={slot} />
        </DialogPanel>
        <DialogFooter>
          <p className="me-auto self-center ps-2 text-muted-foreground text-sm max-sm:hidden">
            {dayFormat.format(day)}
          </p>
          <DialogClose render={<Button variant="ghost" />}>Cancel</DialogClose>
          <DialogClose render={<Button />}>Book slot</DialogClose>
        </DialogFooter>
      </DialogPopup>
    </Dialog>
  );
};
