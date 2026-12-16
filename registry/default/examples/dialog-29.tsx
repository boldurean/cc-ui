'use client';

import { SearchIcon } from 'lucide-react';
import { type KeyboardEvent, type Ref, useRef, useState } from 'react';
import { Button } from '@/registry/default/ui/button';
import {
  Dialog,
  DialogHeader,
  DialogPanel,
  DialogPopup,
  DialogTitle,
  DialogTrigger,
} from '@/registry/default/ui/dialog';
import { InputGroup, InputGroupAddon, InputGroupInput } from '@/registry/default/ui/input-group';
import { Kbd, KbdGroup } from '@/registry/default/ui/kbd';

const groups = [
  {
    name: 'Go to',
    rows: [
      { name: 'Orders', keys: ['G', 'O'] },
      { name: 'Stock', keys: ['G', 'S'] },
      { name: 'Racks', keys: ['G', 'R'] },
      { name: 'Tickets', keys: ['G', 'T'] },
    ],
  },
  {
    name: 'In a list',
    rows: [
      { name: 'Next row', keys: ['J'] },
      { name: 'Row before', keys: ['K'] },
      { name: 'Pick the row', keys: ['X'] },
      { name: 'Open the row', keys: ['Enter'] },
    ],
  },
  {
    name: 'Everywhere',
    rows: [
      { name: 'Search', keys: ['⌘', 'K'] },
      { name: 'New ticket', keys: ['N'] },
      { name: 'Show these keys', keys: ['?'] },
    ],
  },
  {
    name: 'In a ticket',
    rows: [
      { name: 'Reply', keys: ['R'] },
      { name: 'Hand over', keys: ['H'] },
      { name: 'Close the ticket', keys: ['E'] },
    ],
  },
];

type Group = (typeof groups)[number];
type Row = Group['rows'][number];

const allRows = groups.flatMap(({ rows }) => rows);

const startsWith = (keys: string[], pressed: string[]) =>
  pressed.every((key, index) => keys.at(index) === key);

// A key goes on with the keys before it, such as G and then O. When no row fits, it starts anew.
const addKey = (pressed: string[], key: string) =>
  [[...pressed, key], [key]].find((keys) => allRows.some((row) => startsWith(row.keys, keys))) ??
  [];

const keyNames: Record<string, string> = { Meta: '⌘', Control: '⌘', Enter: 'Enter' };
const nameOf = (key: string) => keyNames[key] ?? key.toUpperCase();

const matches =
  (search: string) =>
  ({ name, keys }: Row) =>
    `${name} ${keys.join(' ')}`.toLowerCase().includes(search.trim().toLowerCase());

const litKey = 'bg-cobalt-500/12 text-cobalt-700 dark:bg-cobalt-400/16 dark:text-cobalt-300';

const KeyRow = ({ row: { name, keys }, pressed }: { row: Row; pressed: string[] }) => {
  const lit = startsWith(keys, pressed) ? pressed.length : 0;

  return (
    <li className="flex h-9 items-center justify-between gap-4 border-t text-sm first:border-t-0">
      {name}
      <KbdGroup>
        {keys.map((key, index) => (
          <Kbd className={index < lit ? litKey : undefined} key={key}>
            {key}
          </Kbd>
        ))}
      </KbdGroup>
    </li>
  );
};

const KeyGroup = ({ group: { name, rows }, pressed }: { group: Group; pressed: string[] }) => {
  const waits = pressed.join() === 'G' && rows.some(({ keys }) => startsWith(keys, pressed));

  return (
    <div className="flex flex-col gap-1">
      <div className="flex justify-between gap-4 text-xs leading-4">
        <p className="text-muted-foreground">{name}</p>
        <p aria-live="polite" className="text-cobalt-700 dark:text-cobalt-300">
          {waits ? 'G is pressed, now the next key' : ''}
        </p>
      </div>
      <ul aria-label={name}>
        {rows.map((row) => (
          <KeyRow key={row.name} pressed={pressed} row={row} />
        ))}
      </ul>
    </div>
  );
};

type KeySearchProps = {
  ref: Ref<HTMLInputElement>;
  value: string;
  onChange: (value: string) => void;
};

const KeySearch = ({ ref, value, onChange }: KeySearchProps) => (
  <InputGroup>
    <InputGroupAddon>
      <SearchIcon aria-hidden="true" />
    </InputGroupAddon>
    <InputGroupInput
      aria-label="Search the keys"
      onChange={(event) => onChange(event.target.value)}
      placeholder="e.g. Reply"
      ref={ref}
      type="search"
      value={value}
    />
    <InputGroupAddon align="inline-end">
      <Kbd>/</Kbd>
    </InputGroupAddon>
  </InputGroup>
);

const KeyList = ({ search, pressed }: { search: string; pressed: string[] }) => {
  const found = groups
    .map((group) => ({ ...group, rows: group.rows.filter(matches(search)) }))
    .filter(({ rows }) => rows.length > 0);

  if (found.length === 0)
    return (
      <p className="py-6 text-center text-muted-foreground text-sm">
        No key for “{search.trim()}”. Try a shorter word.
      </p>
    );

  return (
    <div className="grid gap-x-10 gap-y-6 sm:grid-cols-2">
      {found.map((group) => (
        <KeyGroup group={group} key={group.name} pressed={pressed} />
      ))}
    </div>
  );
};

export function Dialog29() {
  const popupRef = useRef<HTMLDivElement>(null);
  const searchRef = useRef<HTMLInputElement>(null);
  const [search, setSearch] = useState('');
  const [pressed, setPressed] = useState<string[]>([]);

  // In the search a key is a letter, and on a button Enter presses it.
  const handleKeyDown = (event: KeyboardEvent<HTMLDivElement>) => {
    const { target, key, repeat } = event;
    const busy = target instanceof Element && target.closest('input, button') !== null;
    if (busy || repeat || key === 'Shift') return;

    const keys = addKey(pressed, nameOf(key));
    setPressed(keys);
    // These two also do something in some browsers.
    if (key === '/' || keys.join() === '⌘,K') event.preventDefault();
    if (key === '/') searchRef.current?.focus();
  };

  return (
    <Dialog onOpenChange={() => setPressed([])}>
      <DialogTrigger render={<Button variant="outline" />}>Show all keys</DialogTrigger>
      {/* The focus starts on the popup, so people can try the keys at once. */}
      <DialogPopup
        className="sm:max-w-152"
        initialFocus={popupRef}
        onKeyDown={handleKeyDown}
        ref={popupRef}
      >
        <DialogHeader className="gap-4">
          <DialogTitle>Keyboard shortcuts</DialogTitle>
          <KeySearch onChange={setSearch} ref={searchRef} value={search} />
        </DialogHeader>
        {/* As high as the whole list, so the search keeps its place while people type. */}
        <DialogPanel className="min-h-171 sm:min-h-86">
          <KeyList pressed={pressed} search={search} />
        </DialogPanel>
      </DialogPopup>
    </Dialog>
  );
}
