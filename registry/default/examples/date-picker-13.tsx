'use client';

import { CalendarIcon } from 'lucide-react';
import { type KeyboardEvent, useRef, useState } from 'react';
import { Button } from '@/registry/default/ui/button';
import { Calendar } from '@/registry/default/ui/calendar';
import { Field, FieldDescription, FieldError, FieldLabel } from '@/registry/default/ui/field';
import { InputGroup, InputGroupAddon, InputGroupInput } from '@/registry/default/ui/input-group';
import { Kbd } from '@/registry/default/ui/kbd';
import { Popover, PopoverPopup, PopoverTrigger } from '@/registry/default/ui/popover';
import {
  Select,
  SelectItem,
  SelectPopup,
  SelectTrigger,
  SelectValue,
} from '@/registry/default/ui/select';

const today = new Date(2026, 11, 15);
const suppliers = ['Northlink', 'Hartmann'];

const weekdayFormat = new Intl.DateTimeFormat('en-GB', { weekday: 'long' });
const monthFormat = new Intl.DateTimeFormat('en-GB', { month: 'long' });
const dayFormat = new Intl.DateTimeFormat('en-GB', {
  day: 'numeric',
  month: 'long',
  year: 'numeric',
});

const months = Array.from({ length: 12 }, (_, month) =>
  monthFormat.format(new Date(2026, month, 1)).toLowerCase()
);

// Reads “20 jan” and “20 January 2027”. Without a year it is the next such day.
const read = (text: string) => {
  const [, day = '', name = '', year] =
    /^(\d{1,2})\s*([a-z]{3,})\s*(\d{4})?$/.exec(text.trim().toLowerCase()) ?? [];
  const month = months.findIndex((full) => name !== '' && full.startsWith(name));
  const years = year ? [Number(year)] : [0, 1, 2].map((ahead) => today.getFullYear() + ahead);
  return years
    .map((full) => new Date(full, month, Number(day)))
    .filter((date) => date.getMonth() === month && (year !== undefined || date >= today))
    .at(0);
};

// Rounded, because a day is an hour shorter or longer when the clocks change.
const distanceTo = (day: Date) => {
  const days = Math.round((day.getTime() - today.getTime()) / 86_400_000);
  if (days === 0) return 'today';
  const count = `${Math.abs(days)} ${Math.abs(days) === 1 ? 'day' : 'days'}`;
  return days > 0 ? `in ${count}` : `${count} ago`;
};

const SupplierField = () => (
  <Field>
    <FieldLabel>Bought from</FieldLabel>
    <Select defaultValue={suppliers.at(0)}>
      <SelectTrigger>
        <SelectValue />
      </SelectTrigger>
      <SelectPopup>
        {suppliers.map((name) => (
          <SelectItem key={name} value={name}>
            {name}
          </SelectItem>
        ))}
      </SelectPopup>
    </Select>
  </Field>
);

const TypedDay = ({ typed, hint }: { typed: Date | undefined; hint: boolean }) => (
  <p
    aria-live="polite"
    className="-mx-2 -mt-2 mb-2 flex h-10 items-center justify-between gap-3 border-b px-4 text-sm"
  >
    {typed ? (
      `${weekdayFormat.format(typed)} ${dayFormat.format(typed)}`
    ) : (
      <span className="text-muted-foreground">Write it like 20 jan</span>
    )}
    {typed && hint && <Kbd>Enter</Kbd>}
  </p>
);

type EndCalendarProps = {
  day: Date;
  typed: Date | undefined;
  month: Date;
  onMonthChange: (month: Date) => void;
  onPick: (day: Date) => void;
};

// The day taken is filled. A typed one has a line around it until Enter takes it.
const EndCalendar = ({ day, typed, month, onMonthChange, onPick }: EndCalendarProps) => (
  <Calendar
    className="w-full [--cell-size:--spacing(8.5)]"
    classNames={{
      day: 'h-[calc(var(--cell-size)+--spacing(1))] py-0.5',
      day_button: 'mx-auto',
      month_grid: 'w-full',
    }}
    mode="single"
    modifiers={{ typed: typed ?? false }}
    modifiersClassNames={{
      typed:
        'not-data-selected:*:border not-data-selected:*:border-primary not-data-selected:*:bg-primary/8 not-data-selected:*:font-semibold not-data-selected:*:text-primary',
    }}
    month={month}
    onMonthChange={onMonthChange}
    onSelect={onPick}
    required
    selected={day}
    today={today}
    weekStartsOn={1}
  />
);

const EndField = () => {
  const groupRef = useRef<HTMLDivElement>(null);
  const [day, setDay] = useState(new Date(2027, 0, 20));
  const [text, setText] = useState(dayFormat.format(day));
  const [month, setMonth] = useState(day);
  const [isWrong, setIsWrong] = useState(false);
  const [openBy, setOpenBy] = useState<'typing' | 'button'>();
  const typed = read(text);

  const write = (next: string) => {
    setText(next);
    setMonth(read(next) ?? month);
    setIsWrong(false);
    setOpenBy(next.trim() === '' ? undefined : 'typing');
  };
  const take = (next: Date | undefined) => {
    setDay(next ?? day);
    setText(next ? dayFormat.format(next) : text);
    setMonth(next ?? month);
    setIsWrong(next === undefined);
  };
  const pick = (next: Date | undefined) => {
    take(next);
    setOpenBy(undefined);
  };
  const takeOnEnter = ({ key }: KeyboardEvent) => key === 'Enter' && pick(typed);

  return (
    <Field invalid={isWrong}>
      <FieldLabel>Ends on</FieldLabel>
      <InputGroup ref={groupRef}>
        <InputGroupInput
          autoComplete="off"
          onBlur={() => take(typed)}
          onChange={({ target }) => write(target.value)}
          onKeyDown={takeOnEnter}
          placeholder="e.g. 20 jan"
          value={text}
        />
        <InputGroupAddon align="inline-end">
          <Popover
            onOpenChange={(open) => setOpenBy(open ? 'button' : undefined)}
            open={openBy !== undefined}
          >
            <PopoverTrigger
              render={<Button aria-label="Open the calendar" size="icon-xs" variant="ghost" />}
            >
              <CalendarIcon aria-hidden="true" />
            </PopoverTrigger>
            <PopoverPopup
              align="start"
              anchor={groupRef}
              className="w-(--anchor-width) min-w-64 max-w-78"
              // While people type, the cursor stays in the field.
              initialFocus={openBy === 'typing' ? false : undefined}
            >
              <TypedDay hint={openBy === 'typing'} typed={typed} />
              <EndCalendar
                day={day}
                month={month}
                onMonthChange={setMonth}
                onPick={pick}
                typed={typed}
              />
            </PopoverPopup>
          </Popover>
        </InputGroupAddon>
      </InputGroup>
      {isWrong ? (
        <FieldError errors={['Write the day like 20 January 2027']} />
      ) : (
        <FieldDescription aria-live="polite">
          {weekdayFormat.format(day)}, {distanceTo(day)}
        </FieldDescription>
      )}
    </Field>
  );
};

export function DatePicker13() {
  return (
    <div className="flex w-full max-w-md flex-col gap-4">
      <div>
        <p className="font-medium text-sm leading-5">Firewall license</p>
        <p className="text-muted-foreground text-xs leading-4">FW-100, server room in Dublin</p>
      </div>
      <SupplierField />
      <EndField />
    </div>
  );
}
