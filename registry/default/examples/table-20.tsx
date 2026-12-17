'use client';

import { XIcon } from 'lucide-react';
import { useState } from 'react';
import { Badge } from '@/registry/default/ui/badge';
import { Button } from '@/registry/default/ui/button';
import {
  Empty,
  EmptyContent,
  EmptyDescription,
  EmptyHeader,
  EmptyTitle,
} from '@/registry/default/ui/empty';
import { Frame, FrameHeader, FramePanel } from '@/registry/default/ui/frame';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/registry/default/ui/table';

const orders = [
  { id: 'PO-48213', site: 'Dublin', state: 'On time', total: '€1,140' },
  { id: 'PO-48209', site: 'Dublin', state: 'On time', total: '€480' },
  { id: 'PO-48207', site: 'Cork', state: 'Late', total: '€1,000' },
  { id: 'PO-48198', site: 'Cork', state: 'On time', total: '€390' },
];

const firstFilters = { site: 'Dublin', state: 'Late' };
const filterNames = { site: 'Site', state: 'State' };

type Filters = Partial<typeof firstFilters>;
type FilterName = keyof typeof firstFilters;

const filterNamesInOrder: FilterName[] = ['site', 'state'];

const fits = (order: (typeof orders)[number], filters: Filters) =>
  filterNamesInOrder.every((name) => filters[name] === undefined || filters[name] === order[name]);

const NoOrders = ({ onShowAll }: { onShowAll: () => void }) => (
  <Empty className="gap-4 py-10 md:py-10">
    <EmptyHeader>
      <EmptyTitle className="font-semibold text-sm">No late orders in Dublin</EmptyTitle>
      <EmptyDescription>Both orders there are on time.</EmptyDescription>
    </EmptyHeader>
    <EmptyContent>
      <Button onClick={onShowAll} variant="outline">
        Show all sites
      </Button>
    </EmptyContent>
  </Empty>
);

export function Table20() {
  const [filters, setFilters] = useState<Filters>(firstFilters);
  const shown = orders.filter((order) => fits(order, filters));
  const active = filterNamesInOrder.filter((name) => filters[name] !== undefined);

  return (
    <Frame className="@container w-full max-w-2xl">
      <FrameHeader className="h-12 flex-row items-center gap-1.5 px-2 py-0">
        {active.map((name) => (
          <Button
            key={name}
            onClick={() => setFilters({ ...filters, [name]: undefined })}
            size="sm"
            variant="outline"
          >
            <span className="font-normal text-muted-foreground @max-2xs:sr-only">
              {filterNames[name]}
            </span>
            {filters[name]}
            <XIcon aria-label="Remove" />
          </Button>
        ))}
        {active.length < filterNamesInOrder.length && (
          <Button onClick={() => setFilters(firstFilters)} size="sm" variant="ghost">
            Late in Dublin
          </Button>
        )}
      </FrameHeader>
      <FramePanel className="min-h-54 overflow-hidden p-0">
        <Table aria-label="Orders">
          <TableHeader>
            <TableRow>
              <TableHead>Order</TableHead>
              <TableHead>Site</TableHead>
              <TableHead>State</TableHead>
              <TableHead className="text-right">Total</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {shown.map(({ id, site, state, total }) => (
              <TableRow key={id}>
                <TableCell className="font-medium">{id}</TableCell>
                <TableCell className="text-muted-foreground">{site}</TableCell>
                <TableCell>
                  <Badge variant={state === 'Late' ? 'error' : 'success'}>{state}</Badge>
                </TableCell>
                <TableCell className="text-right">{total}</TableCell>
              </TableRow>
            ))}
            {shown.length === 0 && (
              <TableRow className="hover:bg-transparent!">
                <TableCell className="p-0" colSpan={4}>
                  <NoOrders onShowAll={() => setFilters({ ...filters, site: undefined })} />
                </TableCell>
              </TableRow>
            )}
          </TableBody>
        </Table>
      </FramePanel>
    </Frame>
  );
}
