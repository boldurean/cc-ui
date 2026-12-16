'use client';

import { useState } from 'react';
import { Button } from '@/registry/default/ui/button';
import { Checkbox } from '@/registry/default/ui/checkbox';
import { CheckboxGroup } from '@/registry/default/ui/checkbox-group';
import {
  Drawer,
  DrawerDescription,
  DrawerFooter,
  DrawerHeader,
  DrawerPanel,
  DrawerPopup,
  DrawerTitle,
  DrawerTrigger,
} from '@/registry/default/ui/drawer';
import { Label } from '@/registry/default/ui/label';

const parts = [
  { name: 'Rail kit, 2U', shelf: 'B1', count: 2 },
  { name: 'SSD, 960 GB', shelf: 'B2', count: 4 },
  { name: 'Patch cable, 3 m', shelf: 'B4', count: 24 },
  { name: 'Fiber cable, 3 m', shelf: 'B5', count: 8 },
  { name: 'Power cable set', shelf: 'B7', count: 2 },
];

type PickListProps = { picked: string[]; onChange: (picked: string[]) => void };

const PickList = ({ picked, onChange }: PickListProps) => (
  <CheckboxGroup
    aria-label="Parts"
    className="items-stretch gap-0 divide-y"
    onValueChange={onChange}
    value={picked}
  >
    {parts.map(({ name, shelf, count }) => (
      <Label
        className="group h-12 gap-3 font-normal text-sm has-data-checked:text-muted-foreground sm:h-11"
        key={name}
      >
        <Checkbox value={name} />
        <span className="flex-1 font-medium group-has-data-checked:font-normal group-has-data-checked:line-through">
          {name}
        </span>
        <span className="text-muted-foreground">Shelf {shelf}</span>
        <span className="w-6 text-end tabular-nums">{count}</span>
      </Label>
    ))}
  </CheckboxGroup>
);

export function Drawer22() {
  const [open, setOpen] = useState(false);
  const [picked, setPicked] = useState(['Rail kit, 2U', 'SSD, 960 GB']);
  const next = parts.find(({ name }) => !picked.includes(name));

  return (
    <Drawer onOpenChange={setOpen} open={open}>
      <DrawerTrigger render={<Button variant="outline" />}>Open pick list</DrawerTrigger>
      <DrawerPopup className="sm:mx-auto sm:max-w-90" showBar showCloseButton variant="inset">
        <DrawerHeader>
          <DrawerTitle>{next ? 'What is left to pick?' : 'Everything is picked'}</DrawerTitle>
          <DrawerDescription aria-live="polite">
            {picked.length} of {parts.length} done, for rack A4 in Dublin
          </DrawerDescription>
        </DrawerHeader>
        <DrawerPanel>
          <PickList onChange={setPicked} picked={picked} />
        </DrawerPanel>
        <DrawerFooter className="flex-row *:flex-1" variant="bare">
          {/* One button for both, so it keeps the focus after the last part. */}
          <Button
            onClick={() => (next ? setPicked([...picked, next.name]) : setOpen(false))}
            size="lg"
          >
            {next ? 'Scan the next part' : 'Close the list'}
          </Button>
        </DrawerFooter>
      </DrawerPopup>
    </Drawer>
  );
}
