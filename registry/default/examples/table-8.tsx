'use client';

import { type SelectionCheckbox, useSelection } from '@/registry/default/hooks/use-selection';
import { Button } from '@/registry/default/ui/button';
import { Checkbox } from '@/registry/default/ui/checkbox';
import {
  Frame,
  FrameFooter,
  FrameHeader,
  FramePanel,
  FrameTitle,
} from '@/registry/default/ui/frame';
import { Meter, MeterIndicator, MeterTrack } from '@/registry/default/ui/meter';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/registry/default/ui/table';

const low = { ink: 'text-destructive-foreground', bar: 'bg-destructive' };
const soon = { ink: 'text-warning-foreground', bar: 'bg-warning' };
const fine = { ink: 'text-muted-foreground', bar: 'bg-success' };

const parts = [
  {
    id: 'RK-300',
    name: 'Rail kit, 1U',
    supplier: 'Hartmann',
    stock: 0,
    missing: 80,
    price: 12.5,
    days: 0,
    tone: low,
  },
  {
    id: 'RK-220',
    name: 'Rail kit, 2U',
    supplier: 'Hartmann',
    stock: 12,
    missing: 48,
    price: 5,
    days: 3,
    tone: soon,
  },
  {
    id: 'SD-018',
    name: 'SSD, 960 GB',
    supplier: 'Northlink',
    stock: 18,
    missing: 6,
    price: 50,
    days: 9,
    tone: fine,
  },
];

type Part = (typeof parts)[number];
type RowProps = { part: Part; checkbox: SelectionCheckbox };

const ids = parts.map(({ id }) => id);

const PartRow = ({ part, checkbox }: RowProps) => (
  <TableRow data-state={checkbox.checked ? 'selected' : undefined}>
    <TableCell>
      <Checkbox aria-label={`Order ${part.name}`} {...checkbox} />
    </TableCell>
    <TableCell>
      <p className="font-medium leading-5">{part.name}</p>
      <p className="text-muted-foreground text-xs leading-4">{part.supplier}</p>
    </TableCell>
    <TableCell className="text-right">{part.stock}</TableCell>
    <TableCell className={`text-right font-semibold ${part.tone.ink}`}>−{part.missing}</TableCell>
    <TableCell>
      <div className="flex items-center justify-end gap-2">
        <Meter
          aria-label={`Days of ${part.name} left`}
          className="w-10"
          getAriaValueText={() => `${part.days} days`}
          max={18}
          value={part.days}
        >
          <MeterTrack className="h-1 rounded-full">
            <MeterIndicator className={`min-w-0.5 ${part.tone.bar}`} />
          </MeterTrack>
        </Meter>
        <span className="w-4 text-right">{part.days}</span>
      </div>
    </TableCell>
  </TableRow>
);

export function Table8() {
  const { allCheckbox, checkbox, isPicked } = useSelection(ids, {
    defaultValue: ['RK-300', 'RK-220'],
  });
  const order = parts.filter(({ id }) => isPicked(id));
  const pieces = order.reduce((sum, { missing }) => sum + missing, 0);
  const cost = order.reduce((sum, { missing, price }) => sum + missing * price, 0);

  return (
    <Frame className="w-full max-w-2xl">
      <FrameHeader className="h-12 flex-row items-center justify-between px-4 py-0">
        <FrameTitle>Order soon</FrameTitle>
        <p className="text-muted-foreground text-sm">Worst first</p>
      </FrameHeader>
      <FramePanel className="overflow-hidden p-0">
        <Table aria-label="Parts to order soon">
          <TableHeader>
            <TableRow>
              <TableHead>
                <Checkbox aria-label="Order all parts" {...allCheckbox} />
              </TableHead>
              <TableHead>Part</TableHead>
              <TableHead className="text-right">In stock</TableHead>
              <TableHead className="text-right">Missing</TableHead>
              <TableHead className="w-32 text-right">Days left</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {parts.map((part) => (
              <PartRow checkbox={checkbox(part.id)} key={part.id} part={part} />
            ))}
          </TableBody>
        </Table>
      </FramePanel>
      <FrameFooter className="flex items-center justify-between gap-4 ps-4 pe-1 pt-2 pb-1">
        <p aria-live="polite" className="text-muted-foreground text-sm tabular-nums">
          {order.length === 0
            ? 'Pick what to order'
            : `${pieces} pieces, about €${cost.toLocaleString('en')}`}
        </p>
        <Button disabled={order.length === 0}>
          {order.length === 0
            ? 'Order'
            : `Order ${order.length} ${order.length === 1 ? 'part' : 'parts'}`}
        </Button>
      </FrameFooter>
    </Frame>
  );
}
