import { Button } from '@/registry/default/ui/button';
import {
  Empty,
  EmptyDescription,
  EmptyHeader,
  EmptyMedia,
  EmptyTitle,
} from '@/registry/default/ui/empty';
import { Frame, FrameHeader, FramePanel, FrameTitle } from '@/registry/default/ui/frame';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/registry/default/ui/table';

const BoxGoingBack = () => (
  <svg aria-hidden="true" className="h-16 w-28" fill="none" viewBox="0 0 112 64">
    <path className="stroke-border" d="M14 59.5H98" />
    <rect
      className="fill-muted stroke-foreground/20"
      height="32"
      rx="5"
      width="44"
      x="28.5"
      y="27.5"
    />
    <path
      className="fill-background stroke-foreground/20"
      d="M45.5 27.5H55.5V39.5L50.5 36.5L45.5 39.5Z"
      strokeLinejoin="round"
    />
    <path className="stroke-foreground/24" d="M34 53.5H43" strokeLinecap="round" strokeWidth="2" />
    <path
      className="stroke-muted-foreground"
      d="M82 48V26A12 12 0 0 0 70 14H44M50 8L44 14L50 20"
      strokeLinecap="round"
      strokeLinejoin="round"
      strokeWidth="2"
    />
  </svg>
);

const NoReturns = () => (
  <Empty className="gap-4 whitespace-normal py-10 md:py-10">
    <EmptyMedia className="mb-0">
      <BoxGoingBack />
    </EmptyMedia>
    <EmptyHeader className="max-w-72">
      <EmptyTitle className="font-semibold text-base">No returns yet</EmptyTitle>
      <EmptyDescription>
        Equipment you send back to a supplier is listed here until the money is back.
      </EmptyDescription>
    </EmptyHeader>
  </Empty>
);

export function Empty10() {
  return (
    <Frame className="@container w-full max-w-md">
      <FrameHeader className="h-12 flex-row items-center justify-between py-0 ps-4 pe-2">
        <FrameTitle>Returns</FrameTitle>
        <Button size="sm" variant="outline">
          Start a return
        </Button>
      </FrameHeader>
      <FramePanel className="overflow-hidden p-0">
        <Table aria-label="Returns">
          <TableHeader>
            <TableRow>
              <TableHead>Order</TableHead>
              <TableHead>Item</TableHead>
              <TableHead className="text-right @max-sm:hidden">Pieces</TableHead>
              <TableHead className="text-right">Money back</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            <TableRow className="hover:bg-transparent!">
              <TableCell className="p-0!" colSpan={4}>
                <NoReturns />
              </TableCell>
            </TableRow>
          </TableBody>
        </Table>
      </FramePanel>
    </Frame>
  );
}
