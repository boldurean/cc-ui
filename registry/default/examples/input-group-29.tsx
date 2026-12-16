'use client';

import { MailIcon } from 'lucide-react';
import { type FormEvent, useId, useRef, useState } from 'react';
import { Avatar, AvatarFallback } from '@/registry/default/ui/avatar';
import { Button } from '@/registry/default/ui/button';
import { InputGroup, InputGroupAddon, InputGroupInput } from '@/registry/default/ui/input-group';
import { Label } from '@/registry/default/ui/label';
import {
  Select,
  SelectItem,
  SelectPopup,
  SelectTrigger,
  SelectValue,
} from '@/registry/default/ui/select';

const people = [
  {
    email: 'anton.klymko@example.com',
    name: 'Anton Klymko',
    initials: 'AK',
    job: 'Field engineer',
    color: 'bg-citron-400/12 text-citron-700 dark:bg-citron-300/16 dark:text-citron-300',
  },
  {
    email: 'tim.collins@example.com',
    name: 'Tim Collins',
    initials: 'TC',
    job: 'Field engineer',
    color: 'bg-jade-500/12 text-jade-700 dark:bg-jade-400/16 dark:text-jade-300',
  },
  {
    email: 'michael.lever@example.com',
    name: 'Michael Lever',
    initials: 'ML',
    job: 'Service desk',
    color: 'bg-iris-500/12 text-iris-700 dark:bg-iris-400/16 dark:text-iris-300',
  },
  {
    email: 'anthony.quane@example.com',
    name: 'Anthony Quane',
    initials: 'AQ',
    job: 'Service desk',
    color: 'bg-azure-500/12 text-azure-700 dark:bg-azure-400/16 dark:text-azure-300',
  },
  {
    email: 'fergal.coffey@example.com',
    name: 'Fergal Coffey',
    initials: 'FC',
    job: 'Purchasing',
    color: 'bg-ember-400/12 text-ember-700 dark:bg-ember-300/16 dark:text-ember-300',
  },
];

type Person = (typeof people)[number];

const roles = [
  { value: 'viewer', label: 'Viewer', note: 'Sees racks' },
  { value: 'engineer', label: 'Engineer', note: 'Changes racks' },
  { value: 'lead', label: 'Lead', note: 'Adds people' },
];

// The group draws the border, so the trigger only keeps the line between the two parts.
const triggerClassName =
  'order-last min-h-0 w-fit min-w-0 shrink-0 self-stretch rounded-s-none border-0 border-s bg-transparent font-medium shadow-none before:hidden sm:min-h-0 dark:bg-transparent';

type RoleSelectProps = { role: string; onRole: (role: string) => void };

const RoleSelect = ({ role, onRole }: RoleSelectProps) => (
  <Select items={roles} onValueChange={(next) => onRole(next ?? role)} value={role}>
    <SelectTrigger aria-label="Role in the team" className={triggerClassName}>
      <SelectValue />
    </SelectTrigger>
    <SelectPopup align="end" alignItemWithTrigger={false} className="min-w-56">
      {roles.map(({ value, label, note }) => (
        <SelectItem key={value} value={value}>
          <span className="flex items-center justify-between gap-4">
            {label}
            <span className="text-muted-foreground text-xs">{note}</span>
          </span>
        </SelectItem>
      ))}
    </SelectPopup>
  </Select>
);

const PersonLine = ({ person, note }: { person: Person; note: string }) => (
  <div className="flex items-center gap-2.5">
    <Avatar aria-hidden="true">
      <AvatarFallback className={person.color}>{person.initials}</AvatarFallback>
    </Avatar>
    <div>
      <p className="font-medium text-sm leading-5">{person.name}</p>
      <p className="text-muted-foreground text-xs leading-4">{note}</p>
    </div>
  </div>
);

export function InputGroup29() {
  const id = useId();
  const field = useRef<HTMLInputElement>(null);
  const [email, setEmail] = useState('anton.klymko@example.com');
  const [role, setRole] = useState('engineer');
  const [asked, setAsked] = useState(false);
  const [added, setAdded] = useState(false);
  const person = people.find((one) => one.email === email.trim().toLowerCase());
  const wrong = asked && person === undefined;
  const roleName = roles.find(({ value }) => value === role)?.label.toLowerCase();

  const type = (next: string) => {
    setEmail(next);
    setAsked(false);
    setAdded(false);
  };
  const add = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setAsked(true);
    setAdded(person !== undefined);
    if (person === undefined) field.current?.focus();
  };

  return (
    <form
      className="@container flex w-full max-w-md flex-col items-start gap-4"
      noValidate
      onSubmit={add}
    >
      <div className="flex w-full flex-col items-start gap-2">
        <Label htmlFor={id}>Work email of a colleague</Label>
        <InputGroup>
          <InputGroupInput
            aria-describedby={`${id}-person`}
            aria-invalid={wrong || undefined}
            autoCapitalize="off"
            autoComplete="off"
            autoCorrect="off"
            className="*:text-ellipsis"
            id={id}
            onValueChange={type}
            placeholder="e.g. tim.collins@example.com"
            ref={field}
            spellCheck={false}
            type="email"
            value={email}
          />
          <InputGroupAddon className="@max-sm:hidden">
            <MailIcon aria-hidden="true" />
          </InputGroupAddon>
          <RoleSelect onRole={setRole} role={role} />
        </InputGroup>
      </div>
      {/* As high as a person, so the button stays in its place while the address changes. */}
      <div aria-live="polite" className="flex h-9 items-center" id={`${id}-person`}>
        {person ? (
          <PersonLine
            note={added ? `On the Dublin team as ${roleName}` : person.job}
            person={person}
          />
        ) : (
          <p
            className={`text-xs ${wrong ? 'text-destructive-foreground' : 'text-muted-foreground'}`}
          >
            {wrong
              ? 'Nobody here has this email. Check the spelling.'
              : 'The name shows up when the email is complete'}
          </p>
        )}
      </div>
      <Button type="submit">Add to the Dublin team</Button>
    </form>
  );
}
