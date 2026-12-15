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
  CommandInput,
  CommandItem,
  CommandList,
  CommandPanel,
} from '@/registry/default/ui/command';
import { Empty, EmptyDescription, EmptyHeader, EmptyTitle } from '@/registry/default/ui/empty';

type Kind = 'item' | 'order' | 'person';
type Thing = { label: string; kind: Kind; note: string };
// With `next` the words go into the field. Without it they become a new item.
type Try = { label: string; icon: LucideIcon; note: string; next?: string };

const icons = { item: PackageIcon, order: FileTextIcon, person: UserIcon };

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

const toTries = (things: Thing[], query: string): Try[] => {
  const word = knownWords.find((known) => isClose(known, query));
  const hits = word === undefined ? [] : find(things, word);
  return [
    word === undefined
      ? { label: 'Show everything', icon: RotateCcwIcon, note: '', next: '' }
      : {
          label: `Search for “${word}”`,
          icon: SearchIcon,
          note: [...countOf(hits, 'item'), ...countOf(hits, 'order')].join(', '),
          next: word,
        },
    { label: `Add “${query}” as a new item`, icon: PlusIcon, note: '' },
  ];
};

type RowProps = { icon: LucideIcon; label: string; note: string; onRun?: () => void };

const Row = ({ icon: Icon, label, note, onRun }: RowProps) => (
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
      <EmptyDescription>We looked in equipment, orders and people</EmptyDescription>
    </EmptyHeader>
  </Empty>
);

export function Command9() {
  const [things, setThings] = useState(firstThings);
  const [text, setText] = useState('pach cable');
  const query = text.trim();
  const found = find(things, query).slice(0, 6);
  const nothing = found.length === 0;
  const add = () => setThings([{ label: query, kind: 'item', note: 'New' }, ...things]);

  return (
    <div className="@container relative flex min-h-88.5 w-full max-w-md flex-col gap-1 rounded-3xl border bg-card not-dark:bg-clip-padding p-2 text-card-foreground shadow-lg/5 sm:min-h-82.5">
      <Command
        items={nothing ? toTries(things, query) : found}
        mode="none"
        onValueChange={setText}
        value={text}
      >
        <CommandInput
          aria-label="Find anything"
          autoFocus={false}
          className="*:data-[slot=autocomplete-input]:pe-11!"
          clearProps={{ 'aria-label': 'Clear the field', className: 'end-2' }}
          placeholder="Find anything"
          showClear
        />
        {nothing && <NothingFound query={query} />}
        <CommandPanel>
          {nothing && (
            <p className="flex h-7 items-center px-3 font-medium text-muted-foreground text-xs">
              Try this
            </p>
          )}
          <CommandList>
            {nothing
              ? ({ label, icon, note, next }: Try) => (
                  <Row
                    icon={icon}
                    key={label}
                    label={label}
                    note={note}
                    onRun={next === undefined ? add : () => setText(next)}
                  />
                )
              : ({ label, kind, note }: Thing) => (
                  <Row icon={icons[kind]} key={label} label={label} note={note} />
                )}
          </CommandList>
        </CommandPanel>
      </Command>
      <output className="sr-only">{nothing && `Nothing called “${query}”`}</output>
    </div>
  );
}
