'use client';

import { CalendarIcon } from 'lucide-react';
import { type KeyboardEvent, type RefObject, useRef, useState } from 'react';
import { Button } from '@/registry/default/ui/button';
import { Calendar } from '@/registry/default/ui/calendar';
import { Field, FieldError, FieldLabel } from '@/registry/default/ui/field';
import { InputGroup, InputGroupAddon, InputGroupInput } from '@/registry/default/ui/input-group';
import { Popover, PopoverPopup, PopoverTrigger } from '@/registry/default/ui/popover';

type Answer = { date?: Date; error?: string; near: Date[] };

const today = new Date(2026, 11, 15);

const shortFormat = new Intl.DateTimeFormat('en-GB', { day: 'numeric', month: 'long' });
const monthFormat = new Intl.DateTimeFormat('en-GB', { month: 'long' });
const fullFormat = new Intl.DateTimeFormat('en-GB', {
  day: 'numeric',
  month: 'long',
  year: 'numeric',
});

const months = Array.from({ length: 12 }, (_, month) =>
  monthFormat.format(new Date(2026, month, 1))
);

// Reads “31 November 2026”. The month may be short, such as “Nov”.
const read = (text: string): Answer => {
  const [, day, name = '', year] = /^(\d{1,2})\s+([a-z]{3,})\s+(\d{4})$/i.exec(text.trim()) ?? [];
  const month = months.findIndex((full) => full.toLowerCase().startsWith(name.toLowerCase()));
  if (name === '' || month < 0 || Number(day) === 0) {
    return { error: 'Write the day like 30 November 2026', near: [] };
  }
  const lastDay = new Date(Number(year), month + 1, 0);
  if (Number(day) <= lastDay.getDate()) {
    return { date: new Date(Number(year), month, Number(day)), near: [] };
  }
  return {
    error: `${months.at(month)} has ${lastDay.getDate()} days. Did you mean one of these?`,
    near: [lastDay, new Date(Number(year), month + 1, 1)],
  };
};

type PickerProps = Answer & {
  anchor: RefObject<HTMLDivElement | null>;
  onPick: (day: Date) => void;
};

const CalendarPopover = ({ anchor, date, near, onPick }: PickerProps) => {
  const [open, setOpen] = useState(false);
  const pick = (next: Date) => {
    onPick(next);
    setOpen(false);
  };

  return (
    <Popover onOpenChange={setOpen} open={open}>
      <PopoverTrigger
        render={<Button aria-label="Open the calendar" size="icon-xs" variant="ghost" />}
      >
        <CalendarIcon aria-hidden="true" />
      </PopoverTrigger>
      <PopoverPopup align="start" anchor={anchor} className="w-(--anchor-width) min-w-64">
        <Calendar
          className="w-full [--cell-size:--spacing(8.5)]"
          classNames={{ day_button: 'mx-auto', month_grid: 'w-full' }}
          defaultMonth={date ?? near.at(-1) ?? today}
          mode="single"
          modifiers={{ near }}
          modifiersClassNames={{
            near: 'not-data-selected:*:bg-accent not-data-selected:*:font-semibold not-data-selected:*:text-foreground',
          }}
          onSelect={pick}
          required
          selected={date}
          today={today}
          weekStartsOn={1}
        />
      </PopoverPopup>
    </Popover>
  );
};

export function DatePicker3() {
  const fieldRef = useRef<HTMLDivElement>(null);
  const [text, setText] = useState('31 November 2026');
  const [checked, setChecked] = useState(text);
  // While people type, the old answer is gone. It comes back when they leave the field.
  const isOpen = text !== checked || text.trim() === '';
  const answer: Answer = isOpen ? { near: [] } : read(text);
  const write = (day: Date) => {
    setText(fullFormat.format(day));
    setChecked(fullFormat.format(day));
  };
  const checkOnEnter = ({ key }: KeyboardEvent) => key === 'Enter' && setChecked(text);

  return (
    <Field className="w-full max-w-82" invalid={answer.error !== undefined} ref={fieldRef}>
      <FieldLabel>Support contract starts</FieldLabel>
      <InputGroup>
        <InputGroupInput
          autoComplete="off"
          onBlur={() => setChecked(text)}
          onChange={({ target }) => setText(target.value)}
          onKeyDown={checkOnEnter}
          placeholder="e.g. 30 November 2026"
          value={text}
        />
        <InputGroupAddon align="inline-end">
          <CalendarPopover {...answer} anchor={fieldRef} onPick={write} />
        </InputGroupAddon>
      </InputGroup>
      <div aria-live="polite" className="flex w-full flex-col gap-2 empty:-mt-2">
        {answer.error && <FieldError errors={[answer.error]} />}
        {answer.near.length > 0 && (
          <ul aria-label="Days close to it" className="flex flex-wrap gap-2">
            {answer.near.map((day) => (
              <li key={day.getTime()}>
                <Button
                  className="font-normal"
                  onClick={() => write(day)}
                  size="sm"
                  variant="outline"
                >
                  {shortFormat.format(day)}
                </Button>
              </li>
            ))}
          </ul>
        )}
      </div>
    </Field>
  );
}
