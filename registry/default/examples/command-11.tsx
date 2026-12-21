'use client';

import { CalendarIcon, FileTextIcon, type LucideIcon, PackageIcon, PlusIcon } from 'lucide-react';
import { useRef, useState } from 'react';
import { Button } from '@/registry/default/ui/button';
import {
  Command,
  CommandCollection,
  CommandEmpty,
  CommandGroup,
  CommandGroupLabel,
  CommandInput,
  CommandItem,
  CommandList,
  CommandPanel,
} from '@/registry/default/ui/command';

type Entry = { label: string; note: string; icon: LucideIcon };
type Group = { name: string; items: Entry[] };

const firstRecent: Entry[] = [
  { label: 'PO-48213', note: 'Rack server, 2U', icon: PackageIcon },
  { label: 'Ticket 4812', note: 'Hall 2', icon: FileTextIcon },
];

const older: Entry[] = [
  { label: 'PO-48211', note: 'SSD, 960 GB', icon: PackageIcon },
  { label: 'PO-48207', note: 'Rail kit, 1U', icon: PackageIcon },
  { label: 'Ticket 4806', note: 'Rack B2', icon: FileTextIcon },
];

const suggested: Entry[] = [
  { label: 'New order', note: '', icon: PlusIcon },
  { label: 'Plan a visit', note: '', icon: CalendarIcon },
];

const everything = [...firstRecent, ...older, ...suggested];
const allGroups: Group[] = [{ name: 'Everything', items: everything }];
const recentName = 'Recent';

const find = (query: string) =>
  everything.filter(({ label, note }) =>
    `${label} ${note}`.toLowerCase().includes(query.toLowerCase())
  );

// Four matches are as tall as the list people start with.
const toGroups = (recent: Entry[], query: string): Group[] =>
  (query === ''
    ? [
        { name: recentName, items: recent },
        { name: 'Suggested', items: suggested },
      ]
    : [{ name: 'Matches', items: find(query).slice(0, 4) }]
  ).filter(({ items }) => items.length > 0);

const EntryRow = ({ entry, onOpen }: { entry: Entry; onOpen: (entry: Entry) => void }) => (
  <CommandItem onClick={() => onOpen(entry)} value={entry}>
    <entry.icon aria-hidden="true" />
    <span className="min-w-0 flex-1 truncate">{entry.label}</span>
    <span className="shrink-0 text-muted-foreground text-xs">{entry.note}</span>
  </CommandItem>
);

const ClearButton = ({ onClear }: { onClear: () => void }) => (
  <Button
    aria-label="Clear the recent list"
    className="text-muted-foreground focus-visible:ring-inset"
    onClick={onClear}
    size="xs"
    variant="ghost"
  >
    Clear
  </Button>
);

export function Command11() {
  const field = useRef<HTMLInputElement>(null);
  const [recent, setRecent] = useState(firstRecent);
  const [text, setText] = useState('');
  const [opened, setOpened] = useState('');

  const open = (entry: Entry) => {
    setText('');
    if (suggested.includes(entry)) return;
    setRecent([entry, ...recent.filter((other) => other !== entry)].slice(0, 2));
    setOpened(entry.label);
  };
  // The button goes away with its group, so the focus moves to the field.
  const clear = () => {
    setRecent([]);
    field.current?.focus();
  };

  return (
    <div className="relative flex h-82 w-full max-w-82 flex-col gap-1 rounded-3xl border bg-card not-dark:bg-clip-padding p-2 text-card-foreground shadow-lg/5 sm:h-78">
      <Command
        filteredItems={toGroups(recent, text.trim())}
        items={allGroups}
        onValueChange={setText}
        value={text}
      >
        <CommandInput
          aria-label="Find orders, tickets and actions"
          autoFocus={false}
          placeholder="Find an order or ticket"
          ref={field}
        />
        <CommandPanel>
          <CommandEmpty>Nothing with that name</CommandEmpty>
          <CommandList>
            {({ name, items }: Group) => (
              <CommandGroup items={items} key={name}>
                <div className="flex h-7 items-center justify-between pe-1">
                  <CommandGroupLabel>{name}</CommandGroupLabel>
                  {name === recentName && <ClearButton onClear={clear} />}
                </div>
                <CommandCollection>
                  {(entry: Entry) => <EntryRow entry={entry} key={entry.label} onOpen={open} />}
                </CommandCollection>
              </CommandGroup>
            )}
          </CommandList>
        </CommandPanel>
      </Command>
      <output className="sr-only">{opened !== '' && `Opened ${opened}`}</output>
    </div>
  );
}
