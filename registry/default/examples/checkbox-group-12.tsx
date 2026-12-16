'use client';

import { Columns3Icon, LockIcon } from 'lucide-react';
import { useState } from 'react';
import { Button } from '@/registry/default/ui/button';
import { Checkbox } from '@/registry/default/ui/checkbox';
import { CheckboxGroup } from '@/registry/default/ui/checkbox-group';
import { Frame, FrameHeader, FramePanel, FrameTitle } from '@/registry/default/ui/frame';
import { Label } from '@/registry/default/ui/label';
import { Popover, PopoverPopup, PopoverTitle, PopoverTrigger } from '@/registry/default/ui/popover';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/registry/default/ui/table';

const columns = [
  { id: 'owner', name: 'Owner', look: 'text-muted-foreground' },
  { id: 'site', name: 'Site', look: 'text-muted-foreground' },
  { id: 'until', name: 'Support until', look: 'text-right text-muted-foreground' },
  { id: 'serial', name: 'Serial', look: 'text-right text-muted-foreground' },
  { id: 'price', name: 'Price', look: 'text-right' },
] as const;

const laptops = [
  {
    id: 'LT-1903',
    owner: 'Anton Klymko',
    site: 'Cork',
    until: 'March 2028',
    serial: 'SN-4417',
    price: '€1,140',
  },
  {
    id: 'LT-1907',
    owner: 'Tim Collins',
    site: 'Dublin',
    until: 'March 2028',
    serial: 'SN-4421',
    price: '€1,140',
  },
  {
    id: 'LT-1911',
    owner: 'Fergal Coffey',
    site: 'Dublin',
    until: 'June 2028',
    serial: 'SN-4502',
    price: '€980',
  },
  {
    id: 'LT-1915',
    owner: 'Michael Lever',
    site: 'Leeds',
    until: 'June 2028',
    serial: 'SN-4508',
    price: '€980',
  },
  {
    id: 'LT-1918',
    owner: 'Anthony Quane',
    site: 'Bristol',
    until: 'May 2029',
    serial: 'SN-4633',
    price: '€1,290',
  },
  {
    id: 'LT-1922',
    owner: 'Vasilii Boldurean',
    site: 'Dublin',
    until: 'May 2029',
    serial: 'SN-4640',
    price: '€1,290',
  },
];

const always = 'device';
const usual = [always, 'owner', 'site', 'until'];
const isUsual = (shown: string[]) =>
  shown.length === usual.length && usual.every((id) => shown.includes(id));

const rowLook = 'h-8.5 w-full gap-2.5 rounded-md px-2 font-normal hover:bg-accent';
// The name of the device stays in view while the other columns scroll on a phone.
const pinned = 'sticky start-0 z-1 bg-background';

type ColumnsProps = { shown: string[]; onChange: (shown: string[]) => void };

const ColumnList = ({ shown, onChange }: ColumnsProps) => (
  <>
    <CheckboxGroup
      aria-label="Columns to show"
      className="items-stretch gap-0"
      onValueChange={onChange}
      value={shown}
    >
      <Label className="h-8.5 w-full gap-2.5 px-2 font-normal text-muted-foreground">
        <Checkbox disabled value={always} />
        Device
        <span className="sr-only">, always shown</span>
        <LockIcon aria-hidden="true" className="ms-auto size-3.5" />
      </Label>
      {columns.map(({ id, name }) => (
        <Label className={rowLook} key={id}>
          <Checkbox value={id} />
          {name}
        </Label>
      ))}
    </CheckboxGroup>
    <div className="mt-1 border-t pt-1">
      <Button
        className="w-full justify-start px-2 font-normal"
        disabled={isUsual(shown)}
        focusableWhenDisabled
        onClick={() => onChange(usual)}
        variant="ghost"
      >
        Back to default
      </Button>
    </div>
  </>
);

const LaptopTable = ({ shown }: { shown: string[] }) => {
  const visible = columns.filter(({ id }) => shown.includes(id));

  return (
    <Table aria-label="Laptops">
      <TableHeader>
        <TableRow>
          <TableHead className={pinned}>Device</TableHead>
          {visible.map(({ id, name, look }) => (
            <TableHead className={look} key={id}>
              {name}
            </TableHead>
          ))}
        </TableRow>
      </TableHeader>
      <TableBody>
        {laptops.map((laptop) => (
          <TableRow className="not-in-data-[variant=card]:hover:bg-transparent" key={laptop.id}>
            <TableCell className={`h-11 py-0 font-medium ${pinned}`}>{laptop.id}</TableCell>
            {visible.map(({ id, look }) => (
              <TableCell className={`h-11 py-0 ${look}`} key={id}>
                {laptop[id]}
              </TableCell>
            ))}
          </TableRow>
        ))}
      </TableBody>
    </Table>
  );
};

export function CheckboxGroup12() {
  const [shown, setShown] = useState(usual);

  return (
    <Frame className="w-full max-w-2xl">
      <FrameHeader className="h-12 flex-row items-center justify-between py-0 ps-4 pe-2">
        <FrameTitle>Laptops</FrameTitle>
        <Popover>
          <PopoverTrigger render={<Button size="sm" variant="outline" />}>
            <Columns3Icon aria-hidden="true" />
            Columns
          </PopoverTrigger>
          <PopoverPopup
            align="end"
            className="w-48 *:data-[slot=popover-viewport]:py-1 *:data-[slot=popover-viewport]:[--viewport-inline-padding:--spacing(1)]"
          >
            <PopoverTitle className="sr-only">Columns to show</PopoverTitle>
            <ColumnList onChange={setShown} shown={shown} />
          </PopoverPopup>
        </Popover>
      </FrameHeader>
      <FramePanel className="overflow-hidden p-0">
        <LaptopTable shown={shown} />
      </FramePanel>
    </Frame>
  );
}
