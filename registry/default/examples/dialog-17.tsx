'use client';

import { SearchIcon } from 'lucide-react';
import { useState } from 'react';
import { Badge } from '@/registry/default/ui/badge';
import { Button } from '@/registry/default/ui/button';
import { Checkbox } from '@/registry/default/ui/checkbox';
import { CheckboxGroup } from '@/registry/default/ui/checkbox-group';
import {
  Dialog,
  DialogClose,
  DialogFooter,
  DialogHeader,
  DialogPanel,
  DialogPopup,
  DialogTitle,
  DialogTrigger,
} from '@/registry/default/ui/dialog';
import { Field, FieldLabel } from '@/registry/default/ui/field';
import { InputGroup, InputGroupAddon, InputGroupInput } from '@/registry/default/ui/input-group';
import { Label } from '@/registry/default/ui/label';

const parts = [
  { id: 'PC-204', name: 'Patch cable, 3 m', site: 'Leeds', stock: 340 },
  { id: 'FC-210', name: 'Fiber cable, 3 m', site: 'Leeds', stock: 96 },
  { id: 'RK-220', name: 'Rail kit, 2U', site: 'Bristol', stock: 12 },
  { id: 'RK-300', name: 'Rail kit, 1U', site: 'Leeds', stock: 0 },
  { id: 'CN-018', name: 'Cage nuts, 100', site: 'Leeds', stock: 2400 },
  { id: 'PC-201', name: 'Patch cable, 1 m', site: 'Bristol', stock: 610 },
  { id: 'FC-205', name: 'Fiber cable, 1 m', site: 'Bristol', stock: 85 },
  { id: 'PW-112', name: 'Power cable set', site: 'Leeds', stock: 54 },
  { id: 'SD-018', name: 'SSD, 960 GB', site: 'Leeds', stock: 18 },
];

type Part = (typeof parts)[number];

const matches = (search: string) => (part: Part) =>
  `${part.name} ${part.id}`.toLowerCase().includes(search.trim().toLowerCase());

const Stock = ({ count }: { count: number }) =>
  count > 0 ? (
    <span className="font-normal text-muted-foreground tabular-nums">
      {count.toLocaleString('en-US')} in stock
    </span>
  ) : (
    <Badge variant="error">None left</Badge>
  );

const PartRow = ({ part: { id, name, site, stock } }: { part: Part }) => (
  <Label className="min-h-12 w-full cursor-pointer gap-3 rounded-lg px-3 hover:bg-accent has-data-checked:bg-primary/6">
    <Checkbox value={id} />
    <span className="flex flex-1 flex-col gap-0.5">
      {name}
      <span className="font-normal text-muted-foreground text-xs">
        {id} · {site}
      </span>
    </span>
    <Stock count={stock} />
  </Label>
);

const partsText = (count: number) => (count === 1 ? '1 part' : `${count} parts`);

export const Dialog17 = () => {
  const [search, setSearch] = useState('');
  const [chosen, setChosen] = useState(['PC-204', 'FC-210']);
  const found = parts.filter(matches(search));

  return (
    <Dialog>
      <DialogTrigger render={<Button variant="outline" />}>Add parts…</DialogTrigger>
      <DialogPopup className="h-110 sm:max-w-115" showCloseButton={false}>
        <DialogHeader className="gap-4">
          <DialogTitle>Add parts to the order</DialogTitle>
          <Field>
            <FieldLabel>Name or number</FieldLabel>
            <InputGroup>
              <InputGroupAddon>
                <SearchIcon aria-hidden="true" />
              </InputGroupAddon>
              <InputGroupInput
                onChange={(event) => setSearch(event.target.value)}
                placeholder="e.g. PC-204"
                type="search"
                value={search}
              />
            </InputGroup>
          </Field>
        </DialogHeader>
        {/* The rows reach almost to the edge, so their boxes line up with the title. */}
        <DialogPanel className="px-3 pb-3">
          <CheckboxGroup
            aria-label="Parts"
            className="w-full gap-0.5"
            onValueChange={setChosen}
            value={chosen}
          >
            {found.map((part) => (
              <PartRow key={part.id} part={part} />
            ))}
          </CheckboxGroup>
          {found.length === 0 ? (
            <p className="px-3 py-6 text-center text-muted-foreground text-sm">
              No part matches “{search}”. Check the number on the box.
            </p>
          ) : null}
        </DialogPanel>
        <DialogFooter>
          <p className="me-auto self-center ps-2 text-muted-foreground text-sm max-sm:hidden">
            {chosen.length} chosen
          </p>
          <DialogClose render={<Button variant="ghost" />}>Cancel</DialogClose>
          <DialogClose disabled={chosen.length === 0} render={<Button />}>
            Add {partsText(chosen.length)}
          </DialogClose>
        </DialogFooter>
      </DialogPopup>
    </Dialog>
  );
};
