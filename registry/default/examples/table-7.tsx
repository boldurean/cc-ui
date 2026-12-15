import { Badge } from '@/registry/default/ui/badge';
import { CardFrame } from '@/registry/default/ui/card';
import {
  Table,
  TableBody,
  TableCell,
  TableFooter,
  TableHead,
  TableHeader,
  TableRow,
} from '@/registry/default/ui/table';

const states = {
  moving: { name: 'On its way', tone: 'info' },
  waiting: { name: 'Waits for you', tone: 'warning' },
  received: { name: 'Received', tone: 'success' },
} as const;

const orders = [
  { id: 'PO-48213', supplier: 'Hartmann', state: 'moving', total: '€1,140' },
  { id: 'PO-48212', supplier: 'Northlink', state: 'waiting', total: '€285' },
  { id: 'PO-48209', supplier: 'Hartmann', state: 'received', total: '€480' },
  { id: 'PO-48205', supplier: 'Northlink', state: 'received', total: '€100' },
] as const;

export function Table7() {
  return (
    <CardFrame className="w-full">
      <Table variant="card">
        <TableHeader>
          <TableRow>
            <TableHead>Order</TableHead>
            <TableHead>Supplier</TableHead>
            <TableHead>State</TableHead>
            <TableHead className="text-right">Total</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {orders.map(({ id, supplier, state, total }) => (
            <TableRow key={id}>
              <TableCell className="font-medium">{id}</TableCell>
              <TableCell className="text-muted-foreground">{supplier}</TableCell>
              <TableCell>
                <Badge variant={states[state].tone}>{states[state].name}</Badge>
              </TableCell>
              <TableCell className="text-right">{total}</TableCell>
            </TableRow>
          ))}
        </TableBody>
        <TableFooter>
          <TableRow>
            <TableCell colSpan={3}>Total</TableCell>
            <TableCell className="text-right">€2,005</TableCell>
          </TableRow>
        </TableFooter>
      </Table>
    </CardFrame>
  );
}
