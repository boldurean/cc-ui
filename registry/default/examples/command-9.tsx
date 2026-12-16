'use client';

import {
  FileTextIcon,
  type LucideIcon,
  PackageIcon,
  PlusIcon,
  RotateCcwIcon,
  SearchIcon,
  UserIcon,
} from 'lucide-react';
import { useState } from 'react';
import {
  Command,
  CommandCollection,
  CommandGroup,
  CommandGroupLabel,
  CommandInput,
  CommandItem,
  CommandList,
  CommandPanel,
} from '@/registry/default/ui/command';
import { Empty, EmptyDescription, EmptyHeader, EmptyTitle } from '@/registry/default/ui/empty';

type Kind = 'item' | 'order' | 'person';
type Thing = { label: string; kind: Kind; note: string };
type Row = { label: string; icon: LucideIcon; note: string; onRun?: () => void };
type Group = { name: string; items: Row[] };

const kinds: { id: Kind; name: string; icon: LucideIcon }[] = [
  { id: 'item', name: 'Parts', icon: PackageIcon },
  { id: 'order', name: 'Orders', icon: FileTextIcon },
  { id: 'person', name: 'People', icon: UserIcon },
];

const firstThings: Thing[] = [
  { label: 'Patch cable, 3 m', kind: 'item', note: '340 left' },
  { label: 'PO-48213, 240 patch cables', kind: 'order', note: 'On its way' },
  { label: 'PO-48198, 120 patch cables', kind: 'order', note: 'Arrived' },
  { label: 'PO-48176, 60 patch cables', kind: 'order', note: 'Arrived' },
  { label: 'Fiber cable, 3 m', kind: 'item', note: '96 left' },
  { label: 'PO-48202, 40 fiber cables', kind: 'order', note: 'Arrived' },
  { label: 'Rail kit, 2U', kind: 'item', note: '12 left' },
  { label: 'Tim Collins', kind: 'person', note: 'Field engineer' },
];

const knownWords = ['patch cable', 'fiber cable', 'rail kit'];

const find = (things: Thing[], query: string) =>
  things.filter(({ label }) => label.toLowerCase().includes(query.toLowerCase()));

// Close means one letter is missing, as in “pach” for “patch”.
const isClose = (word: string, query: string) => {
  const start = word.slice(0, query.length + 1);
  return [...start].some(
    (_, index) => start.slice(0, index) + start.slice(index + 1) === query.toLowerCase()
  );
};

const countOf = (things: Thing[], kind: Kind) => {
  const { length } = things.filter((thing) => thing.kind === kind);
  return length === 0 ? [] : [`${length} ${kind}${length === 1 ? '' : 's'}`];
};

const toGroups = (found: Thing[]): Group[] =>
  kinds
    .map(({ id, name, icon }) => ({
      name,
      items: found
        .filter(({ kind }) => kind === id)
        .map(({ label, note }) => ({ label, icon, note })),
    }))
    .filter(({ items }) => items.length > 0);

type TriesOptions = {
  things: Thing[];
  query: string;
  onSearch: (words: string) => void;
  onAdd: () => void;
};

const toTries = ({ things, query, onSearch, onAdd }: TriesOptions): Group => {
  const word = knownWords.find((known) => isClose(known, query));
  const hits = word === undefined ? [] : find(things, word);
  const search: Row =
    word === undefined
      ? { label: 'Show everything', icon: RotateCcwIcon, note: '', onRun: () => onSearch('') }
      : {
          label: `Search for “${word}”`,
          icon: SearchIcon,
          note: [...countOf(hits, 'item'), ...countOf(hits, 'order')].join(', '),
          onRun: () => onSearch(word),
        };
  return {
    name: 'Try this',
    items: [
      search,
      { label: `Add “${query}” as a new item`, icon: PlusIcon, note: '', onRun: onAdd },
    ],
  };
};

const ResultRow = ({ icon: Icon, label, note, onRun }: Row) => (
  <CommandItem onClick={onRun} value={label}>
    <Icon aria-hidden="true" />
    <span className="min-w-0 flex-1 truncate">{label}</span>
    <span className="shrink-0 text-muted-foreground text-xs @max-sm:hidden">{note}</span>
  </CommandItem>
);

const NothingFound = ({ query }: { query: string }) => (
  <Empty className="px-3 py-6 md:py-6">
    <EmptyHeader>
      <EmptyTitle className="break-words text-base leading-6">Nothing called “{query}”</EmptyTitle>
      <EmptyDescription>We looked in parts, orders and people</EmptyDescription>
    </EmptyHeader>
  </Empty>
);

export function Command9() {
  const [things, setThings] = useState(firstThings);
  const [text, setText] = useState('pach cable');
  const query = text.trim();
  const found = find(things, query);
  const nothing = found.length === 0;
  const add = () => setThings([{ label: query, kind: 'item', note: 'New' }, ...things]);
  const groups = nothing
    ? [toTries({ things, query, onSearch: setText, onAdd: add })]
    : toGroups(found);

  return (
    <div className="@container relative flex h-88.5 w-full max-w-md flex-col gap-1 rounded-3xl border bg-card not-dark:bg-clip-padding p-2 text-card-foreground shadow-lg/5 sm:h-82.5">
      <Command items={groups} mode="none" onValueChange={setText} value={text}>
        <CommandInput
          aria-label="Find parts, orders and people"
          autoFocus={false}
          className="*:data-[slot=autocomplete-input]:pe-11!"
          clearProps={{ 'aria-label': 'Clear the field', className: 'end-2' }}
          placeholder="Parts, orders, people"
          showClear
        />
        {nothing && <NothingFound query={query} />}
        <CommandPanel>
          <CommandList>
            {({ name, items }: Group) => (
              <CommandGroup items={items} key={name}>
                <CommandGroupLabel>{name}</CommandGroupLabel>
                <CommandCollection>
                  {(row: Row) => <ResultRow key={row.label} {...row} />}
                </CommandCollection>
              </CommandGroup>
            )}
          </CommandList>
        </CommandPanel>
      </Command>
      <output className="sr-only">{nothing && `Nothing called “${query}”`}</output>
    </div>
  );
}
