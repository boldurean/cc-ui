'use client';

import { cn } from 'cn';
import { type FormEvent, type ReactNode, useState } from 'react';
import { Avatar, AvatarFallback } from '@/registry/default/ui/avatar';
import { Button } from '@/registry/default/ui/button';
import { Field, FieldError, FieldLabel } from '@/registry/default/ui/field';
import { Form } from '@/registry/default/ui/form';
import {
  NumberField,
  NumberFieldGroup,
  NumberFieldInput,
} from '@/registry/default/ui/number-field';
import {
  Select,
  SelectItem,
  SelectPopup,
  SelectTrigger,
  SelectValue,
} from '@/registry/default/ui/select';

const people = {
  VB: {
    name: 'Vasilii Boldurean',
    color: 'bg-cobalt-500/12 text-cobalt-700 dark:bg-cobalt-400/16 dark:text-cobalt-300',
  },
  TC: {
    name: 'Tim Collins',
    color: 'bg-jade-500/12 text-jade-700 dark:bg-jade-400/16 dark:text-jade-300',
  },
  ML: {
    name: 'Michael Lever',
    color: 'bg-iris-500/12 text-iris-700 dark:bg-iris-400/16 dark:text-iris-300',
  },
  FC: {
    name: 'Fergal Coffey',
    color: 'bg-ember-400/12 text-ember-700 dark:bg-ember-300/16 dark:text-ember-300',
  },
} as const;

type PersonId = keyof typeof people;
type Alerts = { warnAt: number | null; orderTo: number | null; tell: PersonId };

const savedAlerts: Alerts = { warnAt: 80, orderTo: 400, tell: 'VB' };
const draftAlerts: Alerts = { warnAt: 120, orderTo: 400, tell: 'ML' };

const changesBetween = (saved: Alerts, draft: Alerts) =>
  (Object.keys(saved) as (keyof Alerts)[]).filter((key) => saved[key] !== draft[key]).length;

const changeWords = ['Everything is saved', '1 change not saved'];
const undoWords = ['Undo', 'Undo', 'Undo both'];

const Person = ({ id }: { id: PersonId }) => (
  <span className="flex items-center gap-2">
    <Avatar aria-hidden="true" className="[--avatar-size:--spacing(5)]">
      <AvatarFallback className={cn('text-[.5rem]', people[id].color)}>{id}</AvatarFallback>
    </Avatar>
    <span className="truncate">{people[id].name}</span>
  </span>
);

// The label keeps its place. A changed field gets a dot and the value it had before.
const ChangeLabel = ({ was, children }: { was: ReactNode; children: ReactNode }) => (
  <div className="flex w-full items-center justify-between gap-3">
    <FieldLabel>
      {children}
      {was === null ? null : (
        <span className="size-1.5 rounded-full bg-primary">
          <span className="sr-only">Changed</span>
        </span>
      )}
    </FieldLabel>
    {was === null ? null : (
      <span className="truncate text-muted-foreground text-xs leading-4">Was {was}</span>
    )}
  </div>
);

type PiecesFieldProps = {
  label: string;
  saved: number | null;
  value: number | null;
  onChange: (value: number | null) => void;
};

const PiecesField = ({ label, saved, value, onChange }: PiecesFieldProps) => (
  <Field>
    <ChangeLabel was={value === saved ? null : saved}>{label}</ChangeLabel>
    <NumberField locale="en" min={1} onValueChange={onChange} required value={value}>
      <NumberFieldGroup>
        <NumberFieldInput className="text-left" />
        <span className="self-center pe-3 text-muted-foreground">pieces</span>
      </NumberFieldGroup>
    </NumberField>
    <FieldError>Write a number of pieces</FieldError>
  </Field>
);

type PersonFieldProps = { saved: PersonId; value: PersonId; onChange: (value: PersonId) => void };

const PersonField = ({ saved, value, onChange }: PersonFieldProps) => (
  <Field>
    <ChangeLabel was={value === saved ? null : people[saved].name}>Tell</ChangeLabel>
    <Select onValueChange={(next) => onChange(next ?? value)} value={value}>
      <SelectTrigger>
        <SelectValue>{(id: PersonId) => <Person id={id} />}</SelectValue>
      </SelectTrigger>
      <SelectPopup>
        {(Object.keys(people) as PersonId[]).map((id) => (
          <SelectItem key={id} value={id}>
            <Person id={id} />
          </SelectItem>
        ))}
      </SelectPopup>
    </Select>
  </Field>
);

const SaveBar = ({ count, onUndo }: { count: number; onUndo: () => void }) => (
  <div className="flex items-center gap-1 rounded-xl border bg-popover p-1.75 ps-3.75 shadow-lg/5">
    <output className="min-w-0 flex-1 text-sm">
      {changeWords.at(count) ?? `${count} changes not saved`}
    </output>
    {count > 0 && (
      <Button onClick={onUndo} variant="ghost">
        {undoWords.at(count) ?? 'Undo all'}
      </Button>
    )}
    <Button disabled={count === 0} type="submit">
      Save
    </Button>
  </div>
);

export function Form13() {
  const [saved, setSaved] = useState(savedAlerts);
  const [draft, setDraft] = useState(draftAlerts);
  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setSaved(draft);
  };

  return (
    <Form className="flex w-full max-w-md flex-col gap-5" onSubmit={handleSubmit}>
      <p className="font-semibold text-xl leading-7">Alerts for patch cables</p>
      <PiecesField
        label="Warn at"
        onChange={(warnAt) => setDraft({ ...draft, warnAt })}
        saved={saved.warnAt}
        value={draft.warnAt}
      />
      <PiecesField
        label="Order up to"
        onChange={(orderTo) => setDraft({ ...draft, orderTo })}
        saved={saved.orderTo}
        value={draft.orderTo}
      />
      <PersonField
        onChange={(tell) => setDraft({ ...draft, tell })}
        saved={saved.tell}
        value={draft.tell}
      />
      <SaveBar count={changesBetween(saved, draft)} onUndo={() => setDraft(saved)} />
    </Form>
  );
}
