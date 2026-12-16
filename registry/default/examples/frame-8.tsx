'use client';

import { CalendarIcon } from 'lucide-react';
import { cn } from 'cn';
import { useId, useState } from 'react';
import { Button } from '@/registry/default/ui/button';
import { Calendar } from '@/registry/default/ui/calendar';
import { Field, FieldDescription, FieldLabel } from '@/registry/default/ui/field';
import {
  Frame,
  FrameFooter,
  FrameHeader,
  FramePanel,
  FrameTitle,
} from '@/registry/default/ui/frame';
import { Input } from '@/registry/default/ui/input';
import { Label } from '@/registry/default/ui/label';
import {
  NumberField,
  NumberFieldGroup,
  NumberFieldInput,
} from '@/registry/default/ui/number-field';
import { Popover, PopoverPopup, PopoverTrigger } from '@/registry/default/ui/popover';
import {
  Select,
  SelectItem,
  SelectPopup,
  SelectTrigger,
  selectTriggerVariants,
  SelectValue,
} from '@/registry/default/ui/select';

const places = ['Dublin, 8 Dock Road', 'Dublin, 4 Dock Lane', 'Cork, 4 Harbour Way'];

const today = new Date(2026, 11, 15);
const tomorrow = new Date(2026, 11, 16);

const dayFormat = new Intl.DateTimeFormat('en-GB', { day: 'numeric', month: 'long' });

const isWeekend = (date: Date) => date.getDay() % 6 === 0;

// Tim drives from Monday to Wednesday, Fergal on the two days after.
const driverOn = (day: Date) => (day.getDay() < 4 ? 'Tim' : 'Fergal');

type DayFieldProps = { day: Date; onChange: (day: Date) => void };

const DayField = ({ day, onChange }: DayFieldProps) => {
  const id = useId();
  const [open, setOpen] = useState(false);
  const pick = (next: Date) => {
    onChange(next);
    setOpen(false);
  };

  return (
    <div className="flex min-w-0 flex-col items-start gap-2">
      <Label htmlFor={id} id={`${id}-label`}>
        Day
      </Label>
      <Popover onOpenChange={setOpen} open={open}>
        <PopoverTrigger
          aria-labelledby={`${id}-label ${id}`}
          className={cn(selectTriggerVariants(), 'min-w-0')}
          id={id}
        >
          {dayFormat.format(day)}
          <CalendarIcon aria-hidden="true" />
        </PopoverTrigger>
        <PopoverPopup align="start">
          <Calendar
            defaultMonth={day}
            disabled={[{ before: tomorrow }, isWeekend]}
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

type DevicesFieldProps = { count: number | null; onChange: (count: number | null) => void };

const DevicesField = ({ count, onChange }: DevicesFieldProps) => {
  const id = useId();

  return (
    <div className="flex flex-col items-start gap-2">
      <Label htmlFor={id}>Old devices</Label>
      <NumberField id={id} locale="en" max={99} min={1} onValueChange={onChange} value={count}>
        <NumberFieldGroup>
          <NumberFieldInput className="text-left" />
        </NumberFieldGroup>
      </NumberField>
    </div>
  );
};

const PlaceField = () => (
  <Field>
    <FieldLabel>Pick up from</FieldLabel>
    <Select defaultValue={places.at(0)}>
      <SelectTrigger>
        <SelectValue />
      </SelectTrigger>
      <SelectPopup>
        {places.map((place) => (
          <SelectItem key={place} value={place}>
            {place}
          </SelectItem>
        ))}
      </SelectPopup>
    </Select>
  </Field>
);

export function Frame8() {
  const [day, setDay] = useState(tomorrow);
  const [devices, setDevices] = useState<number | null>(6);

  return (
    <Frame className="@container w-full max-w-md">
      <FrameHeader className="h-12 flex-row items-center px-4 py-0">
        <FrameTitle>Book a pickup</FrameTitle>
      </FrameHeader>
      <FramePanel className="flex flex-col gap-5 p-4">
        <PlaceField />
        <div className="grid grid-cols-[1fr_7rem] gap-x-3 gap-y-5 @max-sm:grid-cols-1">
          <DayField day={day} onChange={setDay} />
          <DevicesField count={devices} onChange={setDevices} />
        </div>
        <Field>
          <div className="flex w-full items-center justify-between gap-4">
            <FieldLabel>Note for the engineer</FieldLabel>
            <FieldDescription className="text-sm leading-4">Optional</FieldDescription>
          </div>
          <Input placeholder="e.g. Ring the bell at gate 2" />
        </Field>
      </FramePanel>
      <FrameFooter className="flex flex-wrap items-center justify-end gap-2 ps-4 pe-1 pt-2 pb-1">
        <p
          aria-live="polite"
          className="flex-1 text-muted-foreground text-sm @max-sm:basis-full @max-sm:pb-1"
        >
          {driverOn(day)} drives that day
        </p>
        <Button variant="ghost">Cancel</Button>
        <Button disabled={devices === null}>Book pickup</Button>
      </FrameFooter>
    </Frame>
  );
}
