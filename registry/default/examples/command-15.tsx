'use client';

import { CornerDownLeftIcon, PlusIcon, SearchIcon } from 'lucide-react';
import { useState } from 'react';
import {
  Command,
  CommandCollection,
  CommandEmpty,
  CommandFooter,
  CommandGroup,
  CommandGroupLabel,
  CommandInput,
  CommandItem,
  CommandList,
  CommandPanel,
  CommandSeparator,
} from '@/registry/default/ui/command';
import { Kbd } from '@/registry/default/ui/kbd';

type Part = { name: string; family: string; price: number; stock: string };
type Group = { name: string; items: Part[] };

const order = 'PO-48213';
const rowsInView = 2;

const parts: Part[] = [
  { name: 'Rail kit, 2U', family: 'rail kits', price: 5, stock: '12 in stock' },
  { name: 'Rail kit, 1U', family: 'rail kits', price: 12.5, stock: 'none left until Friday' },
  { name: 'Rail kit, 3U', family: 'rail kits', price: 15, stock: '40 in stock' },
  { name: 'Rail kit, 4U', family: 'rail kits', price: 24, stock: '30 in stock' },
  { name: 'Patch cable, 3 m', family: 'patch cables', price: 4, stock: '340 in stock' },
  { name: 'Patch cable, 5 m', family: 'patch cables', price: 6, stock: '120 in stock' },
  { name: 'Fiber cable, 3 m', family: 'fiber cables', price: 9, stock: '96 in stock' },
];

// Stands in the list as its last row and opens the rest of the matches.
const more: Part = { name: 'Show all', family: '', price: 0, stock: '' };
const moreGroup: Group = { name: 'More', items: [more] };
const allGroups: Group[] = [{ name: 'Parts', items: parts }, moreGroup];

const toPrice = (amount: number) =>
  `€${amount.toLocaleString('en', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`;

const toTotal = (amount: number) =>
  Number.isInteger(amount) ? `€${amount.toLocaleString('en')}` : toPrice(amount);

// “12 rail kits” is the number 12 and the words “rail kit”. Without a number it is one.
const read = (text: string) => {
  const [, digits = '', words = ''] = /^(\d{0,4})\s*(?:[x×]\s+)?(.*)$/.exec(text.trim()) ?? [];
  return { count: Math.max(1, Number(digits)), words: words.toLowerCase().replace(/s$/, '') };
};

const find = (words: string) =>
  words === '' ? [] : parts.filter(({ name }) => name.toLowerCase().includes(words));

const toGroups = (found: Part[], showAll: boolean): Group[] => {
  const shown = showAll ? found : found.slice(0, rowsInView);
  return [
    { name: 'Parts', items: shown },
    { ...moreGroup, items: shown.length < found.length ? moreGroup.items : [] },
  ].filter(({ items }) => items.length > 0);
};

const nameAll = (found: Part[]) => {
  const family = found.at(0)?.family ?? '';
  return found.every((part) => part.family === family)
    ? `Show all ${family}`
    : `Show all ${found.length} parts`;
};

type PartRowProps = { part: Part; count: number; onAdd: () => void };

const PartRow = ({ part, count, onAdd }: PartRowProps) => (
  <CommandItem className="h-13 sm:h-13" onClick={onAdd} value={part}>
    <span className="min-w-7 shrink-0 font-medium text-muted-foreground text-sm tabular-nums in-data-highlighted:text-primary">
      {count} ×
    </span>
    <span className="min-w-0 flex-1">
      <span className="block truncate font-medium text-sm leading-5">{part.name}</span>
      <span className="block truncate text-muted-foreground text-xs leading-4 first-letter:uppercase">
        <span className="@max-2xs:hidden">{toPrice(part.price)} each, </span>
        {part.stock}
      </span>
    </span>
    <span className="shrink-0 text-sm tabular-nums">{toPrice(count * part.price)}</span>
  </CommandItem>
);

type MoreRowProps = { label: string; onShow: () => void };

const MoreRow = ({ label, onShow }: MoreRowProps) => (
  <CommandGroup items={moreGroup.items}>
    <CommandSeparator />
    <CommandItem onClick={onShow} value={more}>
      <SearchIcon aria-hidden="true" />
      <span className="min-w-0 flex-1 truncate">{label}</span>
    </CommandItem>
  </CommandGroup>
);

type ResultsProps = {
  count: number;
  found: Part[];
  onAdd: (part: Part) => void;
  onShow: () => void;
};

const Results = ({ count, found, onAdd, onShow }: ResultsProps) => (
  <CommandList>
    {({ name, items }: Group) =>
      name === moreGroup.name ? (
        <MoreRow key={name} label={nameAll(found)} onShow={onShow} />
      ) : (
        <CommandGroup items={items} key={name}>
          <div className="flex items-center justify-between pe-3">
            <CommandGroupLabel>{name}</CommandGroupLabel>
            <span aria-hidden="true" className="font-medium text-muted-foreground text-xs">
              Sum
            </span>
          </div>
          <CommandCollection>
            {(part: Part) => (
              <PartRow count={count} key={part.name} onAdd={() => onAdd(part)} part={part} />
            )}
          </CommandCollection>
        </CommandGroup>
      )
    }
  </CommandList>
);

type TotalProps = { total: number; next: number; added: string };

const Total = ({ total, next, added }: TotalProps) => {
  const before = added === '' ? 'The order is at' : `Added ${added}, now`;
  return (
    <CommandFooter className="-mx-2 mt-1 -mb-2 h-13 rounded-b-[calc(var(--radius-3xl)-1px)] px-5 text-sm">
      <p aria-live="polite" className="leading-5 tabular-nums">
        {next === total ? before : `The order goes from ${toTotal(total)} to`}{' '}
        <strong className="font-semibold text-foreground">{toTotal(next)}</strong>
      </p>
      <p
        className={`flex shrink-0 items-center gap-1.5 text-xs @max-xs:hidden ${next === total ? 'invisible' : ''}`}
      >
        <Kbd>
          <CornerDownLeftIcon aria-hidden="true" />
          <span className="sr-only">Enter</span>
        </Kbd>
        Add
      </p>
    </CommandFooter>
  );
};

export function Command15() {
  const [text, setText] = useState('12 rail kit');
  const [showAll, setShowAll] = useState(false);
  const [marked, setMarked] = useState(parts.at(0));
  const [total, setTotal] = useState(5800);
  const [added, setAdded] = useState('');
  const { count, words } = read(text);
  const found = find(words);

  const change = (next: string) => {
    setText(next);
    setShowAll(false);
  };
  const add = (part: Part) => {
    setTotal(total + count * part.price);
    setAdded(`${count} × ${part.name}`);
    change('');
  };

  return (
    <div className="@container relative flex w-full max-w-md flex-col gap-1 rounded-3xl border bg-card not-dark:bg-clip-padding p-2 text-card-foreground shadow-lg/5">
      <Command
        filteredItems={toGroups(found, showAll)}
        items={allGroups}
        onItemHighlighted={(item) => setMarked(parts.find((part) => part === item))}
        onValueChange={change}
        value={text}
      >
        <div className="relative">
          <CommandInput
            aria-label={`Add parts to ${order}`}
            autoFocus={false}
            className="*:data-[slot=autocomplete-input]:pe-24"
            placeholder="e.g. 12 rail kit"
            startAddon={<PlusIcon className="mx-0! size-5 text-muted-foreground" />}
          />
          <p
            aria-hidden="true"
            className="pointer-events-none absolute inset-y-0 end-3 flex items-center text-muted-foreground text-xs tabular-nums"
          >
            to {order}
          </p>
        </div>
        <CommandPanel className="h-52">
          <CommandEmpty>
            {words === '' ? 'Type a number and a part' : 'No part with that name'}
          </CommandEmpty>
          <Results count={count} found={found} onAdd={add} onShow={() => setShowAll(true)} />
        </CommandPanel>
      </Command>
      <Total
        added={added}
        next={total + (marked === undefined ? 0 : count * marked.price)}
        total={total}
      />
    </div>
  );
}
