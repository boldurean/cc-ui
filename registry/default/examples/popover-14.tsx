import { ChevronDownIcon } from 'lucide-react';
import { Badge } from '@/registry/default/ui/badge';
import { Button } from '@/registry/default/ui/button';
import { Frame, FrameDescription, FrameHeader, FrameTitle } from '@/registry/default/ui/frame';
import { Popover, PopoverPopup, PopoverTitle, PopoverTrigger } from '@/registry/default/ui/popover';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/registry/default/ui/table';

const stops = [
  { name: 'Packed', planned: '7:15', real: '7:12' },
  { name: 'Left Cork', planned: '7:30', real: '7:38' },
  { name: 'Left Kildare', planned: '11:30', real: '11:41' },
  { name: 'Dublin', planned: '12:30', real: '12:40' },
];

const Times = () => (
  <Table aria-label="Planned and real times">
    <TableHeader>
      <TableRow>
        <TableHead className="h-8 ps-0 text-xs">Today</TableHead>
        <TableHead className="h-8 text-right text-xs">Planned</TableHead>
        <TableHead className="h-8 pe-0 text-right text-xs">Real</TableHead>
      </TableRow>
    </TableHeader>
    <TableBody>
      {stops.map(({ name, planned, real }) => (
        <TableRow className="hover:bg-transparent! last:font-semibold" key={name}>
          <TableCell className="h-9 py-0 ps-0">{name}</TableCell>
          <TableCell className="h-9 py-0 text-right font-normal text-muted-foreground">
            {planned}
          </TableCell>
          <TableCell className="h-9 py-0 pe-0 text-right">{real}</TableCell>
        </TableRow>
      ))}
    </TableBody>
  </Table>
);

export function Popover14() {
  return (
    <Frame className="w-full max-w-82">
      <FrameHeader className="flex-row items-center justify-between gap-3 py-1.5 ps-3 pe-2">
        <div className="min-w-0">
          <FrameTitle className="leading-5">PO-48221 to Dublin</FrameTitle>
          <FrameDescription className="text-xs leading-4">6 boxes from Hartmann</FrameDescription>
        </div>
        <Popover>
          <PopoverTrigger
            aria-label="At 12:40, show all times"
            render={<Button variant="outline" />}
          >
            At 12:40
            <ChevronDownIcon aria-hidden="true" />
          </PopoverTrigger>
          <PopoverPopup align="end" className="w-76">
            <PopoverTitle className="sr-only">Times of PO-48221</PopoverTitle>
            <Times />
            <div className="flex items-center justify-between border-t pt-3">
              <p className="text-muted-foreground text-xs">Updated at 11:42</p>
              <Badge variant="warning">10 minutes late</Badge>
            </div>
          </PopoverPopup>
        </Popover>
      </FrameHeader>
    </Frame>
  );
}
