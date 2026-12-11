import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/registry/default/ui/table';

type OrderLine = { id: string; part: string; quantity: number; price: string };

type OrderLinesTableProps = { lines: readonly OrderLine[] };

export const OrderLinesTable = ({ lines }: OrderLinesTableProps) => (
  <Table>
    <TableHeader>
      <TableRow>
        <TableHead>Part</TableHead>
        <TableHead className="text-right">Quantity</TableHead>
        <TableHead className="text-right">Price</TableHead>
      </TableRow>
    </TableHeader>
    <TableBody>
      {lines.map(({ id, part, quantity, price }) => (
        <TableRow key={id}>
          <TableCell className="font-medium">{part}</TableCell>
          <TableCell className="text-right">{quantity}</TableCell>
          <TableCell className="text-right">{price}</TableCell>
        </TableRow>
      ))}
    </TableBody>
  </Table>
);
