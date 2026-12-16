'use client';

import { ClockIcon } from 'lucide-react';
import { type FormEvent, type RefObject, useId, useRef, useState } from 'react';
import { Button } from '@/registry/default/ui/button';
import { Field, FieldLabel } from '@/registry/default/ui/field';
import {
  Frame,
  FrameFooter,
  FrameHeader,
  FramePanel,
  FrameTitle,
} from '@/registry/default/ui/frame';
import {
  InputGroup,
  InputGroupAddon,
  InputGroupInput,
  InputGroupText,
} from '@/registry/default/ui/input-group';
import { Label } from '@/registry/default/ui/label';
import {
  Select,
  SelectItem,
  SelectPopup,
  SelectTrigger,
  SelectValue,
} from '@/registry/default/ui/select';

// Times are kept as minutes after midnight.
type Block = { name: string; start: number; end: number };

const opens = 7 * 60;
const closes = 17 * 60;
const hours = [7, 9, 11, 13, 15];
const lunch = { name: 'Lunch', start: 12 * 60, end: 13 * 60 };

const docks: Record<string, Block[]> = {
  'Dock 1': [{ name: 'Taken', start: 9 * 60, end: 11 * 60 }, lunch],
  'Dock 2': [
    { name: 'Taken', start: 7 * 60, end: 8.5 * 60 },
    lunch,
    { name: 'Taken', start: 14.5 * 60, end: 16 * 60 },
  ],
  'Dock 3': [lunch, { name: 'Taken', start: 15 * 60, end: 17 * 60 }],
};

// One digit counts as the hour only with a colon after it, so a half-typed time is not read.
const readTime = (text: string) => {
  const [, hour, minute] = text.trim().match(/^(\d(?=:)|[01]\d|2[0-3]):?([0-5]\d)$/) ?? [];
  return hour === undefined ? null : Number(hour) * 60 + Number(minute);
};

const writeTime = (time: number) =>
  [Math.floor(time / 60) % 24, time % 60].map((part) => String(part).padStart(2, '0')).join(':');

const writeLength = (length: number) =>
  `${Math.floor(length / 60)} h${length % 60 > 0 ? ` ${length % 60} min` : ''}`;

const lengths = [60, 90, 120, 150, 180].map((value) => ({ label: writeLength(value), value }));

const problemWith = (dock: string, start: number | null, end: number) => {
  if (start === null) return 'Type a time such as 09:00.';
  if (start < opens || end > closes) return 'The docks are open from 07:00 to 17:00.';
  const clash = docks[dock]?.find((block) => start < block.end && end > block.start);
  if (clash === undefined) return null;
  const span = `from ${writeTime(clash.start)} to ${writeTime(clash.end)}`;
  return clash === lunch
    ? `Lunch is ${span}. Start earlier or later.`
    : `${dock} is taken ${span}. Try another time or dock.`;
};

const freeNote = (dock: string, end: number) => {
  const next = docks[dock]?.find((block) => block.start >= end);
  if (next === undefined) return `${dock} is free until it closes at ${writeTime(closes)}.`;
  return `${dock} is free until ${next === lunch ? 'lunch at ' : ''}${writeTime(next.start)}.`;
};

const placeOf = (time: number) =>
  (Math.min(Math.max(time, opens), closes) - opens) / ((closes - opens) / 100);

const blockClassName =
  '@container absolute inset-y-0 flex items-center justify-center overflow-hidden rounded-lg text-xs tabular-nums';

const DayBlock = ({ block, className }: { block: Block; className: string }) => (
  <li
    className={`${blockClassName} ${className}`}
    style={{
      left: `${placeOf(block.start)}%`,
      width: `${placeOf(block.end) - placeOf(block.start)}%`,
    }}
  >
    <span className="@max-[2.25rem]:sr-only">{block.name}</span>
    <span className="sr-only">
      , {writeTime(block.start)} to {writeTime(block.end)}
    </span>
  </li>
);

type DayBarProps = { dock: string; start: number | null; end: number; wrong: boolean };

const DayBar = ({ dock, start, end, wrong }: DayBarProps) => (
  <div className="flex flex-col gap-1.5">
    <ul aria-label={`${dock} on this day`} className="relative h-11 rounded-lg bg-muted">
      {docks[dock]?.map((block) => (
        <DayBlock
          block={block}
          className={block === lunch ? 'bg-foreground/5 text-muted-foreground' : 'bg-foreground/12'}
          key={block.start}
        />
      ))}
      {start !== null && start < closes && end > opens && (
        <li
          className={`${blockClassName} font-medium ${wrong ? 'border border-destructive border-dashed bg-background text-destructive-foreground' : 'bg-primary text-primary-foreground'}`}
          style={{ left: `${placeOf(start)}%`, width: `${placeOf(end) - placeOf(start)}%` }}
        >
          <span className="sr-only">Your truck, </span>
          <span className="@max-[5.25rem]:sr-only">
            {writeTime(start)} – {writeTime(end)}
          </span>
        </li>
      )}
    </ul>
    <div aria-hidden="true" className="relative h-4 text-muted-foreground text-xs tabular-nums">
      {hours.map((hour) => (
        <span className="absolute" key={hour} style={{ left: `${placeOf(hour * 60)}%` }}>
          {writeTime(hour * 60)}
        </span>
      ))}
    </div>
  </div>
);

// The group draws the border, so the trigger only keeps the line between the two parts.
const triggerClassName =
  'order-last min-h-0 w-fit min-w-0 shrink-0 self-stretch rounded-s-none border-0 border-s bg-transparent font-medium shadow-none before:hidden sm:min-h-0 dark:bg-transparent';

type ArrivalFieldProps = {
  field: RefObject<HTMLInputElement | null>;
  text: string;
  length: number;
  until: string;
  note: string;
  wrong: boolean;
  onText: (text: string) => void;
  onLength: (length: number) => void;
  onLeave: () => void;
};

const ArrivalField = ({
  field,
  text,
  length,
  until,
  note,
  wrong,
  onText,
  onLength,
  onLeave,
}: ArrivalFieldProps) => {
  const id = useId();

  return (
    <div className="flex flex-col items-start gap-2">
      <Label htmlFor={id}>Truck arrives</Label>
      <InputGroup>
        <InputGroupInput
          aria-describedby={`${id}-note`}
          aria-invalid={wrong || undefined}
          autoComplete="off"
          id={id}
          inputMode="numeric"
          maxLength={5}
          onBlur={onLeave}
          onValueChange={onText}
          ref={field}
          value={text}
        />
        <InputGroupAddon>
          <ClockIcon aria-hidden="true" />
        </InputGroupAddon>
        <InputGroupAddon align="inline-end" className="@max-sm:hidden">
          <InputGroupText aria-live="polite" className="tabular-nums">
            {until}
          </InputGroupText>
        </InputGroupAddon>
        <Select items={lengths} onValueChange={(next) => onLength(next ?? length)} value={length}>
          <SelectTrigger aria-label="How long it takes" className={triggerClassName}>
            <SelectValue />
          </SelectTrigger>
          <SelectPopup align="end" alignItemWithTrigger={false}>
            {lengths.map(({ label, value }) => (
              <SelectItem key={value} value={value}>
                {label}
              </SelectItem>
            ))}
          </SelectPopup>
        </Select>
      </InputGroup>
      <p
        aria-live="polite"
        className={`text-xs @max-xl:min-h-8 ${wrong ? 'text-destructive-foreground' : 'text-muted-foreground'}`}
        id={`${id}-note`}
      >
        {note}
      </p>
    </div>
  );
};

type DockFieldProps = { dock: string; onDock: (dock: string) => void };

const DockField = ({ dock, onDock }: DockFieldProps) => (
  <Field>
    <FieldLabel>Dock</FieldLabel>
    <Select onValueChange={(next) => onDock(next ?? dock)} value={dock}>
      <SelectTrigger>
        <SelectValue />
      </SelectTrigger>
      <SelectPopup alignItemWithTrigger={false}>
        {Object.keys(docks).map((name) => (
          <SelectItem key={name} value={name}>
            {name}
          </SelectItem>
        ))}
      </SelectPopup>
    </Select>
  </Field>
);

const BookingHeader = () => (
  <FrameHeader className="h-12 flex-row items-center justify-between gap-4 px-4 py-0">
    <FrameTitle>
      Book a dock<span className="@max-sm:hidden"> in Dublin</span>
    </FrameTitle>
    <p className="text-muted-foreground text-sm">
      <span className="@max-2xs:hidden">Thursday </span>17 December
    </p>
  </FrameHeader>
);

const BookingFooter = () => (
  <FrameFooter className="flex items-center justify-end gap-2 ps-4 pe-1 pt-2 pb-1">
    <p className="@max-sm:hidden me-auto text-muted-foreground text-sm">6 pallets from Hartmann</p>
    <Button variant="ghost">Cancel</Button>
    <Button type="submit">Book the dock</Button>
  </FrameFooter>
);

export function InputGroup27() {
  const field = useRef<HTMLInputElement>(null);
  const [visit, setVisit] = useState({ text: '09:00', length: 150, dock: 'Dock 2' });
  const [checked, setChecked] = useState(false);
  const [booked, setBooked] = useState(false);
  const { text, length, dock } = visit;
  const start = readTime(text);
  const end = (start ?? 0) + length;
  const problem = problemWith(dock, start, end);
  // A full time that clashes is red at once, a half-typed one only after people leave the field.
  const wrong = problem !== null && (start !== null || checked);
  const span = `${writeTime(start ?? 0)} to ${writeTime(end)}`;

  const change = (changes: Partial<typeof visit>) => {
    setVisit({ ...visit, ...changes });
    setChecked(false);
    setBooked(false);
  };
  const leave = () => {
    setVisit({ ...visit, text: start === null ? text : writeTime(start) });
    setChecked(true);
  };
  const book = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setChecked(true);
    setBooked(problem === null);
    if (problem !== null) field.current?.focus();
  };

  return (
    <form className="w-full max-w-2xl" noValidate onSubmit={book}>
      <Frame className="@container">
        <BookingHeader />
        <FramePanel className="flex flex-col gap-5 p-4">
          <DayBar dock={dock} end={end} start={start} wrong={wrong} />
          <div className="grid grid-cols-[minmax(0,1fr)_10rem] gap-4 @max-md:grid-cols-1">
            <ArrivalField
              field={field}
              length={length}
              note={problem ?? (booked ? `${dock} is booked from ${span}.` : freeNote(dock, end))}
              onLeave={leave}
              onLength={(next) => change({ length: next })}
              onText={(next) => change({ text: next })}
              text={text}
              until={start === null ? '' : `until ${writeTime(end)}`}
              wrong={wrong}
            />
            <DockField dock={dock} onDock={(next) => change({ dock: next })} />
          </div>
        </FramePanel>
        <BookingFooter />
      </Frame>
    </form>
  );
}
