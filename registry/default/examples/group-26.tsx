'use client';

import { ArrowDownIcon, ArrowUpIcon } from 'lucide-react';
import { useState } from 'react';
import { Button } from '@/registry/default/ui/button';
import { Frame, FrameHeader, FramePanel, FrameTitle } from '@/registry/default/ui/frame';
import { Group, GroupSeparator } from '@/registry/default/ui/group';
import {
  Select,
  SelectItem,
  SelectPopup,
  SelectTrigger,
  SelectValue,
} from '@/registry/default/ui/select';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/registry/default/ui/table';
import { Tooltip, TooltipPopup, TooltipTrigger } from '@/registry/default/ui/tooltip';

const orders = [
  { id: 'PO-48213', pieces: 12, what: 'docks', total: 1140, day: 17, date: 'Thu, 17 Dec' },
  { id: 'PO-48218', pieces: 2, what: 'racks', total: 2500, day: 18, date: 'Fri, 18 Dec' },
  { id: 'PO-48219', pieces: 48, what: 'rail kits, 2U', total: 240, day: 21, date: 'Mon, 21 Dec' },
  { id: 'PO-48220', pieces: 18, what: 'SSDs', total: 900, day: 22, date: 'Tue, 22 Dec' },
  {
    id: 'PO-48221',
    pieces: 3,
    what: 'rack servers, 1U',
    total: 10260,
    day: 23,
    date: 'Wed, 23 Dec',
  },
];

type Order = (typeof orders)[number];

const sortings = {
  day: { label: 'Delivery date', up: 'earliest first', down: 'latest first' },
  total: { label: 'Total', up: 'lowest first', down: 'highest first' },
  pieces: { label: 'Quantity', up: 'fewest first', down: 'most first' },
};

type Sorting = keyof typeof sortings;
type Direction = 'up' | 'down';

const sortItems = (['day', 'total', 'pieces'] as const).map((value) => ({
  value,
  label: sortings[value].label,
}));

const turned = { up: 'down', down: 'up' } as const;
const arrows = { up: ArrowUpIcon, down: ArrowDownIcon };
const signs = { up: 1, down: -1 };
const ariaSorts = { up: 'ascending', down: 'descending' } as const;

type SortProps = { by: Sorting; direction: Direction };
type ControlsProps = SortProps & { onSort: (by: Sorting) => void; onTurn: () => void };

const SortControls = ({ by, direction, onSort, onTurn }: ControlsProps) => {
  const Arrow = arrows[direction];

  return (
    <Group aria-label="Sort the orders" className="@max-lg:w-full">
      <Select items={sortItems} onValueChange={(next) => onSort(next ?? by)} value={by}>
        <SelectTrigger
          aria-label="Sort by"
          className="w-50 min-w-0 @max-2xs:text-sm @max-lg:flex-1"
          size="sm"
        >
          <span className="text-muted-foreground">Sort by</span>
          <SelectValue />
        </SelectTrigger>
        <SelectPopup alignItemWithTrigger={false}>
          {sortItems.map(({ value, label }) => (
            <SelectItem key={value} value={value}>
              {label}
            </SelectItem>
          ))}
        </SelectPopup>
      </Select>
      <GroupSeparator />
      <Tooltip>
        <TooltipTrigger
          render={
            <Button
              aria-label="Turn the list around"
              onClick={onTurn}
              size="icon-sm"
              variant="outline"
            >
              <Arrow aria-hidden="true" />
            </Button>
          }
        />
        <TooltipPopup>Turn the list around</TooltipPopup>
      </Tooltip>
    </Group>
  );
};

const OrdersHead = ({ by, direction }: SortProps) => {
  const sortOf = (column: Sorting) => (column === by ? ariaSorts[direction] : undefined);

  return (
    <TableHeader className="sr-only">
      <TableRow>
        <TableHead aria-sort={sortOf('pieces')}>Order</TableHead>
        <TableHead className="@max-md:hidden">Number</TableHead>
        <TableHead aria-sort={sortOf('total')}>Total</TableHead>
        <TableHead aria-sort={sortOf('day')} className="@max-md:hidden">
          Delivery
        </TableHead>
      </TableRow>
    </TableHeader>
  );
};

const OrderRow = ({ order: { id, pieces, what, total, date } }: { order: Order }) => (
  <TableRow className="h-11 @max-md:h-14">
    <TableCell className="whitespace-normal @max-2xs:pe-0">
      <p className="font-medium leading-5">
        {pieces} {what}
      </p>
      <p className="text-muted-foreground text-xs leading-4 @md:hidden">{id}</p>
    </TableCell>
    <TableCell className="text-muted-foreground @max-md:hidden">{id}</TableCell>
    <TableCell className="text-right @md:text-muted-foreground">
      <p className="leading-5">€{total.toLocaleString('en')}</p>
      <p className="text-muted-foreground text-xs leading-4 @md:hidden">{date}</p>
    </TableCell>
    <TableCell className="text-right @max-md:hidden">{date}</TableCell>
  </TableRow>
);

export function Group26() {
  const [by, setBy] = useState<Sorting>('day');
  const [direction, setDirection] = useState<Direction>('down');
  const sorted = orders.toSorted((a, b) => signs[direction] * (a[by] - b[by]));

  return (
    <Frame className="@container w-full max-w-2xl">
      <FrameHeader className="flex-row items-center justify-between gap-2 py-2.5 ps-4 pe-2 @max-lg:flex-col @max-lg:items-stretch @max-lg:px-1 @max-lg:pt-3 @max-lg:pb-2">
        <div className="flex flex-wrap gap-x-2 @max-lg:px-3">
          <FrameTitle>Orders</FrameTitle>
          <p aria-live="polite" className="text-muted-foreground text-sm">
            {orders.length} on their way, {sortings[by][direction]}
          </p>
        </div>
        <SortControls
          by={by}
          direction={direction}
          onSort={setBy}
          onTurn={() => setDirection(turned[direction])}
        />
      </FrameHeader>
      <FramePanel className="overflow-hidden p-0">
        <Table aria-label="Orders on their way">
          <OrdersHead by={by} direction={direction} />
          <TableBody>
            {sorted.map((order) => (
              <OrderRow key={order.id} order={order} />
            ))}
          </TableBody>
        </Table>
      </FramePanel>
    </Frame>
  );
}
