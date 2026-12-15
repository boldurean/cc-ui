'use client';

import { ChevronDownIcon, SearchIcon } from 'lucide-react';
import { useState } from 'react';
import { Button } from '@/registry/default/ui/button';
import {
  Frame,
  FrameFooter,
  FrameHeader,
  FramePanel,
  FrameTitle,
} from '@/registry/default/ui/frame';
import { InputGroup, InputGroupAddon, InputGroupInput } from '@/registry/default/ui/input-group';
import {
  Menu,
  MenuPopup,
  MenuRadioGroup,
  MenuRadioItem,
  MenuTrigger,
} from '@/registry/default/ui/menu';

const parts = [
  { id: 'PC-204', name: 'Patch cable, 3 m', shelf: 'B4', unit: 'pieces', dublin: 200, cork: 140 },
  { id: 'FC-210', name: 'Fiber cable, 3 m', shelf: 'B4', unit: 'pieces', dublin: 60, cork: 36 },
  { id: 'RK-220', name: 'Rail kit, 2U', shelf: 'B4', unit: 'pieces', dublin: 8, cork: 4 },
  { id: 'RK-300', name: 'Rail kit, 1U', shelf: 'B4', unit: 'pieces', dublin: 0, cork: 0 },
  { id: 'CN-018', name: 'Cage nuts, 100', shelf: 'B4', unit: 'packs', dublin: 1600, cork: 810 },
  { id: 'SD-018', name: 'SSD, 960 GB', shelf: 'C1', unit: 'pieces', dublin: 18, cork: 0 },
  { id: 'DK-040', name: 'Docking station', shelf: 'A2', unit: 'pieces', dublin: 72, cork: 48 },
  { id: 'PW-112', name: 'Power cable set', shelf: 'A3', unit: 'pieces', dublin: 28, cork: 12 },
];

type Part = (typeof parts)[number];

const sites = { all: 'All sites', dublin: 'Dublin', cork: 'Cork' };
const stocks = { in: 'In stock', any: 'Any stock' };

type Site = keyof typeof sites;
type Stock = keyof typeof stocks;

const amounts: Record<Site, (part: Part) => number> = {
  all: ({ dublin, cork }) => dublin + cork,
  dublin: ({ dublin }) => dublin,
  cork: ({ cork }) => cork,
};

const note = ({ id, shelf }: Part) => `${id} · Shelf ${shelf}`;

const matches = (part: Part, query: string) =>
  `${part.name} ${note(part)}`.toLowerCase().includes(query);

const outOfStock = (count: number, stock: Stock) =>
  `${count}${stock === 'in' ? ' more' : ''} ${count === 1 ? 'is' : 'are'}`;

const Highlight = ({ text, query }: { text: string; query: string }) => {
  const start = query === '' ? -1 : text.toLowerCase().indexOf(query);
  const end = start + query.length;

  return start === -1 ? (
    text
  ) : (
    <>
      {text.slice(0, start)}
      <mark className="bg-transparent font-semibold text-foreground">{text.slice(start, end)}</mark>
      {text.slice(end)}
    </>
  );
};

type FilterProps<Id extends string> = {
  label: string;
  options: Record<Id, string>;
  value: Id;
  onChange: (value: Id) => void;
};

const Filter = <Id extends string>({ label, options, value, onChange }: FilterProps<Id>) => (
  <Menu>
    <MenuTrigger render={<Button aria-label={`${label}: ${options[value]}`} variant="outline" />}>
      {options[value]}
      <ChevronDownIcon aria-hidden="true" />
    </MenuTrigger>
    <MenuPopup align="end">
      <MenuRadioGroup onValueChange={onChange} value={value}>
        {Object.entries<string>(options).map(([id, name]) => (
          <MenuRadioItem closeOnClick key={id} value={id}>
            {name}
          </MenuRadioItem>
        ))}
      </MenuRadioGroup>
    </MenuPopup>
  </Menu>
);

type RowProps = { part: Part; amount: number; query: string };

const PartRow = ({ part, amount, query }: RowProps) => (
  <li className="flex items-center justify-between gap-3 border-t px-4 py-1.5 first:border-t-0">
    <div>
      <p className="font-medium text-sm leading-5">{part.name}</p>
      <p className="text-muted-foreground text-xs leading-4">
        <Highlight query={query} text={note(part)} />
      </p>
    </div>
    <p className="text-muted-foreground text-sm tabular-nums">
      <span className={amount === 0 ? 'text-destructive-foreground' : 'text-foreground'}>
        {amount.toLocaleString('en')}
      </span>{' '}
      {part.unit}
    </p>
  </li>
);

type ResultProps = { found: Part[]; site: Site; query: string };

const Results = ({ found, site, query }: ResultProps) => (
  <FramePanel className="p-0">
    {found.length === 0 ? (
      <p className="px-4 py-8 text-center text-muted-foreground text-sm">No parts found</p>
    ) : (
      <ul>
        {found.map((part) => (
          <PartRow amount={amounts[site](part)} key={part.id} part={part} query={query} />
        ))}
      </ul>
    )}
  </FramePanel>
);

export function Frame13() {
  const [search, setSearch] = useState('shelf B4');
  const [site, setSite] = useState<Site>('all');
  const [stock, setStock] = useState<Stock>('in');
  const query = search.trim().toLowerCase();
  const found = parts.filter((part) => matches(part, query));
  const inStock = found.filter((part) => amounts[site](part) > 0);
  const shown = stock === 'in' ? inStock : found;
  const out = found.length - inStock.length;

  return (
    <Frame className="@container w-full max-w-md">
      <FrameHeader className="h-12 flex-row items-center justify-between px-4 py-0">
        <FrameTitle>Parts</FrameTitle>
        <p aria-live="polite" className="text-muted-foreground text-sm tabular-nums">
          {shown.length} of {parts.length}
        </p>
      </FrameHeader>
      <div className="flex @max-sm:flex-wrap gap-2 px-2 pb-2">
        <InputGroup>
          <InputGroupAddon>
            <SearchIcon aria-hidden="true" />
          </InputGroupAddon>
          <InputGroupInput
            aria-label="Search parts"
            onChange={({ currentTarget }) => setSearch(currentTarget.value)}
            placeholder="Name, number or shelf"
            type="search"
            value={search}
          />
        </InputGroup>
        <Filter label="Site" onChange={setSite} options={sites} value={site} />
        <Filter label="Stock" onChange={setStock} options={stocks} value={stock} />
      </div>
      <Results found={shown} query={query} site={site} />
      <FrameFooter className="flex min-h-11 items-center justify-between gap-4 ps-4 pe-1 pt-2 pb-1">
        <p className="text-muted-foreground text-sm">
          {out === 0 ? 'None out of stock' : `${outOfStock(out, stock)} out of stock`}
        </p>
        {out > 0 && (
          <Button onClick={() => setStock(stock === 'in' ? 'any' : 'in')} variant="ghost">
            {stock === 'in' ? 'Show' : 'Hide'} {out === 1 ? 'it' : 'them'}
          </Button>
        )}
      </FrameFooter>
    </Frame>
  );
}
