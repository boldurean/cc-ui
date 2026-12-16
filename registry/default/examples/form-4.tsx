'use client';

import { CalendarIcon } from 'lucide-react';
import { cn } from 'cn';
import { type FormEvent, useId, useState } from 'react';
import { Avatar, AvatarFallback } from '@/registry/default/ui/avatar';
import { Button } from '@/registry/default/ui/button';
import { Calendar } from '@/registry/default/ui/calendar';
import {
  Card,
  CardDescription,
  CardFooter,
  CardHeader,
  CardPanel,
  CardTitle,
} from '@/registry/default/ui/card';
import { Field, FieldDescription, FieldError, FieldLabel } from '@/registry/default/ui/field';
import { Form } from '@/registry/default/ui/form';
import { Input } from '@/registry/default/ui/input';
import { Label } from '@/registry/default/ui/label';
import { Popover, PopoverPopup, PopoverTrigger } from '@/registry/default/ui/popover';
import {
  Select,
  SelectItem,
  SelectPopup,
  SelectTrigger,
  selectTriggerVariants,
  SelectValue,
} from '@/registry/default/ui/select';

const people = {
  fergal: {
    name: 'Fergal Coffey',
    initials: 'FC',
    color: 'bg-ember-400/12 text-ember-700 dark:bg-ember-300/16 dark:text-ember-300',
  },
  michael: {
    name: 'Michael Lever',
    initials: 'ML',
    color: 'bg-iris-500/12 text-iris-700 dark:bg-iris-400/16 dark:text-iris-300',
  },
  tim: {
    name: 'Tim Collins',
    initials: 'TC',
    color: 'bg-jade-500/12 text-jade-700 dark:bg-jade-400/16 dark:text-jade-300',
  },
} as const;

type PersonId = keyof typeof people;

const personIds = Object.keys(people) as PersonId[];

const today = new Date(2026, 11, 15);

const weekday = new Intl.DateTimeFormat('en-GB', { weekday: 'short' });
const fullDate = new Intl.DateTimeFormat('en-GB', {
  day: 'numeric',
  month: 'long',
  year: 'numeric',
});

// The code people would pick anyway: the first three letters.
const codeFrom = (name: string) => name.trim().slice(0, 3).toUpperCase();

const Person = ({ id }: { id: PersonId }) => {
  const { name, initials, color } = people[id];

  return (
    <span className="flex items-center gap-2">
      <Avatar aria-hidden="true" className="-ms-1 [--avatar-size:--spacing(5)]">
        <AvatarFallback className={cn('text-[.5625rem]', color)}>{initials}</AvatarFallback>
      </Avatar>
      {name}
    </span>
  );
};

const ContactField = () => (
  <Field name="contact">
    <FieldLabel>Purchasing contact</FieldLabel>
    <Select defaultValue="fergal">
      <SelectTrigger>
        <SelectValue>{(id: PersonId) => <Person id={id} />}</SelectValue>
      </SelectTrigger>
      <SelectPopup>
        {personIds.map((id) => (
          <SelectItem key={id} value={id}>
            {people[id].name}
          </SelectItem>
        ))}
      </SelectPopup>
    </Select>
  </Field>
);

const OpeningDayField = () => {
  const id = useId();
  const [open, setOpen] = useState(false);
  const [day, setDay] = useState(() => new Date(2027, 0, 4));
  const pick = (next: Date) => {
    setDay(next);
    setOpen(false);
  };

  return (
    <div className="flex flex-col items-start gap-2">
      <Label htmlFor={id} id={`${id}-label`}>
        Opens on
      </Label>
      <Popover onOpenChange={setOpen} open={open}>
        <PopoverTrigger
          aria-labelledby={`${id}-label ${id}`}
          className={selectTriggerVariants()}
          id={id}
          type="button"
        >
          {weekday.format(day)}, {fullDate.format(day)}
          <CalendarIcon aria-hidden="true" />
        </PopoverTrigger>
        <PopoverPopup align="start">
          <Calendar
            defaultMonth={day}
            disabled={{ before: today }}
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

const NameFields = () => {
  const [name, setName] = useState('Galway');
  const [code, setCode] = useState<string | null>(null);

  return (
    <div className="grid grid-cols-[1fr_9.5rem] gap-x-3 gap-y-5 @max-sm:grid-cols-1">
      <Field name="name">
        <FieldLabel>Name</FieldLabel>
        <Input onChange={(event) => setName(event.target.value)} required value={name} />
        <FieldError>Give the site a name</FieldError>
      </Field>
      <Field name="code">
        <FieldLabel>Short code</FieldLabel>
        <Input
          maxLength={3}
          onChange={(event) => setCode(event.target.value.toUpperCase())}
          required
          value={code ?? codeFrom(name)}
        />
        <FieldDescription>Printed on every label</FieldDescription>
        <FieldError>Use up to three letters</FieldError>
      </Field>
    </div>
  );
};

export function Form4() {
  const [added, setAdded] = useState('');

  const addSite = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setAdded(`${new FormData(event.currentTarget).get('code')} is added`);
  };

  return (
    <Form className="@container w-full max-w-md" onSubmit={addSite}>
      <Card>
        <CardHeader>
          <CardTitle className="font-bold text-xl">New site</CardTitle>
        </CardHeader>
        <CardPanel className="flex flex-col gap-5">
          <NameFields />
          <ContactField />
          <OpeningDayField />
        </CardPanel>
        <CardFooter>
          <CardDescription aria-live="polite">{added}</CardDescription>
          <Button type="button" variant="outline">
            Cancel
          </Button>
          <Button type="submit">Add site</Button>
        </CardFooter>
      </Card>
    </Form>
  );
}
