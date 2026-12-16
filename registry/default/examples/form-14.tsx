'use client';

import { CalendarIcon, CircleAlertIcon, CircleCheckIcon } from 'lucide-react';
import { cn } from 'cn';
import { type FormEvent, type ReactNode, useId, useState } from 'react';
import { Alert, AlertDescription, AlertTitle } from '@/registry/default/ui/alert';
import { Button } from '@/registry/default/ui/button';
import { Calendar } from '@/registry/default/ui/calendar';
import { Card, CardFooter, CardHeader, CardPanel, CardTitle } from '@/registry/default/ui/card';
import { Field, FieldError, FieldLabel } from '@/registry/default/ui/field';
import { Fieldset } from '@/registry/default/ui/fieldset';
import { Form } from '@/registry/default/ui/form';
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

const parts = { 'SD-009': 'SSD, 480 GB', 'SD-018': 'SSD, 960 GB', 'SD-036': 'SSD, 1.9 TB' };
const places = ['Dublin', 'Cork'];

const today = new Date(2026, 11, 15);
const tomorrow = new Date(2026, 11, 16);
const firstFreeDay = new Date(2026, 11, 21);

const dayFormat = new Intl.DateTimeFormat('en-GB', { day: 'numeric', month: 'long' });
const fullDate = new Intl.DateTimeFormat('en-GB', {
  day: 'numeric',
  month: 'long',
  year: 'numeric',
});

const isWeekend = (date: Date) => date.getDay() % 6 === 0;

type Order = { pieces: number | null; day: Date };
type Errors = Partial<Record<keyof Order, string>>;

const firstOrder: Order = { pieces: 12, day: tomorrow };

// What the supplier would answer. An empty object means the order is fine.
const answerTo = ({ pieces, day }: Order): Errors => ({
  ...((pieces ?? 0) % 10 === 0 ? {} : { pieces: 'Comes in boxes of 10' }),
  ...(day < firstFreeDay ? { day: `First free day is ${dayFormat.format(firstFreeDay)}` } : {}),
});

const whatToDo = [
  'Nothing is marked now, send it again',
  'Change the marked field and send it again',
  'Change the two marked fields and send it again',
];

const Answer = ({ taken, marked }: { taken: boolean; marked: number }) =>
  taken ? (
    <Alert variant="success">
      <CircleCheckIcon aria-hidden="true" />
      <AlertTitle className="text-success-foreground">Northlink took this order</AlertTitle>
      <AlertDescription className="text-foreground">
        You get an email when it leaves
      </AlertDescription>
    </Alert>
  ) : (
    <Alert variant="error">
      <CircleAlertIcon aria-hidden="true" />
      <AlertTitle className="text-destructive-foreground">
        Northlink did not take this order
      </AlertTitle>
      <AlertDescription className="text-foreground">{whatToDo.at(marked)}</AlertDescription>
    </Alert>
  );

type ChoiceProps = { label: string; start: string; items: { value: string; text: ReactNode }[] };

const ChoiceField = ({ label, start, items }: ChoiceProps) => (
  <Field className="min-w-0">
    <FieldLabel>{label}</FieldLabel>
    <Select defaultValue={start}>
      <SelectTrigger className="min-w-0">
        <SelectValue>
          {(value: string) => items.find((item) => item.value === value)?.text}
        </SelectValue>
      </SelectTrigger>
      <SelectPopup>
        {items.map(({ value, text }) => (
          <SelectItem key={value} value={value}>
            {text}
          </SelectItem>
        ))}
      </SelectPopup>
    </Select>
  </Field>
);

const partItems = Object.entries(parts).map(([id, name]) => ({
  value: id,
  text: (
    <>
      {name} <span className="ms-1 text-muted-foreground">{id}</span>
    </>
  ),
}));
const placeItems = places.map((place) => ({ value: place, text: place }));

type PiecesFieldProps = { pieces: Order['pieces']; onChange: (pieces: Order['pieces']) => void };

const PiecesField = ({ pieces, onChange }: PiecesFieldProps) => (
  <Field className="min-w-0" name="pieces">
    <FieldLabel>Pieces</FieldLabel>
    <NumberField locale="en" min={1} onValueChange={onChange} required value={pieces}>
      <NumberFieldGroup>
        <NumberFieldInput className="text-left" />
      </NumberFieldGroup>
    </NumberField>
    <FieldError />
  </Field>
);

type DayFieldProps = { day: Date; error: string | undefined; onChange: (day: Date) => void };

const DayField = ({ day, error, onChange }: DayFieldProps) => {
  const id = useId();
  const [open, setOpen] = useState(false);
  const pick = (next: Date) => {
    onChange(next);
    setOpen(false);
  };

  return (
    <Field className="min-w-0" name="day">
      <FieldLabel htmlFor={id} id={`${id}-label`}>
        Day
      </FieldLabel>
      <Popover onOpenChange={setOpen} open={open}>
        <PopoverTrigger
          aria-describedby={error === undefined ? undefined : `${id}-error`}
          aria-invalid={error === undefined ? undefined : true}
          aria-labelledby={`${id}-label ${id}`}
          className={cn(selectTriggerVariants(), 'min-w-0')}
          id={id}
        >
          {fullDate.format(day)}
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
      <FieldError id={`${id}-error`} />
    </Field>
  );
};

export function Form14() {
  const [order, setOrder] = useState(firstOrder);
  const [errors, setErrors] = useState(() => answerTo(firstOrder));
  const [state, setState] = useState<'refused' | 'sending' | 'taken'>('refused');

  // A field loses its mark as soon as it changes. The supplier looks at it again on the next send.
  const change = (part: Partial<Order>) => {
    setOrder({ ...order, ...part });
    setErrors(Object.fromEntries(Object.entries(errors).filter(([name]) => !(name in part))));
  };

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setState('sending');
    await new Promise((resolve) => setTimeout(resolve, 800));
    const answer = answerTo(order);
    setErrors(answer);
    setState(Object.keys(answer).length === 0 ? 'taken' : 'refused');
  };

  return (
    <Card
      className="@container w-full max-w-md"
      render={<Form errors={errors} onSubmit={handleSubmit} />}
    >
      <CardHeader>
        <CardTitle className="text-xl leading-7">New order</CardTitle>
      </CardHeader>
      <CardPanel className="flex flex-col gap-5">
        <Answer marked={Object.keys(errors).length} taken={state === 'taken'} />
        <Fieldset
          aria-label="What to order"
          className="grid min-w-0 grid-cols-2 items-start gap-x-3 gap-y-5 @max-[27rem]:grid-cols-1"
          disabled={state !== 'refused'}
        >
          <ChoiceField items={partItems} label="Part" start="SD-018" />
          <PiecesField onChange={(pieces) => change({ pieces })} pieces={order.pieces} />
          <ChoiceField items={placeItems} label="Deliver to" start="Dublin" />
          <DayField day={order.day} error={errors.day} onChange={(day) => change({ day })} />
        </Fieldset>
      </CardPanel>
      <CardFooter className="justify-end">
        <Button variant="ghost">Cancel</Button>
        <Button disabled={state === 'taken'} loading={state === 'sending'} type="submit">
          {state === 'taken' ? 'Sent' : 'Send again'}
        </Button>
      </CardFooter>
    </Card>
  );
}
