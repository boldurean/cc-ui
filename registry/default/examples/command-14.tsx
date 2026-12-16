'use client';

import { CalendarIcon, CheckIcon, XIcon } from 'lucide-react';
import { type KeyboardEvent, type Ref, type RefObject, useRef, useState } from 'react';
import { Avatar, AvatarFallback } from '@/registry/default/ui/avatar';
import { Badge } from '@/registry/default/ui/badge';
import { Button } from '@/registry/default/ui/button';
import { Calendar } from '@/registry/default/ui/calendar';
import {
  Command,
  CommandEmpty,
  CommandFooter,
  CommandInput,
  CommandItem,
  CommandList,
  CommandPanel,
} from '@/registry/default/ui/command';
import { Popover, PopoverPopup } from '@/registry/default/ui/popover';

type Person = { name: string; initials: string; tone: string };
type Day = { label: string; words: string; date: Date; free: Person[] };
// The start is where the text of the field begins, behind the name of the site.
type Site = { label: string; lastVisit: string; start: string };

const tim: Person = {
  name: 'Tim Collins',
  initials: 'TC',
  tone: 'bg-jade-500/12 text-jade-700 dark:bg-jade-400/16 dark:text-jade-300',
};
const anton: Person = {
  name: 'Anton Klymko',
  initials: 'AK',
  tone: 'bg-citron-400/12 text-citron-700 dark:bg-citron-300/16 dark:text-citron-300',
};

const today = new Date(2026, 11, 15);
const closed = [{ before: today }, { dayOfWeek: [0, 6] }, new Date(2026, 11, 25)];
const weekdayFormat = new Intl.DateTimeFormat('en-GB', { weekday: 'short' });
const dayFormat = new Intl.DateTimeFormat('en-GB', { day: 'numeric', month: 'long' });
const toText = (date: Date) => `${weekdayFormat.format(date)} ${dayFormat.format(date)}`;

const tomorrow: Day = {
  label: 'Tomorrow',
  words: 'tomorrow',
  date: new Date(2026, 11, 16),
  free: [tim, anton],
};
const days: Day[] = [
  { label: 'Today', words: 'today', date: today, free: [anton] },
  tomorrow,
  { label: 'Next Monday', words: 'next Monday', date: new Date(2026, 11, 21), free: [tim] },
];
const anotherDay: Day = { label: 'Another day…', words: '', date: today, free: [] };
const allDays = [...days, anotherDay];

const cork: Site = {
  label: 'Cork',
  lastVisit: '3 December',
  start: '*:data-[slot=autocomplete-input]:ps-21.5!',
};
const sites: Site[] = [
  cork,
  {
    label: 'Dublin',
    lastVisit: '14 December',
    start: '*:data-[slot=autocomplete-input]:ps-25!',
  },
  {
    label: 'Galway',
    lastVisit: '20 November',
    start: '*:data-[slot=autocomplete-input]:ps-26.5!',
  },
  {
    label: 'Limerick',
    lastVisit: '27 October',
    start: '*:data-[slot=autocomplete-input]:ps-28.5!',
  },
];

// The way to another day stays, whatever people type.
const findDays = (query: string) => [
  ...days.filter(({ label, date }) =>
    `${label} ${toText(date)}`.toLowerCase().includes(query.toLowerCase())
  ),
  anotherDay,
];

const toDay = (date: Date): Day =>
  days.find((day) => day.date.getTime() === date.getTime()) ?? {
    ...anotherDay,
    words: toText(date),
    date,
  };

// The last row has no date of its own, only the one people picked.
const noteOf = (item: Day, picked: Day) => {
  if (item !== anotherDay) return toText(item.date);
  return picked.label === anotherDay.label ? picked.words : '';
};

const StepCount = ({ step }: { step: number }) => (
  <p className="pointer-events-none absolute inset-y-0 end-3 flex items-center text-muted-foreground text-xs tabular-nums @max-2xs:sr-only">
    Step {step} of 2
  </p>
);

const Columns = ({ start, end }: { start: string; end: string }) => (
  <div
    aria-hidden="true"
    className="mb-1 flex h-7 shrink-0 items-center justify-between px-3 font-medium text-muted-foreground text-xs"
  >
    <span>{start}</span>
    <span>{end}</span>
  </div>
);

const panelSize = 'min-h-55 sm:min-h-51 @max-sm:min-h-63';

type SiteStepProps = { field: Ref<HTMLInputElement>; onPick: (site: Site) => void };

const SiteStep = ({ field, onPick }: SiteStepProps) => (
  <Command items={sites}>
    <div className="relative">
      <CommandInput aria-label="Which site?" autoFocus placeholder="Which site?" ref={field} />
      <StepCount step={1} />
    </div>
    <CommandPanel className={panelSize}>
      <Columns end="Last visit" start="Site" />
      <CommandEmpty className="not-empty:ps-3">No site with that name</CommandEmpty>
      <CommandList>
        {(site: Site) => (
          <CommandItem key={site.label} onClick={() => onPick(site)} value={site}>
            <span className="min-w-0 flex-1 truncate">{site.label}</span>
            <span className="text-muted-foreground text-xs">{site.lastVisit}</span>
          </CommandItem>
        )}
      </CommandList>
    </CommandPanel>
  </Command>
);

const FreePeople = ({ people }: { people: Person[] }) => (
  <span className="flex w-14 shrink-0 justify-end gap-1">
    {people.map(({ name, initials, tone }) => (
      <Avatar aria-hidden="true" className="[--avatar-size:--spacing(6)]" key={name}>
        <AvatarFallback className={`text-[.625rem] ${tone}`}>{initials}</AvatarFallback>
      </Avatar>
    ))}
    <span className="sr-only">{people.map(({ name }) => name).join(' and ')} free</span>
  </span>
);

type DayRowProps = {
  day: Day;
  note: string;
  picked: boolean;
  onPick: () => void;
  ref?: Ref<HTMLDivElement>;
};

const DayRow = ({ day, note, picked, onPick, ref }: DayRowProps) => (
  <CommandItem className="gap-3 @max-sm:h-13" onClick={onPick} ref={ref} value={day}>
    <span className="flex min-w-0 flex-1 items-center @max-sm:flex-col @max-sm:items-start">
      <span className="flex min-w-0 flex-1 items-center gap-1.5 @max-sm:flex-none">
        {day.label}
        {picked && <CheckIcon aria-hidden="true" className="size-4 text-primary" />}
        {picked && <span className="sr-only">Picked</span>}
      </span>
      <span className="w-27 shrink-0 text-muted-foreground text-xs">{note}</span>
    </span>
    {day === anotherDay ? <CalendarIcon aria-hidden="true" /> : <FreePeople people={day.free} />}
  </CommandItem>
);

type DayCalendarProps = {
  anchor: RefObject<HTMLDivElement | null>;
  day: Day;
  open: boolean;
  onOpenChange: (open: boolean) => void;
  onPick: (day: Day) => void;
};

const DayCalendar = ({ anchor, day, open, onOpenChange, onPick }: DayCalendarProps) => {
  const pick = (date: Date) => {
    onPick(toDay(date));
    onOpenChange(false);
  };

  return (
    <Popover onOpenChange={onOpenChange} open={open}>
      <PopoverPopup align="end" anchor={anchor} aria-label="Pick another day">
        <Calendar
          defaultMonth={day.date}
          disabled={closed}
          mode="single"
          onSelect={pick}
          required
          selected={day.date}
          today={today}
          weekStartsOn={1}
        />
      </PopoverPopup>
    </Popover>
  );
};

type DayStepProps = {
  site: Site;
  day: Day;
  field: Ref<HTMLInputElement>;
  focus: boolean;
  onBack: () => void;
  onPick: (day: Day) => void;
};

const DayStep = ({ site, day, field, focus, onBack, onPick }: DayStepProps) => {
  const lastRow = useRef<HTMLDivElement>(null);
  const [text, setText] = useState('');
  const [calendarOpen, setCalendarOpen] = useState(false);
  const handleKeyDown = ({ key }: KeyboardEvent) => {
    if (key === 'Backspace' && text === '') onBack();
  };
  const pick = (next: Day) => {
    if (next === anotherDay) {
      setCalendarOpen(true);
      return;
    }
    setText('');
    onPick(next);
  };

  return (
    <>
      <Command
        filteredItems={findDays(text.trim())}
        items={allDays}
        onValueChange={setText}
        value={text}
      >
        <div className="relative">
          <Badge
            className="absolute inset-y-0 start-2.5 z-10 my-auto h-7 gap-1.5 rounded-md px-2 text-sm sm:h-7 sm:text-sm"
            render={
              <button
                aria-label={`${site.label}, pick another site`}
                onClick={onBack}
                type="button"
              />
            }
            variant="cobalt"
          >
            {site.label}
            <XIcon aria-hidden="true" className="size-3.5" />
          </Badge>
          <CommandInput
            aria-label={`Which day in ${site.label}?`}
            autoFocus={focus}
            className={site.start}
            onKeyDown={handleKeyDown}
            placeholder="Which day?"
            ref={field}
            startAddon={null}
          />
          <StepCount step={2} />
        </div>
        <CommandPanel className={panelSize}>
          <Columns end="Who is free" start="Day" />
          <CommandList>
            {(item: Day) => (
              <DayRow
                day={item}
                key={item.label}
                note={noteOf(item, day)}
                onPick={() => pick(item)}
                picked={item.label === day.label}
                ref={item === anotherDay ? lastRow : undefined}
              />
            )}
          </CommandList>
        </CommandPanel>
      </Command>
      <DayCalendar
        anchor={lastRow}
        day={day}
        onOpenChange={setCalendarOpen}
        onPick={pick}
        open={calendarOpen}
      />
    </>
  );
};

type Status = 'open' | 'siteMissing' | 'planned';

const footerText: Record<Status, (site: string, day: string) => string> = {
  open: (site, day) => (site === '' ? 'No site yet' : `Visit at ${site}, ${day}`),
  siteMissing: () => 'Pick a site first',
  planned: (site, day) => `Planned: ${site}, ${day}`,
};

export function Command14() {
  const field = useRef<HTMLInputElement>(null);
  const [site, setSite] = useState<Site | null>(cork);
  const [day, setDay] = useState(tomorrow);
  const [status, setStatus] = useState<Status>('open');
  // The field takes the focus only after a step, so the page does not jump on load.
  const [moved, setMoved] = useState(false);

  const changeSite = (next: Site | null) => {
    setSite(next);
    setMoved(true);
    setStatus('open');
  };
  const changeDay = (next: Day) => {
    setDay(next);
    setStatus('open');
  };
  const plan = () => {
    if (site !== null) {
      setStatus(status === 'planned' ? 'open' : 'planned');
      return;
    }
    setStatus('siteMissing');
    field.current?.focus();
  };

  return (
    <div className="@container relative flex w-full max-w-md flex-col gap-1 rounded-3xl border bg-card not-dark:bg-clip-padding p-2 text-card-foreground shadow-lg/5">
      {site === null ? (
        <SiteStep field={field} onPick={changeSite} />
      ) : (
        <DayStep
          day={day}
          field={field}
          focus={moved}
          onBack={() => changeSite(null)}
          onPick={changeDay}
          site={site}
        />
      )}
      <CommandFooter className="-mx-2 mt-1 -mb-2 h-13 rounded-b-[calc(var(--radius-3xl)-1px)] ps-5 pe-3 text-foreground text-sm @max-2xs:h-auto @max-2xs:flex-col @max-2xs:items-stretch @max-2xs:px-4 @max-2xs:py-3">
        <p
          aria-live="polite"
          className={`leading-5 @max-2xs:min-h-10 ${status === 'siteMissing' ? 'text-destructive-foreground' : ''}`}
        >
          {footerText[status](site?.label ?? '', day.words)}
        </p>
        <Button onClick={plan} size="sm" variant={status === 'planned' ? 'outline' : 'default'}>
          {status === 'planned' ? 'Undo' : 'Plan the visit'}
        </Button>
      </CommandFooter>
    </div>
  );
}
