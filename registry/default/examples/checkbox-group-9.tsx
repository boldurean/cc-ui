'use client';

import {
  FileTextIcon,
  MessageSquareIcon,
  PackageIcon,
  PrinterIcon,
  ScanBarcodeIcon,
  TruckIcon,
} from 'lucide-react';
import { useState } from 'react';
import { Button } from '@/registry/default/ui/button';
import {
  Card,
  CardDescription,
  CardFooter,
  CardHeader,
  CardPanel,
  CardTitle,
} from '@/registry/default/ui/card';
import { Checkbox } from '@/registry/default/ui/checkbox';
import { CheckboxGroup } from '@/registry/default/ui/checkbox-group';
import { Label } from '@/registry/default/ui/label';

const parts = [
  { id: 'stock', name: 'Stock', note: 'Count and move', icon: PackageIcon },
  { id: 'orders', name: 'Orders', note: 'Buy and approve', icon: FileTextIcon },
  { id: 'deliveries', name: 'Deliveries', note: 'Trucks and stops', icon: TruckIcon },
  { id: 'scanning', name: 'Scanning', note: 'With any phone', icon: ScanBarcodeIcon },
  { id: 'labels', name: 'Labels', note: 'Print for devices', icon: PrinterIcon },
  { id: 'tickets', name: 'Tickets', note: 'Ask for help', icon: MessageSquareIcon },
];

const PartTile = ({ id, name, note, icon: Icon }: (typeof parts)[number]) => (
  <Label className="group relative min-h-28 flex-col items-start justify-between gap-6 rounded-xl border border-input p-3 transition-colors has-data-checked:border-primary has-data-checked:ring-1 has-data-checked:ring-primary">
    <Icon
      aria-hidden="true"
      className="size-5 text-muted-foreground group-has-data-checked:text-foreground"
      strokeWidth={1.75}
    />
    <span className="flex flex-col">
      <span className="text-sm leading-5">{name}</span>
      <span className="font-normal text-muted-foreground text-xs leading-4">{note}</span>
    </span>
    <Checkbox className="absolute end-3 top-3" value={id} />
  </Label>
);

export function CheckboxGroup9() {
  const [on, setOn] = useState(['stock', 'orders', 'scanning']);
  const [saved, setSaved] = useState(false);

  return (
    <Card className="@container w-full max-w-md">
      <CardHeader>
        <CardTitle id="site-parts">What Dublin can use</CardTitle>
        <CardDescription>You can turn parts on and off later</CardDescription>
      </CardHeader>
      <CardPanel>
        <CheckboxGroup
          aria-labelledby="site-parts"
          className="grid grid-cols-3 items-stretch gap-2 @max-sm:grid-cols-2"
          onValueChange={(next) => {
            setOn(next);
            setSaved(false);
          }}
          value={on}
        >
          {parts.map((part) => (
            <PartTile key={part.id} {...part} />
          ))}
        </CheckboxGroup>
      </CardPanel>
      <CardFooter>
        <CardDescription aria-live="polite" className="tabular-nums">
          {on.length} of {parts.length} parts on{saved && ', saved'}
        </CardDescription>
        <Button onClick={() => setSaved(true)}>Save</Button>
      </CardFooter>
    </Card>
  );
}
