import { EllipsisIcon, PlusIcon, SearchIcon } from 'lucide-react';
import { Button } from '@/registry/default/ui/button';
import { InputGroup, InputGroupAddon, InputGroupInput } from '@/registry/default/ui/input-group';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/registry/default/ui/table';

const orders = [
  { id: 'PO-48213', site: 'Leeds · Bay 3', pieces: 24 },
  { id: 'PO-48212', site: 'Birmingham · Bay 12', pieces: 120 },
  { id: 'PO-48209', site: 'Manchester · Dock 1', pieces: 8 },
];

// One page, every weight of button: the main action is the only filled one, the page's other
// actions are outline and ghost, and each row keeps its actions small.
export const ButtonOrders = () => (
  <div className="flex w-full flex-col gap-4">
    <div className="flex flex-wrap items-end justify-between gap-4">
      <div>
        <p className="text-sm text-muted-foreground">Orders</p>
        <h2 className="text-xl font-semibold">March orders</h2>
      </div>
      <div className="flex gap-2">
        <Button variant="outline">Export</Button>
        <Button icon={<PlusIcon />}>New order</Button>
      </div>
    </div>
    <div className="flex gap-2">
      <InputGroup className="max-w-60">
        <InputGroupInput aria-label="Search orders" placeholder="Search orders" />
        <InputGroupAddon>
          <SearchIcon aria-hidden="true" />
        </InputGroupAddon>
      </InputGroup>
      <Button variant="outline">Filter</Button>
    </div>
    <Table>
      <TableHeader>
        <TableRow>
          <TableHead>Order</TableHead>
          <TableHead>Site</TableHead>
          <TableHead className="text-right">Pieces</TableHead>
          <TableHead>
            <span className="sr-only">Actions</span>
          </TableHead>
        </TableRow>
      </TableHeader>
      <TableBody>
        {orders.map(({ id, site, pieces }) => (
          <TableRow key={id}>
            <TableCell className="font-medium">{id}</TableCell>
            <TableCell className="text-muted-foreground">{site}</TableCell>
            <TableCell className="text-right tabular-nums">{pieces}</TableCell>
            <TableCell className="flex justify-end gap-1">
              <Button variant="outline" size="xs">
                Edit
              </Button>
              <Button variant="ghost" size="icon-xs" aria-label={`More for ${id}`}>
                <EllipsisIcon />
              </Button>
            </TableCell>
          </TableRow>
        ))}
      </TableBody>
    </Table>
  </div>
);
