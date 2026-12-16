'use client';

import { CableIcon, ChevronRightIcon, ScanBarcodeIcon } from 'lucide-react';
import { useState } from 'react';
import { Button } from '@/registry/default/ui/button';
import {
  Drawer,
  DrawerClose,
  DrawerFooter,
  DrawerHeader,
  DrawerPanel,
  DrawerPopup,
  DrawerTitle,
  DrawerTrigger,
} from '@/registry/default/ui/drawer';

const part = { name: 'Patch cable, 3 m', code: 'PC-204', shelf: 'Shelf B4', stock: 160 };

const actions = [
  { name: 'Move to another site', next: `Next, pick a site for ${part.code}` },
  { name: 'Print a shelf label', next: `The label for ${part.shelf} is on its way to the printer` },
  { name: 'Order more', next: 'Next, say how many you need' },
];

const ScannedPart = () => (
  <div className="flex items-center gap-3 rounded-xl bg-muted p-3">
    <span className="flex size-10 shrink-0 items-center justify-center rounded-lg border bg-background">
      <CableIcon aria-hidden="true" className="size-5 text-muted-foreground" />
    </span>
    <div className="min-w-0 flex-1">
      <p className="truncate font-medium text-sm leading-5">{part.name}</p>
      <p className="text-muted-foreground text-xs leading-4">
        {part.code} · {part.shelf}
      </p>
    </div>
    <div className="text-end">
      <p className="font-medium text-sm tabular-nums leading-5">{part.stock}</p>
      <p className="text-muted-foreground text-xs leading-4">in Dublin</p>
    </div>
  </div>
);

const Actions = ({ onPick }: { onPick: (next: string) => void }) => (
  <ul className="divide-y">
    {actions.map(({ name, next }) => (
      <li key={name}>
        <DrawerClose
          className="flex h-11 w-full cursor-pointer items-center justify-between rounded-sm text-start font-medium text-sm outline-none focus-visible:ring-2 focus-visible:ring-ring"
          onClick={() => onPick(next)}
        >
          {name}
          <ChevronRightIcon aria-hidden="true" className="size-4 text-muted-foreground" />
        </DrawerClose>
      </li>
    ))}
  </ul>
);

export function Drawer21() {
  const [next, setNext] = useState('');

  return (
    <div className="flex flex-col items-center gap-3">
      <Drawer>
        <DrawerTrigger render={<Button variant="outline" />}>
          <ScanBarcodeIcon aria-hidden="true" />
          Scan a part…
        </DrawerTrigger>
        <DrawerPopup className="sm:mx-auto sm:max-w-90" showBar variant="inset">
          <DrawerHeader>
            <DrawerTitle>What next for this part?</DrawerTitle>
          </DrawerHeader>
          <DrawerPanel className="flex flex-col gap-3">
            <ScannedPart />
            <Actions onPick={setNext} />
          </DrawerPanel>
          <DrawerFooter className="flex-row *:flex-1" variant="bare">
            <DrawerClose render={<Button size="lg" variant="outline" />}>Close</DrawerClose>
            <DrawerClose
              onClick={() => setNext(`Next, count ${part.shelf}`)}
              render={<Button size="lg" />}
            >
              Count this shelf
            </DrawerClose>
          </DrawerFooter>
        </DrawerPopup>
      </Drawer>
      <p aria-live="polite" className="min-h-5 text-center text-muted-foreground text-sm">
        {next}
      </p>
    </div>
  );
}
