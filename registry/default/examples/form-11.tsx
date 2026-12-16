'use client';

import { cn } from 'cn';
import { type FormEvent, useState } from 'react';
import { Avatar, AvatarFallback } from '@/registry/default/ui/avatar';
import { Button } from '@/registry/default/ui/button';
import { Checkbox } from '@/registry/default/ui/checkbox';
import { CheckboxGroup } from '@/registry/default/ui/checkbox-group';
import {
  Field,
  FieldDescription,
  FieldError,
  FieldItem,
  FieldLabel,
} from '@/registry/default/ui/field';
import { Fieldset, FieldsetLegend } from '@/registry/default/ui/fieldset';
import { Form } from '@/registry/default/ui/form';
import { Input } from '@/registry/default/ui/input';
import {
  Select,
  SelectItem,
  SelectPopup,
  SelectTrigger,
  SelectValue,
} from '@/registry/default/ui/select';
import { Switch } from '@/registry/default/ui/switch';

const people = {
  tim: {
    name: 'Tim Collins',
    initials: 'TC',
    color: 'bg-jade-500/12 text-jade-700 dark:bg-jade-400/16 dark:text-jade-300',
  },
  michael: {
    name: 'Michael Lever',
    initials: 'ML',
    color: 'bg-iris-500/12 text-iris-700 dark:bg-iris-400/16 dark:text-iris-300',
  },
  fergal: {
    name: 'Fergal Coffey',
    initials: 'FC',
    color: 'bg-ember-400/12 text-ember-700 dark:bg-ember-300/16 dark:text-ember-300',
  },
} as const;

type PersonId = keyof typeof people;

const personIds = Object.keys(people) as PersonId[];

const apps = ['Email and calendar', 'Tickets', 'Remote access'];

// The name is empty until somebody types one. Until then the laptop is named after the person.
type Laptop = {
  serial: string;
  person: PersonId;
  name: string | null;
  pin: boolean;
  apps: string[];
};

const laptopName = ({ name, person }: Laptop) =>
  name ?? `${people[person].name.split(' ').at(0)}’s laptop`;

type StepProps = { laptop: Laptop; onChange: (laptop: Laptop) => void };

const SerialStep = ({ laptop, onChange }: StepProps) => (
  <Field name="serial">
    <FieldLabel>Serial number</FieldLabel>
    <Input
      onChange={(event) => onChange({ ...laptop, serial: event.target.value })}
      required
      value={laptop.serial}
    />
    <FieldDescription>On the label under the laptop</FieldDescription>
    <FieldError>Type the serial number</FieldError>
  </Field>
);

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

const PersonField = ({ laptop, onChange }: StepProps) => (
  <Field name="person">
    <FieldLabel>Person</FieldLabel>
    <Select
      onValueChange={(person) => onChange({ ...laptop, person: person ?? laptop.person })}
      value={laptop.person}
    >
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

const PersonStep = ({ laptop, onChange }: StepProps) => (
  <>
    <PersonField laptop={laptop} onChange={onChange} />
    <Field name="name">
      <FieldLabel>Laptop name</FieldLabel>
      <Input
        onChange={(event) => onChange({ ...laptop, name: event.target.value })}
        required
        value={laptopName(laptop)}
      />
      <FieldError>Give the laptop a name</FieldError>
    </Field>
    <Field className="grid grid-cols-[1fr_auto] gap-x-4 gap-y-1.5" name="pin">
      <FieldLabel>Ask for a PIN</FieldLabel>
      <Switch checked={laptop.pin} onCheckedChange={(pin) => onChange({ ...laptop, pin })} />
      <FieldDescription>Once a day, at the first sign-in</FieldDescription>
    </Field>
  </>
);

const AppsStep = ({ laptop, onChange }: StepProps) => (
  <Field name="apps" render={(props) => <Fieldset {...props} />}>
    <FieldsetLegend className="font-medium text-sm leading-4">Apps</FieldsetLegend>
    <CheckboxGroup
      className="pt-1"
      onValueChange={(next) => onChange({ ...laptop, apps: next })}
      value={laptop.apps}
    >
      {apps.map((app) => (
        <FieldItem key={app}>
          <FieldLabel className="font-normal">
            <Checkbox value={app} />
            {app}
          </FieldLabel>
        </FieldItem>
      ))}
    </CheckboxGroup>
  </Field>
);

const steps = [
  { title: 'Which laptop is it?', next: 'Next you pick the person', Fields: SerialStep },
  { title: 'Who uses this laptop?', next: 'Next you install the apps', Fields: PersonStep },
  { title: 'Which apps does it need?', next: 'Then the laptop is ready', Fields: AppsStep },
] as const;

// The bars are for the eye. The line under the title says the same in words.
const Bars = ({ step }: { step: number }) => (
  <div aria-hidden="true" className="flex gap-1">
    {steps.map(({ title }, place) => (
      <span
        className={cn(
          'h-1 flex-1 rounded-full transition-colors',
          place < step ? 'bg-primary' : 'bg-input'
        )}
        key={title}
      />
    ))}
  </div>
);

export function Form11() {
  const [step, setStep] = useState(2);
  const [ready, setReady] = useState(false);
  const [laptop, setLaptop] = useState<Laptop>({
    serial: 'LT-140-0231',
    person: 'tim',
    name: null,
    pin: true,
    apps: ['Email and calendar', 'Tickets'],
  });
  const current = steps.at(step - 1);
  const isLast = step === steps.length;

  const goOn = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setReady(isLast);
    setStep(Math.min(step + 1, steps.length));
  };
  const goBack = () => {
    setReady(false);
    setStep(Math.max(step - 1, 1));
  };

  if (current === undefined) return null;
  const { title, next, Fields } = current;

  return (
    <Form className="flex w-full max-w-82 flex-col gap-5" onSubmit={goOn}>
      <Bars step={step} />
      <div aria-live="polite" className="flex flex-col gap-1">
        <p className="font-bold font-heading text-xl leading-6">{title}</p>
        <p className="text-muted-foreground text-sm">
          {ready ? `${laptopName(laptop)} is ready` : `Step ${step} of ${steps.length} · ${next}`}
        </p>
      </div>
      {/* As tall as the longest step, so the buttons stay where they are. */}
      <div className="flex min-h-48 flex-col gap-5">
        <Fields laptop={laptop} onChange={setLaptop} />
      </div>
      <div className="flex justify-between gap-2">
        <Button onClick={goBack} type="button" variant="outline">
          Back
        </Button>
        <Button type="submit">{isLast ? 'Set up laptop' : 'Next'}</Button>
      </div>
    </Form>
  );
}
