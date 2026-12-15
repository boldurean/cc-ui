import { Fragment } from 'react';
import { Frame } from '@/registry/default/ui/frame';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/registry/default/ui/table';

const sites = [
  {
    name: 'Dublin',
    parts: [
      { name: 'Patch cable, 3 m', pieces: 340, price: 4 },
      { name: 'Fiber cable, 3 m', pieces: 96, price: 6 },
    ],
  },
  {
    name: 'Cork',
    parts: [
      { name: 'SSD, 960 GB', pieces: 18, price: 50 },
      { name: 'Patch cable, 3 m', pieces: 40, price: 4 },
    ],
  },
];

const euros = (amount: number) => `€${amount.toLocaleString('en')}`;

const SiteRows = ({ name, parts }: (typeof sites)[number]) => (
  <TableBody>
    <TableRow className="font-semibold">
      <TableCell>{name}</TableCell>
      <TableCell className="text-right">
        {parts.reduce((sum, { pieces }) => sum + pieces, 0)}
      </TableCell>
      <TableCell className="text-right">
        {euros(parts.reduce((sum, { pieces, price }) => sum + pieces * price, 0))}
      </TableCell>
    </TableRow>
    {parts.map((part) => (
      <TableRow key={part.name}>
        <TableCell className="text-muted-foreground">{part.name}</TableCell>
        <TableCell className="text-right">{part.pieces}</TableCell>
        <TableCell className="text-right">{euros(part.pieces * part.price)}</TableCell>
      </TableRow>
    ))}
  </TableBody>
);

// The same 4 px that part two panels of a frame.
const Gap = () => (
  <tbody aria-hidden="true">
    <tr className="h-1" />
  </tbody>
);

export function Table15() {
  return (
    <Frame className="w-full max-w-2xl">
      <Table aria-label="Stock by site" variant="card">
        <TableHeader>
          <TableRow>
            <TableHead>Part</TableHead>
            <TableHead className="text-right">Pieces</TableHead>
            <TableHead className="w-32 text-right">Worth</TableHead>
          </TableRow>
        </TableHeader>
        {sites.map((site, at) => (
          <Fragment key={site.name}>
            {at > 0 && <Gap />}
            <SiteRows {...site} />
          </Fragment>
        ))}
      </Table>
    </Frame>
  );
}
