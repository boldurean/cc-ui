'use client';

import { InboxIcon, UsersIcon } from 'lucide-react';
import { useState } from 'react';
import { Avatar, AvatarFallback } from '@/registry/default/ui/avatar';
import {
  Card,
  CardDescription,
  CardHeader,
  CardPanel,
  CardTitle,
} from '@/registry/default/ui/card';
import { Field, FieldLabel } from '@/registry/default/ui/field';
import {
  Select,
  SelectEmpty,
  SelectFilter,
  SelectGroup,
  SelectGroupLabel,
  SelectItem,
  SelectPopup,
  SelectSearch,
  SelectTrigger,
  SelectValue,
} from '@/registry/default/ui/select';

const colors = {
  cobalt: 'bg-cobalt-500/12 text-cobalt-700 dark:bg-cobalt-400/16 dark:text-cobalt-300',
  jade: 'bg-jade-500/12 text-jade-700 dark:bg-jade-400/16 dark:text-jade-300',
  iris: 'bg-iris-500/12 text-iris-700 dark:bg-iris-400/16 dark:text-iris-300',
  ember: 'bg-ember-400/12 text-ember-700 dark:bg-ember-300/16 dark:text-ember-300',
  azure: 'bg-azure-500/12 text-azure-700 dark:bg-azure-400/16 dark:text-azure-300',
  citron: 'bg-citron-400/12 text-citron-700 dark:bg-citron-300/16 dark:text-citron-300',
};

const person = (label: string, inTeam: string, initials: string, color: keyof typeof colors) => ({
  value: label,
  label,
  team: inTeam,
  state: `with ${label}`,
  mark: (
    <Avatar aria-hidden="true" className="[--avatar-size:--spacing(5)]">
      <AvatarFallback className={`text-[.5rem] ${colors[color]}`}>{initials}</AvatarFallback>
    </Avatar>
  ),
});

const team = (label: string) => ({
  value: label,
  label,
  team: '',
  state: `with ${label}`,
  mark: <UsersIcon aria-hidden="true" className="mx-0.5 size-4" />,
});

const queue = (label: string) => ({
  value: label,
  label,
  team: '',
  state: `waits in ${label}`,
  mark: <InboxIcon aria-hidden="true" className="mx-0.5 size-4" />,
});

const groups = [
  {
    name: 'People',
    options: [
      person('Anthony Quane', 'Service desk', 'AQ', 'azure'),
      person('Anton Klymko', 'Field engineers', 'AK', 'citron'),
      person('Fergal Coffey', 'Purchasing', 'FC', 'ember'),
      person('Michael Lever', 'Service desk', 'ML', 'iris'),
      person('Tim Collins', 'Field engineers', 'TC', 'jade'),
      person('Vasilii Boldurean', 'Site leads', 'VB', 'cobalt'),
    ],
  },
  {
    name: 'Teams',
    options: ['Field engineers', 'Purchasing', 'Service desk', 'Site leads'].map(team),
  },
  { name: 'Queues', options: ['Access', 'Laptops', 'Networks'].map(queue) },
];

const everyone = groups.flatMap(({ options }) => options);

type Option = (typeof everyone)[number];

// The team is part of the label, so typing a team finds its people too.
const OwnerItem = ({ option }: { option: Option }) => (
  <SelectItem label={`${option.label} ${option.team}`} value={option.value}>
    <span className="flex items-center gap-2">
      {option.mark}
      <span className="flex-1">{option.label}</span>
      <span className="ps-2 text-muted-foreground text-xs">{option.team}</span>
    </span>
  </SelectItem>
);

const OwnerSearch = () => (
  <>
    <SelectSearch aria-label="Find a person or a team" placeholder="e.g. Service desk" />
    <SelectEmpty>No people or teams match.</SelectEmpty>
  </>
);

export function Select43() {
  const [owner, setOwner] = useState<string | null>(null);
  const picked = everyone.find(({ value }) => value === owner);

  return (
    <Card className="w-full max-w-82">
      <CardHeader>
        <CardTitle>Mail app asks for a password</CardTitle>
        <CardDescription aria-live="polite">
          T-2065, {picked?.state ?? 'nobody has it yet'}
        </CardDescription>
      </CardHeader>
      <CardPanel>
        <Field>
          <FieldLabel>Give the ticket to</FieldLabel>
          <SelectFilter autoHighlight>
            <Select items={everyone} onValueChange={setOwner} value={owner}>
              <SelectTrigger>
                {picked?.mark}
                <SelectValue placeholder="Pick a person or a team" />
              </SelectTrigger>
              <SelectPopup search={<OwnerSearch />}>
                {groups.map(({ name, options }) => (
                  <SelectGroup key={name}>
                    <SelectGroupLabel>{name}</SelectGroupLabel>
                    {options.map((option) => (
                      <OwnerItem key={option.value} option={option} />
                    ))}
                  </SelectGroup>
                ))}
              </SelectPopup>
            </Select>
          </SelectFilter>
        </Field>
      </CardPanel>
    </Card>
  );
}
