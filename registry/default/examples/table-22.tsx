import { Frame, FrameHeader, FrameTitle } from '@/registry/default/ui/frame';
import {
  Table,
  TableBody,
  TableCaption,
  TableCell,
  TableFooter,
  TableHead,
  TableHeader,
  TableRow,
} from '@/registry/default/ui/table';

const suppliers = ['Hartmann', 'Northlink'] as const;

const parts = [
  { name: 'Patch cable, 3 m', prices: { Hartmann: 400, Northlink: 435 } },
  { name: 'Fiber cable, 3 m', prices: { Hartmann: 600, Northlink: 570 } },
  { name: 'Cage nuts', prices: { Hartmann: 9, Northlink: null } },
];

type Prices = (typeof parts)[number]['prices'];

const bestPrice = (prices: Prices) =>
  Math.min(...Object.values(prices).filter((price) => price !== null));

const Price = ({ amount, best }: { amount: number | null; best: boolean }) => {
  if (amount === null) return <span className="text-muted-foreground">–</span>;
  if (!best) return <span className="text-muted-foreground">€{amount}</span>;
  return (
    <span className="font-semibold text-success-foreground">
      €{amount}
      <span className="sr-only">, the best price</span>
    </span>
  );
};

export function Table22() {
  return (
    <Frame className="w-full max-w-2xl">
      <FrameHeader className="h-12 flex-row items-center px-4 py-0">
        <FrameTitle>Price for 100 pieces</FrameTitle>
      </FrameHeader>
      <Table aria-label="Price for 100 pieces" variant="card">
        <TableCaption className="mt-0! mb-3! px-4 text-left">
          A dash means the supplier does not sell it.
        </TableCaption>
        <TableHeader>
          <TableRow>
            <TableHead>Part</TableHead>
            {suppliers.map((supplier) => (
              <TableHead className="text-right" key={supplier}>
                {supplier}
              </TableHead>
            ))}
          </TableRow>
        </TableHeader>
        <TableBody>
          {parts.map(({ name, prices }) => (
            <TableRow key={name}>
              <TableCell>{name}</TableCell>
              {suppliers.map((supplier) => (
                <TableCell className="text-right" key={supplier}>
                  <Price amount={prices[supplier]} best={prices[supplier] === bestPrice(prices)} />
                </TableCell>
              ))}
            </TableRow>
          ))}
        </TableBody>
        <TableFooter>
          <TableRow className="font-normal text-muted-foreground">
            <TableCell>Delivery takes</TableCell>
            <TableCell className="text-right">3 days</TableCell>
            <TableCell className="text-right">8 days</TableCell>
          </TableRow>
        </TableFooter>
      </Table>
    </Frame>
  );
}
