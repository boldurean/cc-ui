'use client';

import { CheckIcon, UserPlusIcon } from 'lucide-react';
import { useState } from 'react';
import { Avatar, AvatarFallback } from '@/registry/default/ui/avatar';
import {
  Command,
  CommandCollection,
  CommandGroup,
  CommandGroupLabel,
  CommandInput,
  CommandItem,
  CommandList,
  CommandPanel,
  CommandSeparator,
} from '@/registry/default/ui/command';

type Person = { name: string; initials: string; tone: string; note: string };
type Group = { name: string; items: Person[] };

const atWork: Person[] = [
  {
    name: 'Vasilii Boldurean',
    initials: 'VB',
    tone: 'bg-cobalt-500/12 text-cobalt-700 dark:bg-cobalt-400/16 dark:text-cobalt-300',
    note: '1 job today',
  },
  {
    name: 'Michael Lever',
    initials: 'ML',
    tone: 'bg-iris-500/12 text-iris-700 dark:bg-iris-400/16 dark:text-iris-300',
    note: '3 jobs today',
  },
  {
    name: 'Tim Collins',
    initials: 'TC',
    tone: 'bg-jade-500/12 text-jade-700 dark:bg-jade-400/16 dark:text-jade-300',
    note: 'On the road until 16:00',
  },
];

const backTomorrow: Person[] = [
  {
    name: 'Fergal Coffey',
    initials: 'FC',
    tone: 'bg-ember-400/12 text-ember-700 dark:bg-ember-300/16 dark:text-ember-300',
    note: '',
  },
];

const invite: Person = { name: 'Invite', initials: '', tone: '', note: '' };
const inviteGroup: Group = { name: 'Invite', items: [invite] };

const matching = (people: Person[], query: string) =>
  people.filter(({ name }) => name.toLowerCase().includes(query.toLowerCase()));

// The way to invite someone stays, whatever people type.
const toGroups = (query: string): Group[] => [
  ...[
    { name: 'At work now', items: matching(atWork, query) },
    { name: 'Back tomorrow', items: matching(backTomorrow, query) },
  ].filter(({ items }) => items.length > 0),
  inviteGroup,
];

const allGroups = toGroups('');

type PersonRowProps = { person: Person; picked: boolean; onPick: (name: string) => void };

const PersonRow = ({ person, picked, onPick }: PersonRowProps) => (
  <CommandItem className="@max-sm:h-13" onClick={() => onPick(person.name)} value={person}>
    <Avatar aria-hidden="true" className="[--avatar-size:--spacing(7)]">
      <AvatarFallback className={`text-[.625rem] ${person.tone}`}>{person.initials}</AvatarFallback>
    </Avatar>
    <span className="flex min-w-0 flex-1 items-center justify-between gap-x-3 @max-sm:flex-col @max-sm:items-start">
      <span className="max-w-full truncate">{person.name}</span>
      <span className="shrink-0 text-muted-foreground @max-sm:text-xs">
        {picked ? 'Swaps the disk' : person.note}
      </span>
    </span>
    {picked && <CheckIcon aria-hidden="true" />}
  </CommandItem>
);

const InviteRow = ({ query }: { query: string }) => (
  <CommandGroup items={inviteGroup.items}>
    <CommandSeparator />
    <CommandItem value={invite}>
      <span className="grid w-7 place-items-center">
        <UserPlusIcon aria-hidden="true" className="size-4 text-muted-foreground" />
      </span>
      <span className="min-w-0 flex-1 truncate">
        {query === '' ? 'Invite someone new' : `Invite “${query}”`}
      </span>
    </CommandItem>
  </CommandGroup>
);

export function Command5() {
  const [query, setQuery] = useState('');
  const [picked, setPicked] = useState<string | null>(null);
  const handlePick = (name: string) => {
    setPicked(name);
    setQuery('');
  };

  return (
    <div className="@container relative flex min-h-107 w-full max-w-md flex-col gap-1 rounded-3xl border bg-card not-dark:bg-clip-padding p-2 text-card-foreground shadow-lg/5 sm:min-h-94">
      <Command
        filteredItems={toGroups(query.trim())}
        items={allGroups}
        onValueChange={setQuery}
        value={query}
      >
        <CommandInput
          aria-label="Who swaps the disk in A4?"
          autoFocus={false}
          className="*:data-[slot=autocomplete-input]:ps-3!"
          placeholder="Who swaps the disk in A4?"
          startAddon={null}
        />
        <CommandPanel>
          <CommandList>
            {({ name, items }: Group) =>
              name === inviteGroup.name ? (
                <InviteRow key={name} query={query.trim()} />
              ) : (
                <CommandGroup items={items} key={name}>
                  <CommandGroupLabel>{name}</CommandGroupLabel>
                  <CommandCollection>
                    {(person: Person) => (
                      <PersonRow
                        key={person.name}
                        onPick={handlePick}
                        person={person}
                        picked={person.name === picked}
                      />
                    )}
                  </CommandCollection>
                </CommandGroup>
              )
            }
          </CommandList>
        </CommandPanel>
      </Command>
      <output className="sr-only">{picked !== null && `${picked} swaps the disk in A4`}</output>
    </div>
  );
}
