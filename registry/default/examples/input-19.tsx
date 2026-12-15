'use client';

import { SearchIcon, XIcon } from 'lucide-react';
import { useRef, useState } from 'react';
import { Button } from '@/registry/default/ui/button';
import { Frame, FrameFooter, FrameHeader, FramePanel } from '@/registry/default/ui/frame';
import { InputGroup, InputGroupAddon, InputGroupInput } from '@/registry/default/ui/input-group';

const items = [
  { id: 'PC-204', name: 'Patch cable, 3 m', supplier: 'Hartmann', stock: 340 },
  { id: 'SD-018', name: 'SSD, 960 GB', supplier: 'Northlink', stock: 18 },
  { id: 'PW-112', name: 'Power cable set', supplier: 'Hartmann', stock: 40 },
  { id: 'RK-220', name: 'Rail kit, 2U', supplier: 'Hartmann', stock: 12 },
];

type Item = (typeof items)[number];

const noteOf = ({ id, supplier }: Item) => `${id} · ${supplier}`;

const matches = (item: Item, query: string) =>
  [item.name, noteOf(item)].some((text) => text.toLowerCase().includes(query));

const Marked = ({ text, query }: { text: string; query: string }) => {
  const start = text.toLowerCase().indexOf(query);
  const end = start + query.length;
  if (query === '' || start === -1) return text;

  return (
    <>
      {text.slice(0, start)}
      <mark className="-mx-0.5 rounded-sm bg-warning/32 px-0.5 text-foreground">
        {text.slice(start, end)}
      </mark>
      {text.slice(end)}
    </>
  );
};

const ItemRow = ({ item, query }: { item: Item; query: string }) => (
  <li
    className={`flex items-center justify-between gap-4 border-t px-4 py-2 transition-opacity first:border-t-0 ${matches(item, query) ? '' : 'opacity-50'}`}
  >
    <div className="min-w-0">
      <p className="font-medium text-sm leading-5">
        <Marked query={query} text={item.name} />
      </p>
      <p className="text-muted-foreground text-xs leading-4">
        <Marked query={query} text={noteOf(item)} />
      </p>
    </div>
    <p className="text-sm tabular-nums">
      {item.stock}
      <span className="sr-only"> in stock</span>
    </p>
  </li>
);

type SearchProps = { value: string; onChange: (value: string) => void };

const Search = ({ value, onChange }: SearchProps) => {
  const field = useRef<HTMLInputElement>(null);
  const clear = () => {
    onChange('');
    field.current?.focus();
  };

  return (
    <InputGroup>
      <InputGroupInput
        aria-label="Search the stock"
        autoComplete="off"
        enterKeyHint="search"
        onValueChange={onChange}
        placeholder="Name, number or supplier"
        ref={field}
        type="search"
        value={value}
      />
      <InputGroupAddon>
        <SearchIcon aria-hidden="true" />
      </InputGroupAddon>
      {value !== '' && (
        <InputGroupAddon align="inline-end">
          <Button aria-label="Clear the search" onClick={clear} size="icon-xs" variant="ghost">
            <XIcon aria-hidden="true" />
          </Button>
        </InputGroupAddon>
      )}
    </InputGroup>
  );
};

export function Input19() {
  const [text, setText] = useState('cable');
  const [only, setOnly] = useState(false);
  const query = text.trim().toLowerCase();
  const hits = items.filter((item) => matches(item, query));
  const filtered = only && query !== '';
  const shown = filtered ? hits : items;

  return (
    <Frame className="w-full max-w-md">
      <FrameHeader className="px-1 pt-1 pb-2">
        <Search onChange={setText} value={text} />
      </FrameHeader>
      <FramePanel className="overflow-hidden p-0">
        <ul aria-label="Stock">
          {shown.map((item) => (
            <ItemRow item={item} key={item.id} query={query} />
          ))}
        </ul>
        {shown.length === 0 && (
          <p className="px-4 py-4.5 text-muted-foreground text-sm">Try a shorter word</p>
        )}
      </FramePanel>
      <FrameFooter className="flex items-center justify-between gap-4 ps-4 pe-1 pt-2 pb-1">
        <p aria-live="polite" className="text-muted-foreground text-sm tabular-nums">
          {query === '' ? `${items.length} items` : `${hits.length} of ${items.length} items match`}
        </p>
        <Button disabled={query === ''} onClick={() => setOnly(!only)} variant="outline">
          {filtered ? 'Show all' : 'Show only these'}
        </Button>
      </FrameFooter>
    </Frame>
  );
}
