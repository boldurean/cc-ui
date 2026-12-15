'use client';

import { ChevronRightIcon } from 'lucide-react';
import { useState } from 'react';
import { Badge } from '@/registry/default/ui/badge';
import { Button } from '@/registry/default/ui/button';
import {
  Collapsible,
  CollapsiblePanel,
  CollapsibleTrigger,
} from '@/registry/default/ui/collapsible';
import { Label } from '@/registry/default/ui/label';
import {
  NumberField,
  NumberFieldGroup,
  NumberFieldInput,
} from '@/registry/default/ui/number-field';
import {
  Select,
  SelectItem,
  SelectLabel,
  SelectPopup,
  SelectTrigger,
  SelectValue,
} from '@/registry/default/ui/select';
import { Switch } from '@/registry/default/ui/switch';

const kinds: Record<string, string> = { server: 'Servers', switch: 'Switches', laptop: 'Laptops' };
const sites = { all: 'All sites', dublin: 'Dublin', cork: 'Cork' };
const suppliers = { all: 'All suppliers', hartmann: 'Hartmann', northlink: 'Northlink' };

const devices = [
  { kind: 'server', site: 'dublin', supplier: 'hartmann', price: 5800, support: true, soon: true },
  { kind: 'server', site: 'cork', supplier: 'hartmann', price: 3400, support: true, soon: false },
  {
    kind: 'server',
    site: 'dublin',
    supplier: 'northlink',
    price: 2100,
    support: false,
    soon: true,
  },
  { kind: 'switch', site: 'dublin', supplier: 'hartmann', price: 2900, support: true, soon: true },
  { kind: 'switch', site: 'cork', supplier: 'northlink', price: 3200, support: true, soon: false },
  { kind: 'laptop', site: 'dublin', supplier: 'northlink', price: 1150, support: true, soon: true },
  { kind: 'laptop', site: 'cork', supplier: 'northlink', price: 1150, support: false, soon: true },
];

type Device = (typeof devices)[number];
type More = {
  supplier: string;
  from: number | null;
  to: number | null;
  support: boolean;
  soon: boolean;
};

const noFilters: More = { supplier: 'all', from: null, to: null, support: false, soon: false };
const firstFilters: More = {
  supplier: 'hartmann',
  from: 3000,
  to: 10000,
  support: true,
  soon: false,
};

const fits = (device: Device, { supplier, from, to, support, soon }: More) =>
  (supplier === 'all' || device.supplier === supplier) &&
  device.price >= (from ?? 0) &&
  device.price <= (to ?? Number.POSITIVE_INFINITY) &&
  (!support || device.support) &&
  (!soon || device.soon);

// Both ends of the price are one filter.
const countFilters = ({ supplier, from, to, support, soon }: More) =>
  [supplier !== 'all', from !== null || to !== null, support, soon].filter(Boolean).length;

const countWords = (count: number, kind: string) => {
  const many = (kinds[kind] ?? '').toLowerCase();

  return count === 1 ? `1 ${kind}` : `${count} ${many}`;
};

type PickProps = {
  label: string;
  options: Record<string, string>;
  value: string;
  onPick: (value: string) => void;
};

const Pick = ({ label, options, value, onPick }: PickProps) => (
  <div className="min-w-0 flex-1">
    <Select items={options} onValueChange={(next) => onPick(next ?? value)} value={value}>
      <SelectLabel>{label}</SelectLabel>
      <SelectTrigger className="min-w-0">
        <SelectValue />
      </SelectTrigger>
      <SelectPopup>
        {Object.entries(options).map(([id, name]) => (
          <SelectItem key={id} value={id}>
            {name}
          </SelectItem>
        ))}
      </SelectPopup>
    </Select>
  </div>
);

type PriceProps = { label: string; value: number | null; onChange: (value: number | null) => void };

const Price = ({ label, value, onChange }: PriceProps) => (
  <NumberField
    className="min-w-0 flex-1"
    format={{ style: 'currency', currency: 'EUR', maximumFractionDigits: 0 }}
    locale="en"
    min={0}
    onValueChange={onChange}
    value={value}
  >
    <NumberFieldGroup>
      <NumberFieldInput aria-label={label} className="text-start" placeholder="Any" />
    </NumberFieldGroup>
  </NumberField>
);

type MoreProps = { more: More; onChange: (more: More) => void };

const MoreFields = ({ more, onChange }: MoreProps) => (
  <div className="flex flex-col gap-4 px-3.5 pt-1 pb-4">
    <Pick
      label="Supplier"
      onPick={(supplier) => onChange({ ...more, supplier })}
      options={suppliers}
      value={more.supplier}
    />
    <div className="flex flex-col gap-2">
      <p className="font-medium text-sm leading-4">Price</p>
      <div className="flex items-center gap-2.5 text-muted-foreground text-sm">
        <Price
          label="Lowest price"
          onChange={(from) => onChange({ ...more, from })}
          value={more.from}
        />
        to
        <Price label="Highest price" onChange={(to) => onChange({ ...more, to })} value={more.to} />
      </div>
    </div>
    <Label className="justify-between gap-4 font-normal">
      Only with a support contract
      <Switch
        checked={more.support}
        onCheckedChange={(support) => onChange({ ...more, support })}
      />
    </Label>
    <Label className="justify-between gap-4 font-normal">
      Only what can ship this week
      <Switch checked={more.soon} onCheckedChange={(soon) => onChange({ ...more, soon })} />
    </Label>
  </div>
);

const MoreFilters = ({ more, onChange }: MoreProps) => {
  const count = countFilters(more);

  return (
    <Collapsible className="rounded-xl bg-muted/72" defaultOpen>
      <div className="flex items-center pe-1.5">
        <CollapsibleTrigger className="group flex h-11 flex-1 cursor-pointer items-center gap-2 rounded-xl ps-2.5 font-medium text-sm outline-none focus-visible:ring-2 focus-visible:ring-ring">
          <ChevronRightIcon
            aria-hidden="true"
            className="size-4 text-muted-foreground transition-transform duration-200 group-data-panel-open:rotate-90 motion-reduce:transition-none"
          />
          More filters
          {count > 0 ? (
            <Badge className="bg-foreground/8 text-muted-foreground" variant="secondary">
              {count}
              <span className="sr-only"> in use</span>
            </Badge>
          ) : null}
        </CollapsibleTrigger>
        {count > 0 ? (
          <Button onClick={() => onChange(noFilters)} size="sm" variant="ghost">
            Clear
          </Button>
        ) : null}
      </div>
      <CollapsiblePanel>
        <MoreFields more={more} onChange={onChange} />
      </CollapsiblePanel>
    </Collapsible>
  );
};

export function Collapsible3() {
  const [kind, setKind] = useState('server');
  const [site, setSite] = useState('all');
  const [more, setMore] = useState(firstFilters);
  const all = devices.filter((device) => device.kind === kind);
  const found = all.filter(
    (device) => (site === 'all' || device.site === site) && fits(device, more)
  );

  return (
    <div className="w-full max-w-md rounded-2xl border bg-background shadow-xs/5">
      <div className="flex flex-col gap-3.5 p-4">
        <div className="flex gap-3">
          <Pick label="Kind" onPick={setKind} options={kinds} value={kind} />
          <Pick label="Site" onPick={setSite} options={sites} value={site} />
        </div>
        <MoreFilters more={more} onChange={setMore} />
      </div>
      <div className="flex items-center justify-between gap-4 border-t py-2.5 ps-4 pe-3">
        <p aria-live="polite" className="text-muted-foreground text-sm tabular-nums">
          {found.length} of {countWords(all.length, kind)}
        </p>
        <Button disabled={found.length === 0}>Show {countWords(found.length, kind)}</Button>
      </div>
    </div>
  );
}
