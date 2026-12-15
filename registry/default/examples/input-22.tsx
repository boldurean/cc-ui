'use client';

import { CalendarIcon, ClockIcon } from 'lucide-react';
import { useId, useState } from 'react';
import { Button } from '@/registry/default/ui/button';
import { Calendar } from '@/registry/default/ui/calendar';
import { Card, CardAction, CardHeader, CardPanel, CardTitle } from '@/registry/default/ui/card';
import { Field, FieldLabel } from '@/registry/default/ui/field';
import { InputGroup, InputGroupAddon, InputGroupInput } from '@/registry/default/ui/input-group';
import { Popover, PopoverPopup, PopoverTrigger } from '@/registry/default/ui/popover';

const today = new Date(2026, 11, 15);
const tomorrow = new Date(2026, 11, 16);
const thursday = new Date(2026, 11, 17);

const months = 'jan feb mar apr may jun jul aug sep oct nov dec'.split(' ');
const weekday = new Intl.DateTimeFormat('en-GB', { weekday: 'short' });
const dayAndMonth = new Intl.DateTimeFormat('en-GB', { day: 'numeric', month: 'long' });

const textOf = (day: Date) => `${weekday.format(day)}, ${dayAndMonth.format(day)}`;
const isWeekend = (day: Date) => day.getDay() % 6 === 0;

// Reads “18 dec” as well as “Fri, 18 December”. A month before December is in the next year.
const dayFrom = (text: string) => {
  const found = /(\d{1,2}) ([a-z]{3})/i.exec(text);
  const date = Number(found?.at(1));
  const month = months.indexOf(found?.at(2)?.toLowerCase() ?? '');
  const day = new Date(month === 11 ? 2026 : 2027, month, date);
  const fits = month !== -1 && day.getDate() === date && day >= tomorrow && !isWeekend(day);
  return fits ? day : undefined;
};

const problemOf = (time: string) => {
  const found = /^(\d{1,2}):([0-5]\d)$/.exec(time.trim());
  const minutes = Number(found?.at(1)) * 60 + Number(found?.at(2));
  if (found === null) return 'Write the time like 9:30';
  return minutes < 8 * 60 || minutes > 16 * 60
    ? 'Closed at that time, Dublin is open from 8:00 to 16:00'
    : undefined;
};

const DateField = () => {
  const [day, setDay] = useState(thursday);
  const [text, setText] = useState(textOf(thursday));
  const [open, setOpen] = useState(false);
  const pick = (next: Date) => {
    setDay(next);
    setText(textOf(next));
    setOpen(false);
  };

  return (
    <Field>
      <FieldLabel>Date</FieldLabel>
      <InputGroup>
        <InputGroupInput
          autoComplete="off"
          onBlur={() => pick(dayFrom(text) ?? day)}
          onValueChange={setText}
          value={text}
        />
        <InputGroupAddon align="inline-end">
          <Popover onOpenChange={setOpen} open={open}>
            <PopoverTrigger
              render={<Button aria-label="Open the calendar" size="icon-xs" variant="ghost" />}
            >
              <CalendarIcon aria-hidden="true" />
            </PopoverTrigger>
            <PopoverPopup align="end">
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
        </InputGroupAddon>
      </InputGroup>
    </Field>
  );
};

export function Input22() {
  const hintId = useId();
  const [time, setTime] = useState('9:30');
  const [checked, setChecked] = useState(false);
  const problem = checked ? problemOf(time) : undefined;
  const wrong = problem !== undefined;

  return (
    <Card className="@container w-full max-w-md">
      <CardHeader>
        <CardTitle>Pickup of old laptops</CardTitle>
        <CardAction className="text-muted-foreground text-sm">6 boxes</CardAction>
      </CardHeader>
      <CardPanel className="flex flex-col gap-2">
        <div className="grid grid-cols-2 gap-3 @max-sm:grid-cols-1">
          <DateField />
          <Field invalid={wrong}>
            <FieldLabel>Time</FieldLabel>
            <InputGroup>
              <InputGroupInput
                aria-describedby={hintId}
                autoComplete="off"
                onBlur={() => setChecked(problemOf(time) !== undefined)}
                onValueChange={setTime}
                value={time}
              />
              <InputGroupAddon align="inline-end">
                <ClockIcon aria-hidden="true" />
              </InputGroupAddon>
            </InputGroup>
          </Field>
        </div>
        <p
          aria-live="polite"
          className={`text-xs ${wrong ? 'text-destructive-foreground' : 'text-muted-foreground'}`}
          id={hintId}
        >
          {problem ?? 'Dublin is open from 8:00 to 16:00'}
        </p>
      </CardPanel>
    </Card>
  );
}
