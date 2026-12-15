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
  { name: 'Dublin', lead: 'Vasilii Boldurean', orders: 18, space: '28%' },
  { name: 'Bristol', lead: 'Fergal Coffey', orders: 11, space: '46%' },
  { name: 'Cork', lead: 'Michael Lever', orders: 6, space: '9%' },
];

export function Table24() {
  return (
    <div className="w-full max-w-2xl">
      <Table>
        <TableCaption>Sites with open orders and free rack space.</TableCaption>
        <TableHeader>
          <TableRow>
            <TableHead>Site</TableHead>
            <TableHead>Lead</TableHead>
            <TableHead className="text-right">Orders</TableHead>
            <TableHead className="text-right">Free space</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {sites.map(({ name, lead, orders, space }) => (
            <TableRow key={name}>
              <TableCell className="font-medium">{name}</TableCell>
              <TableCell className="text-muted-foreground">{lead}</TableCell>
              <TableCell className="text-right">{orders}</TableCell>
              <TableCell className="text-right">{space}</TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </div>
  );
}
