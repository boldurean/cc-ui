'use client';

import { SearchIcon, XIcon } from 'lucide-react';
import { useRef, useState } from 'react';
import { Button } from '@/registry/default/ui/button';
import { InputGroup, InputGroupAddon, InputGroupInput } from '@/registry/default/ui/input-group';
import {
  Select,
  SelectItem,
  SelectPopup,
  SelectTrigger,
  SelectValue,
} from '@/registry/default/ui/select';

const scopes = [
  { label: 'Everywhere', value: 'all' },
  { label: 'Parts', value: 'parts' },
  { label: 'Orders', value: 'orders' },
  { label: 'Suppliers', value: 'suppliers' },
];

const railKits = ['1U', '2U', '3U', '4U', '5U', '6U', '8U'].flatMap((height) => [
  `Rail kit ${height} short`,
  `Rail kit ${height} long`,
]);
const cables = ['1 m', '2 m', '3 m', '5 m', '10 m'].map((length) => `Patch cable ${length}`);
const orderNumbers = [148, 152, 157, 161, 166, 174, 179, 185, 190, 198, 204, 213];
const supplierAreas = ['North', 'South', 'East', 'West', 'Central'];

const entries = [
  ...[...railKits, ...cables].map((text) => ({ scope: 'parts', text })),
  ...orderNumbers.map((number) => ({ scope: 'orders', text: `PO-48${number} rail kit` })),
  ...supplierAreas.map((area) => ({ scope: 'suppliers', text: `${area} rail kits and racks` })),
];

const countIn = (scope: string, query: string) =>
  entries
    .filter((entry) => scope === 'all' || entry.scope === scope)
    .filter(({ text }) => text.toLowerCase().includes(query.trim().toLowerCase())).length;

// The group draws the border, so the trigger only keeps the line between the two parts.
const triggerClassName =
  'order-last min-h-0 w-fit min-w-0 shrink-0 self-stretch rounded-s-none border-0 border-s bg-transparent font-medium shadow-none before:hidden sm:min-h-0 dark:bg-transparent';

export function InputGroup20() {
  const [query, setQuery] = useState('rail kit');
  const [scope, setScope] = useState('parts');
  const field = useRef<HTMLInputElement>(null);
  const count = countIn(scope, query);
  const name = `Search ${scopes.find(({ value }) => value === scope)?.label.toLowerCase()}`;
  const clear = () => {
    setQuery('');
    field.current?.focus();
  };

  return (
    <div className="@container w-full max-w-82">
      <InputGroup>
        <InputGroupInput
          aria-label={name}
          onValueChange={setQuery}
          placeholder={name}
          ref={field}
          type="search"
          value={query}
        />
        <InputGroupAddon>
          <SearchIcon aria-hidden="true" />
        </InputGroupAddon>
        <InputGroupAddon
          align="inline-end"
          className="gap-1 whitespace-nowrap text-muted-foreground text-xs tabular-nums has-[>button]:me-0"
        >
          {query !== '' && (
            <Button aria-label="Clear search" onClick={clear} size="icon-xs" variant="ghost">
              <XIcon aria-hidden="true" />
            </Button>
          )}
          <span aria-live="polite">
            {count}
            <span className="@max-2xs:sr-only">{count === 1 ? ' result' : ' results'}</span>
          </span>
        </InputGroupAddon>
        <Select items={scopes} onValueChange={(next) => setScope(next ?? scope)} value={scope}>
          <SelectTrigger aria-label="Where to search" className={triggerClassName}>
            <SelectValue />
          </SelectTrigger>
          <SelectPopup align="end" alignItemWithTrigger={false} className="min-w-50">
            {scopes.map(({ label, value }) => (
              <SelectItem key={value} value={value}>
                <span className="flex justify-between gap-4">
                  {label}
                  <span className="text-muted-foreground tabular-nums">
                    {countIn(value, query)}
                  </span>
                </span>
              </SelectItem>
            ))}
          </SelectPopup>
        </Select>
      </InputGroup>
    </div>
  );
}
