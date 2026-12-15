import { Frame, FrameHeader, FramePanel, FrameTitle } from '@/registry/default/ui/frame';
import {
  Table,
  TableBody,
  TableCell,
  TableFooter,
  TableHead,
  TableHeader,
  TableRow,
} from '@/registry/default/ui/table';

const lines = [
  { part: 'Patch cable, 3 m', pieces: 120, price: 4 },
  { part: 'Fiber cable, 3 m', pieces: 60, price: 6 },
  { part: 'Power cable set', pieces: 8, price: 12.5 },
  { part: 'SSD, 960 GB', pieces: 4, price: 50 },
  { part: 'Rail kit, 1U', pieces: 16, price: 12.5 },
  { part: 'Rail kit, 2U', pieces: 24, price: 5 },
  { part: 'Cage nuts, 100', pieces: 10, price: 9 },
  { part: 'Docking station', pieces: 12, price: 95 },
];

const euros = (amount: number) =>
  `€${amount.toLocaleString('en', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`;

const pieces = lines.reduce((sum, line) => sum + line.pieces, 0);
const total = lines.reduce((sum, line) => sum + line.pieces * line.price, 0);

export function Table16() {
  return (
    <Frame className="w-full max-w-2xl">
      <FrameHeader className="h-12 flex-row items-center justify-between px-4 py-0">
        <FrameTitle>Order PO-48213</FrameTitle>
        <p className="text-muted-foreground text-sm">{lines.length} lines</p>
      </FrameHeader>
      <FramePanel className="overflow-hidden p-0">
        <Table
          aria-label="Lines of order PO-48213"
          render={
            <section
              aria-label="Order lines"
              className="max-h-66 overscroll-contain outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-inset"
              // People who use a keyboard scroll the list with the arrow keys.
              // oxlint-disable-next-line jsx-a11y/no-noninteractive-tabindex
              tabIndex={0}
            />
          }
        >
          <TableHeader className="sticky top-0 z-1 bg-background shadow-[inset_0_-1px_var(--border)] [&_tr]:border-0">
            <TableRow>
              <TableHead>Part</TableHead>
              <TableHead className="text-right">Pieces</TableHead>
              <TableHead className="text-right">Price</TableHead>
              <TableHead className="text-right">Sum</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {lines.map((line) => (
              <TableRow key={line.part}>
                <TableCell className="font-medium">{line.part}</TableCell>
                <TableCell className="text-right">{line.pieces}</TableCell>
                <TableCell className="text-right text-muted-foreground">
                  {euros(line.price)}
                </TableCell>
                <TableCell className="text-right">{euros(line.pieces * line.price)}</TableCell>
              </TableRow>
            ))}
          </TableBody>
          <TableFooter className="sticky bottom-0 z-1 border-0 shadow-[inset_0_1px_var(--border)]">
            <TableRow>
              <TableCell>Total</TableCell>
              <TableCell className="text-right">{pieces}</TableCell>
              <TableCell />
              <TableCell className="text-right">{euros(total)}</TableCell>
            </TableRow>
          </TableFooter>
        </Table>
      </FramePanel>
    </Frame>
  );
}
