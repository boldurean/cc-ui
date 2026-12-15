import { Frame, FrameHeader, FramePanel, FrameTitle } from '@/registry/default/ui/frame';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/registry/default/ui/table';

const contracts = [
  {
    name: 'Hartmann',
    what: 'Servers and racks',
    end: 'Ends in 12 days',
    day: '27 December',
    soon: true,
    price: '€38,000',
    change: '+4% to last year',
  },
  {
    name: 'Northlink',
    what: 'Networks and storage',
    end: 'Ends in 3 months',
    day: '15 March',
    soon: false,
    price: '€12,400',
    change: 'Same as last year',
  },
  {
    name: 'Cooling service',
    what: 'Dublin and Cork',
    end: 'Renews by itself',
    day: 'Every January',
    soon: false,
    price: '€2,200',
    change: '−10% to last year',
  },
];

type PairProps = { main: string; note: string; alarm?: boolean };

const Pair = ({ main, note, alarm = false }: PairProps) => (
  <>
    <p className={`font-medium leading-5 ${alarm ? 'text-destructive-foreground' : ''}`}>{main}</p>
    <p className="text-muted-foreground text-xs leading-4">{note}</p>
  </>
);

export function Table18() {
  return (
    <Frame className="w-full max-w-2xl">
      <FrameHeader className="h-12 flex-row items-center justify-between px-4 py-0">
        <FrameTitle>Contracts</FrameTitle>
        <p className="text-muted-foreground text-sm">€52,600 a year</p>
      </FrameHeader>
      <FramePanel className="overflow-hidden p-0">
        <Table aria-label="Contracts">
          <TableHeader className="sr-only">
            <TableRow>
              <TableHead>Supplier</TableHead>
              <TableHead>End</TableHead>
              <TableHead>Price a year</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {contracts.map(({ name, what, end, day, soon, price, change }) => (
              <TableRow key={name}>
                <TableCell>
                  <Pair main={name} note={what} />
                </TableCell>
                <TableCell>
                  <Pair alarm={soon} main={end} note={day} />
                </TableCell>
                <TableCell className="text-right">
                  <Pair main={price} note={change} />
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </FramePanel>
    </Frame>
  );
}
