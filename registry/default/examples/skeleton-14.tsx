'use client';

import { RefreshCwIcon } from 'lucide-react';
import { useEffect, useState } from 'react';
import { Badge } from '@/registry/default/ui/badge';
import { Button } from '@/registry/default/ui/button';
import { Frame, FrameHeader, FramePanel, FrameTitle } from '@/registry/default/ui/frame';
import { Skeleton } from '@/registry/default/ui/skeleton';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/registry/default/ui/table';

const states = {
  moving: { name: 'On its way', tone: 'info' },
  received: { name: 'Received', tone: 'success' },
  late: { name: 'Late', tone: 'error' },
  waiting: { name: 'Waits for you', tone: 'warning' },
} as const;

type Delivery = {
  id: string;
  part: string;
  supplier: string;
  state: keyof typeof states;
  bar: string;
};

const deliveries: Delivery[] = [
  {
    id: 'PO-48213',
    part: 'Rack server, 2U',
    supplier: 'Hartmann',
    state: 'moving',
    bar: 'w-15',
  },
  { id: 'PO-48209', part: 'SSD, 960 GB', supplier: 'Northlink', state: 'received', bar: 'w-14' },
  { id: 'PO-48204', part: 'Patch cable, 3 m', supplier: 'Hartmann', state: 'late', bar: 'w-8' },
  {
    id: 'PO-48196',
    part: 'Core switch, 48 ports',
    supplier: 'Northlink',
    state: 'waiting',
    bar: 'w-19',
  },
];

const answerTime = 700;

const StateBadge = ({ state }: Pick<Delivery, 'state'>) => (
  <Badge variant={states[state].tone}>{states[state].name}</Badge>
);

// Only the state is asked again. The widths are fixed, so a badge moves nothing when it comes.
const DeliveryRow = ({ delivery, here }: { delivery: Delivery; here: boolean }) => (
  <TableRow className="h-11">
    <TableCell className="whitespace-normal font-medium leading-4.5">{delivery.part}</TableCell>
    <TableCell className="@max-md:hidden w-32 text-muted-foreground">{delivery.id}</TableCell>
    <TableCell className="@max-lg:hidden w-32 text-muted-foreground">{delivery.supplier}</TableCell>
    <TableCell aria-busy={!here} className="w-30 py-0">
      <div className="flex justify-end">
        {here ? (
          <StateBadge state={delivery.state} />
        ) : (
          <Skeleton className={`h-5.5 sm:h-4.5 ${delivery.bar}`} />
        )}
      </div>
    </TableCell>
  </TableRow>
);

const DeliveryHead = () => (
  <TableHeader className="sr-only">
    <TableRow>
      <TableHead>Part</TableHead>
      <TableHead className="@max-md:hidden">Order</TableHead>
      <TableHead className="@max-lg:hidden">Supplier</TableHead>
      <TableHead>State</TableHead>
    </TableRow>
  </TableHeader>
);

export function Skeleton14() {
  // One state is here already. The others wait for a press, so there is time to look.
  const [arrived, setArrived] = useState(1);
  const [asking, setAsking] = useState(false);
  const total = deliveries.length;

  // The states come one by one, as each supplier answers.
  useEffect(() => {
    if (!asking) return undefined;
    const answer = window.setTimeout(() => {
      setArrived(arrived + 1);
      setAsking(arrived + 1 < total);
    }, answerTime);
    return () => window.clearTimeout(answer);
  }, [asking, arrived, total]);

  const refresh = () => {
    setArrived(0);
    setAsking(true);
  };

  return (
    <Frame className="@container w-full max-w-2xl">
      <FrameHeader className="h-12 flex-row items-center justify-between gap-3 py-0 ps-4 pe-2">
        <FrameTitle>Deliveries this week</FrameTitle>
        <output className="sr-only">
          {arrived === total ? 'All states are here' : `${arrived} of ${total} states are here`}
        </output>
        <Button
          focusableWhenDisabled
          loading={asking}
          onClick={refresh}
          size="sm"
          variant="outline"
        >
          <RefreshCwIcon aria-hidden="true" />
          Refresh
        </Button>
      </FrameHeader>
      <FramePanel className="overflow-hidden p-0">
        <Table aria-label="Deliveries this week" className="table-fixed">
          <DeliveryHead />
          <TableBody>
            {deliveries.map((delivery, place) => (
              <DeliveryRow delivery={delivery} here={place < arrived} key={delivery.id} />
            ))}
          </TableBody>
        </Table>
      </FramePanel>
    </Frame>
  );
}
