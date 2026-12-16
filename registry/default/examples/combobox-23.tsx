'use client';

import { UserPlusIcon } from 'lucide-react';
import { Fragment, useState } from 'react';
import { Avatar, AvatarFallback } from '@/registry/default/ui/avatar';
import {
  Combobox,
  ComboboxInput,
  ComboboxItem,
  ComboboxList,
  ComboboxPopup,
  ComboboxSeparator,
  useComboboxFilter,
} from '@/registry/default/ui/combobox';
import { Field, FieldDescription, FieldLabel } from '@/registry/default/ui/field';

type Person = { name: string; initials: string; jobs: number; color: string };

const people: Person[] = [
  {
    name: 'Michael Lever',
    initials: 'ML',
    jobs: 0,
    color: 'bg-iris-500/12 text-iris-700 dark:bg-iris-400/16 dark:text-iris-300',
  },
  {
    name: 'Vasilii Boldurean',
    initials: 'VB',
    jobs: 2,
    color: 'bg-cobalt-500/12 text-cobalt-700 dark:bg-cobalt-400/16 dark:text-cobalt-300',
  },
  {
    name: 'Tim Collins',
    initials: 'TC',
    jobs: 5,
    color: 'bg-jade-500/12 text-jade-700 dark:bg-jade-400/16 dark:text-jade-300',
  },
];

// The last row is not a person. Its name is empty, so the field stays empty after a click on it.
const invite: Person = { name: '', initials: '', jobs: 0, color: '' };
const choices = [...people, invite];

const noteOf = (person: Person | null) => {
  if (person === null) return 'Nobody has this job yet';
  return person.jobs === 0
    ? `${person.name} is free now`
    : `${person.name} has ${person.jobs} jobs`;
};

const PersonLine = ({ person: { name, initials, jobs, color } }: { person: Person }) => (
  <span className="flex items-center gap-2.5">
    <Avatar aria-hidden="true" className="[--avatar-size:--spacing(7)]">
      <AvatarFallback className={`text-[.625rem] ${color}`}>{initials}</AvatarFallback>
    </Avatar>
    <span className="min-w-0 flex-1 truncate">{name}</span>
    <span className="shrink-0 text-muted-foreground">
      {jobs === 0 ? 'Free now' : `${jobs} jobs`}
    </span>
  </span>
);

const InviteLine = () => (
  <span className="flex items-center gap-2.5">
    <span className="flex size-7 shrink-0 items-center justify-center">
      <UserPlusIcon aria-hidden="true" />
    </span>
    Invite someone new…
  </span>
);

export function Combobox23() {
  const [person, setPerson] = useState<Person | null>(null);
  const { contains } = useComboboxFilter();

  return (
    <Field className="w-full max-w-82">
      <FieldLabel>Who sets up the new laptop</FieldLabel>
      <Combobox
        autoHighlight
        filter={(choice: Person, query) => choice === invite || contains(choice.name, query)}
        itemToStringLabel={({ name }: Person) => name}
        items={choices}
        onValueChange={(next) => setPerson(next === invite ? null : next)}
        value={person}
      >
        <ComboboxInput
          placeholder="e.g. Tim Collins"
          triggerProps={{ 'aria-label': 'Show all people' }}
        />
        <ComboboxPopup>
          <ComboboxList>
            {(choice: Person) => (
              <Fragment key={choice.name}>
                {choice === invite && <ComboboxSeparator className="first:hidden" />}
                <ComboboxItem className="py-1.5" value={choice}>
                  {choice === invite ? <InviteLine /> : <PersonLine person={choice} />}
                </ComboboxItem>
              </Fragment>
            )}
          </ComboboxList>
        </ComboboxPopup>
      </Combobox>
      <FieldDescription aria-live="polite">{noteOf(person)}</FieldDescription>
    </Field>
  );
}
