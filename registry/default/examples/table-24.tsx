import {
  Table,
  TableBody,
  TableCaption,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/registry/default/ui/table';

const sites = [
  { name: 'Dublin', contact: 'Vasilii Boldurean', orders: 18, space: '28%' },
  { name: 'Bristol', contact: 'Fergal Coffey', orders: 11, space: '46%' },
  { name: 'Cork', contact: 'Michael Lever', orders: 6, space: '9%' },
];

export function Table24() {
  return (
    <div className="w-full max-w-2xl">
      <Table>
        <TableCaption>Sites with open orders and free rack space.</TableCaption>
        <TableHeader>
          <TableRow>
            <TableHead>Site</TableHead>
            <TableHead>Contact</TableHead>
            <TableHead className="text-right">Orders</TableHead>
            <TableHead className="text-right">Free space</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {sites.map(({ name, contact, orders, space }) => (
            <TableRow key={name}>
              <TableCell className="font-medium">{name}</TableCell>
              <TableCell className="text-muted-foreground">{contact}</TableCell>
              <TableCell className="text-right">{orders}</TableCell>
              <TableCell className="text-right">{space}</TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </div>
  );
}
