import { ScrollArea } from '@/registry/default/ui/scroll-area';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/registry/default/ui/table';

const parts = [
  { name: 'Firewall', id: 'FW-100', shelf: 'A2', stock: 3, price: '€1,850.00' },
  { name: 'Cage nuts, 100', id: 'CN-018', shelf: 'A3', stock: 24, price: '€9.00' },
  { name: 'Patch cable, 1 m', id: 'PC-201', shelf: 'A4', stock: 60, price: '€2.00' },
  { name: 'Fiber cable, 1 m', id: 'FC-205', shelf: 'A6', stock: 85, price: '€5.00' },
  { name: 'Rail kit, 1U', id: 'RK-300', shelf: 'A8', stock: 16, price: '€12.50' },
  { name: 'SSD, 960 GB', id: 'SD-018', shelf: 'B2', stock: 18, price: '€50.00' },
  { name: 'Power cable set', id: 'PW-112', shelf: 'B4', stock: 40, price: '€12.50' },
  { name: 'Rail kit, 2U', id: 'RK-220', shelf: 'B5', stock: 12, price: '€5.00' },
  { name: 'Docking station', id: 'DK-040', shelf: 'B7', stock: 24, price: '€95.00' },
  { name: 'Laptop, 14 inch', id: 'LT-140', shelf: 'B8', stock: 8, price: '€1,140.00' },
];

export function ScrollArea3() {
  return (
    <ScrollArea className="h-80 max-w-80 rounded-lg border" overscrollContain>
      {/* The table brings its own scroll box, here the scroll area does that work. */}
      <Table aria-label="Stock" className="w-max" render={<div className="contents" />}>
        <TableHeader>
          <TableRow>
            <TableHead>Part</TableHead>
            <TableHead>Number</TableHead>
            <TableHead>Shelf</TableHead>
            <TableHead className="text-right">In stock</TableHead>
            <TableHead className="text-right">Price</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {parts.map(({ name, id, shelf, stock, price }) => (
            <TableRow key={id}>
              <TableCell className="font-medium">{name}</TableCell>
              <TableCell className="text-muted-foreground">{id}</TableCell>
              <TableCell className="text-muted-foreground">{shelf}</TableCell>
              <TableCell className="text-right">{stock}</TableCell>
              <TableCell className="text-right">{price}</TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </ScrollArea>
  );
}
