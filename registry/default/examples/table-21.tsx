import { Frame, FrameHeader, FramePanel, FrameTitle } from '@/registry/default/ui/frame';
import { Loader } from '@/registry/default/ui/loader';
import { Skeleton } from '@/registry/default/ui/skeleton';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/registry/default/ui/table';

// Each row fades a little more, so the list reads as one that goes on.
const rows = [
  { id: 'first', supplier: 'w-20', state: 'w-18', total: 'w-12', fade: '' },
  { id: 'second', supplier: 'w-18', state: 'w-19', total: 'w-9', fade: 'opacity-80' },
  { id: 'third', supplier: 'w-22', state: 'w-16', total: 'w-13', fade: 'opacity-60' },
  { id: 'fourth', supplier: 'w-16', state: 'w-18', total: 'w-8', fade: 'opacity-40' },
];

export function Table21() {
  return (
    <Frame className="w-full max-w-2xl">
      <FrameHeader className="h-12 flex-row items-center justify-between px-4 py-0">
        <FrameTitle>Orders</FrameTitle>
        <Loader
          className="flex-row gap-2 text-muted-foreground"
          label="Getting the newest"
          showLabel
          size="compact"
        />
      </FrameHeader>
      <FramePanel className="overflow-hidden p-0">
        <Table aria-busy="true" aria-label="Orders">
          <TableHeader>
            <TableRow>
              <TableHead>Order</TableHead>
              <TableHead>Supplier</TableHead>
              <TableHead>State</TableHead>
              <TableHead className="text-right">Total</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody aria-hidden="true">
            {rows.map(({ id, supplier, state, total, fade }) => (
              <TableRow className={fade} key={id}>
                <TableCell>
                  <Skeleton className="h-3 w-17 rounded-full" />
                </TableCell>
                <TableCell>
                  <Skeleton className={`h-3 rounded-full ${supplier}`} />
                </TableCell>
                <TableCell>
                  <Skeleton className={`h-5 rounded-md ${state}`} />
                </TableCell>
                <TableCell>
                  <Skeleton className={`ms-auto h-3 rounded-full ${total}`} />
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </FramePanel>
    </Frame>
  );
}
