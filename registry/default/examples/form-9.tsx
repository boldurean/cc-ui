'use client';

import { ArrowRightIcon, CalendarIcon } from 'lucide-react';
import { type FormEvent, type ReactNode, useId, useState } from 'react';
import { Button } from '@/registry/default/ui/button';
import { Calendar } from '@/registry/default/ui/calendar';
import { Field, FieldError, FieldLabel } from '@/registry/default/ui/field';
import { Form } from '@/registry/default/ui/form';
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

const places = ['Dublin', 'Cork', 'Galway'] as const;

type Place = (typeof places)[number];

const parts = {
  patch: {
    name: 'Patch cable, 3 m',
    number: 'PC-204',
    price: 4,
    stock: { Dublin: 340, Cork: 40, Galway: 120 },
  },
  fiber: {
    name: 'Fiber cable, 3 m',
    number: 'FC-210',
    price: 6,
    stock: { Dublin: 96, Cork: 36, Galway: 60 },
  },
  ssd: {
    name: 'SSD, 960 GB',
    number: 'SD-018',
    price: 50,
    stock: { Dublin: 18, Cork: 4, Galway: 6 },
  },
} as const;

type PartId = keyof typeof parts;

const partIds = Object.keys(parts) as PartId[];

type Move = { part: PartId; from: Place; to: Place; pieces: number | null; day: Date };

const today = new Date(2026, 11, 15);
const tomorrow = new Date(2026, 11, 16);

const weekday = new Intl.DateTimeFormat('en-GB', { weekday: 'long' });
const shortWeekday = new Intl.DateTimeFormat('en-GB', { weekday: 'short' });
const fullDate = new Intl.DateTimeFormat('en-GB', {
  day: 'numeric',
  month: 'long',
  year: 'numeric',
});

const isWeekend = (date: Date) => date.getDay() % 6 === 0;

const pieceCount = (count: number) => `${count} ${count === 1 ? 'piece' : 'pieces'}`;

// Taking the place from the other side swaps the two, so a move never ends where it starts.
const withPlace = (move: Move, side: 'from' | 'to', place: Place): Move => {
  const other = side === 'from' ? 'to' : 'from';
  const kept = move[other] === place ? move[side] : move[other];
  return { ...move, [side]: place, [other]: kept };
};

// Nobody can move more than there is.
const piecesOf = ({ part, from, pieces }: Move) =>
  pieces === null ? null : Math.min(pieces, parts[part].stock[from]);

type PlaceFieldProps = { label: string; value: Place; onChange: (place: Place) => void };

const PlaceField = ({ label, value, onChange }: PlaceFieldProps) => (
  <Field className="min-w-0">
    <FieldLabel>{label}</FieldLabel>
    <Select onValueChange={(place) => onChange(place ?? value)} value={value}>
      <SelectTrigger className="min-w-0">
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

const PartName = ({ id }: { id: PartId }) => (
  <>
    {parts[id].name} <span className="ms-1 text-muted-foreground">{parts[id].number}</span>
  </>
);

type PartFieldProps = { value: PartId; onChange: (part: PartId) => void };

const PartField = ({ value, onChange }: PartFieldProps) => (
  <Field className="min-w-0">
    <FieldLabel>Part</FieldLabel>
    <Select onValueChange={(part) => onChange(part ?? value)} value={value}>
      <SelectTrigger className="min-w-0">
        <SelectValue>{(id: PartId) => <PartName id={id} />}</SelectValue>
      </SelectTrigger>
      <SelectPopup>
        {partIds.map((id) => (
          <SelectItem key={id} value={id}>
            <PartName id={id} />
          </SelectItem>
        ))}
      </SelectPopup>
    </Select>
  </Field>
);

type PiecesFieldProps = {
  value: number | null;
  max: number;
  onChange: (pieces: number | null) => void;
};

const PiecesField = ({ value, max, onChange }: PiecesFieldProps) => (
  <Field name="pieces">
    <FieldLabel>Pieces</FieldLabel>
    <NumberField locale="en" max={max} min={1} onValueChange={onChange} required value={value}>
      <NumberFieldGroup>
        <NumberFieldInput className="text-left" />
      </NumberFieldGroup>
    </NumberField>
    <FieldError>Type how many</FieldError>
  </Field>
);

type DayFieldProps = { value: Date; onChange: (day: Date) => void };

const DayField = ({ value, onChange }: DayFieldProps) => {
  const id = useId();
  const [open, setOpen] = useState(false);
  const pick = (next: Date) => {
    onChange(next);
    setOpen(false);
  };

  return (
    <div className="col-span-full flex min-w-0 flex-col items-start gap-2">
      <Label htmlFor={id} id={`${id}-label`}>
        Day
      </Label>
      <Popover onOpenChange={setOpen} open={open}>
        <PopoverTrigger
          aria-describedby={`${id}-note`}
          aria-labelledby={`${id}-label ${id}`}
          className={selectTriggerVariants()}
          id={id}
          type="button"
        >
          {shortWeekday.format(value)}, {fullDate.format(value)}
          <CalendarIcon aria-hidden="true" />
        </PopoverTrigger>
        <PopoverPopup align="start">
          <Calendar
            defaultMonth={value}
            disabled={[{ before: tomorrow }, isWeekend]}
            mode="single"
            onSelect={pick}
            required
            selected={value}
            today={today}
            weekStartsOn={1}
          />
        </PopoverPopup>
      </Popover>
      <p className="text-muted-foreground text-xs" id={`${id}-note`}>
        Tim Collins drives that way at 9:30
      </p>
    </div>
  );
};

const Row = ({ name, children }: { name: string; children: ReactNode }) => (
  <div className="flex items-center justify-between gap-4">
    <dt className="text-muted-foreground">{name}</dt>
    <dd className="font-medium tabular-nums">{children}</dd>
  </div>
);

const StockRow = ({ place, before, after }: { place: Place; before: number; after: number }) => (
  <Row name={place}>
    <span className="flex items-center gap-2">
      <span className="font-normal text-muted-foreground">{before}</span>
      <ArrowRightIcon aria-hidden="true" className="size-3.5 text-muted-foreground" />
      <span className="sr-only">then</span>
      <span className="min-w-10 text-right font-bold text-xl leading-7">{after}</span>
    </span>
  </Row>
);

const AfterTheMove = ({ move }: { move: Move }) => {
  const { from, to, day } = move;
  const { price, stock } = parts[move.part];
  const pieces = piecesOf(move) ?? 0;

  return (
    <div aria-live="polite" className="self-start rounded-2xl bg-muted/72 p-5 text-sm">
      <p className="pb-3 font-semibold">After the move</p>
      <dl className="flex flex-col gap-3">
        <StockRow after={stock[from] - pieces} before={stock[from]} place={from} />
        <StockRow after={stock[to] + pieces} before={stock[to]} place={to} />
      </dl>
      <dl className="mt-3 flex flex-col gap-3 border-t pt-3">
        <Row name="Worth">€{(pieces * price).toLocaleString('en')}</Row>
        <Row name="Arrives">{weekday.format(day)}, 14:00</Row>
        <Row name="Our own truck">Free</Row>
      </dl>
    </div>
  );
};

type MoveFieldsProps = { move: Move; onChange: (move: Move) => void };

const MoveFields = ({ move, onChange }: MoveFieldsProps) => (
  <div className="flex min-w-0 flex-col gap-5">
    <div className="grid grid-cols-2 gap-3">
      <PlaceField
        label="From"
        onChange={(place) => onChange(withPlace(move, 'from', place))}
        value={move.from}
      />
      <PlaceField
        label="To"
        onChange={(place) => onChange(withPlace(move, 'to', place))}
        value={move.to}
      />
    </div>
    <div className="grid grid-cols-[1fr_7.5rem] gap-x-3 gap-y-5 @max-sm:grid-cols-1">
      <PartField onChange={(part) => onChange({ ...move, part })} value={move.part} />
      <PiecesField
        max={parts[move.part].stock[move.from]}
        onChange={(pieces) => onChange({ ...move, pieces })}
        value={piecesOf(move)}
      />
      <DayField onChange={(day) => onChange({ ...move, day })} value={move.day} />
    </div>
  </div>
);

export function Form9() {
  const [move, setMove] = useState<Move>(() => ({
    part: 'patch',
    from: 'Dublin',
    to: 'Cork',
    pieces: 40,
    day: new Date(2026, 11, 17),
  }));
  const [answer, setAnswer] = useState('');
  const pieces = piecesOf(move);

  const plan = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setAnswer(`Planned for ${weekday.format(move.day)}`);
  };

  return (
    <Form className="@container w-full max-w-2xl" onSubmit={plan}>
      <p className="pb-5 font-bold font-heading text-xl leading-6">Move stock</p>
      <div className="grid grid-cols-[1fr_16rem] gap-x-8 gap-y-5 @max-lg:grid-cols-1">
        <MoveFields move={move} onChange={setMove} />
        <AfterTheMove move={move} />
        <div className="flex flex-wrap items-center justify-end gap-2">
          <p aria-live="polite" className="flex-1 text-muted-foreground text-sm @max-sm:basis-full">
            {answer}
          </p>
          <Button type="button" variant="outline">
            Cancel
          </Button>
          <Button type="submit">{pieces === null ? 'Move' : `Move ${pieceCount(pieces)}`}</Button>
        </div>
      </div>
    </Form>
  );
}
