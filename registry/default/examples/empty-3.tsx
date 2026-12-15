'use client';

import { SearchIcon } from 'lucide-react';
import { useRef, useState } from 'react';
import { Button } from '@/registry/default/ui/button';
import {
  Empty,
  EmptyContent,
  EmptyDescription,
  EmptyHeader,
  EmptyMedia,
  EmptyTitle,
} from '@/registry/default/ui/empty';
import { InputGroup, InputGroupAddon, InputGroupInput } from '@/registry/default/ui/input-group';

const allItems = (1284).toLocaleString('en');

const usedLast = [
  { id: 'FC-210', name: 'Fiber cable, 10 m', stock: 64 },
  { id: 'FC-205', name: 'Fiber cable, 5 m', stock: 120 },
  { id: 'NC-020', name: 'Network cable, 2 m', stock: 310 },
  { id: 'SW-048', name: 'Switch, 48 ports', stock: 6 },
];

type Item = (typeof usedLast)[number];

const fits = ({ id, name }: Item, words: string) =>
  `${id} ${name}`.toLowerCase().includes(words.toLowerCase());

const NoItems = ({ words, onClear }: { words: string; onClear: () => void }) => (
  <Empty className="min-h-70 gap-4 px-4 py-8 md:py-8">
    <EmptyHeader className="max-w-56">
      <EmptyMedia variant="icon">
        <SearchIcon aria-hidden="true" />
      </EmptyMedia>
      <EmptyTitle className="wrap-anywhere font-semibold text-base">
        No items for “{words}”
      </EmptyTitle>
      <EmptyDescription>
        Check the spelling, or search by item number, like FC-210.
      </EmptyDescription>
    </EmptyHeader>
    <EmptyContent>
      <Button onClick={onClear} variant="outline">
        Clear search
      </Button>
    </EmptyContent>
  </Empty>
);

const ItemList = ({ items }: { items: Item[] }) => (
  <ul className="min-h-70">
    {items.map(({ id, name, stock }) => (
      <li
        className="flex h-14 items-center justify-between gap-3 border-t px-4 first:border-t-0"
        key={id}
      >
        <div className="min-w-0">
          <p className="truncate font-medium text-sm leading-5">{name}</p>
          <p className="text-muted-foreground text-xs leading-4">{id}</p>
        </div>
        <p className="shrink-0 text-muted-foreground text-sm tabular-nums">{stock} in stock</p>
      </li>
    ))}
  </ul>
);

export function Empty3() {
  const [query, setQuery] = useState('fiber cabel');
  const input = useRef<HTMLInputElement | null>(null);
  const words = query.trim();
  const found = usedLast.filter((item) => fits(item, words));

  const clear = () => {
    setQuery('');
    input.current?.focus();
  };

  return (
    <div className="w-full max-w-md overflow-hidden rounded-2xl border bg-background shadow-xs/5">
      <div className="border-b p-3">
        <InputGroup>
          <InputGroupInput
            aria-label="Search items"
            onValueChange={setQuery}
            placeholder="Search items"
            ref={input}
            type="search"
            value={query}
          />
          <InputGroupAddon>
            <SearchIcon aria-hidden="true" />
          </InputGroupAddon>
          <InputGroupAddon align="inline-end">
            <span
              aria-live="polite"
              className="whitespace-nowrap text-muted-foreground text-xs tabular-nums"
            >
              {words === '' ? `${allItems} items` : `${found.length} of ${allItems}`}
            </span>
          </InputGroupAddon>
        </InputGroup>
      </div>
      {words === '' && <p className="px-4 pt-3 text-muted-foreground text-xs">Used last</p>}
      {found.length > 0 ? <ItemList items={found} /> : <NoItems onClear={clear} words={words} />}
    </div>
  );
}
