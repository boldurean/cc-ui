import { Button } from '@/registry/default/ui/button';
import {
  Empty,
  EmptyContent,
  EmptyDescription,
  EmptyHeader,
  EmptyMedia,
  EmptyTitle,
} from '@/registry/default/ui/empty';
import { Frame, FrameHeader } from '@/registry/default/ui/frame';

const boxes = [
  { x: 12.5, y: 17.5, width: 38, height: 34, label: 'M19 44.5H29' },
  { x: 58.5, y: 25.5, width: 34, height: 26, label: 'M65 44.5H73' },
  { x: 150.5, y: 9.5, width: 44, height: 42, label: 'M157 44.5H169' },
];

const ShelfWithGap = () => (
  <svg aria-hidden="true" className="h-14 w-52 max-w-full" fill="none" viewBox="0 0 208 56">
    <path className="stroke-foreground/24" d="M2 53H206" strokeLinecap="round" strokeWidth="3" />
    {boxes.map(({ label, ...box }) => (
      <g key={label}>
        <rect {...box} className="fill-muted stroke-foreground/20" rx="5" />
        <path className="stroke-foreground/24" d={label} strokeLinecap="round" strokeWidth="2" />
      </g>
    ))}
    <rect
      className="fill-primary/4 stroke-primary/50"
      height="38"
      rx="5"
      strokeDasharray="3 3"
      width="42"
      x="100.5"
      y="13.5"
    />
  </svg>
);

const WindowDots = () => (
  <span aria-hidden="true" className="flex gap-2 *:size-2 *:rounded-full *:bg-foreground/16">
    <span />
    <span />
    <span />
  </span>
);

export function Empty13() {
  return (
    <Frame className="w-full max-w-82 overflow-hidden border p-0">
      <FrameHeader className="h-12 flex-row items-center gap-3 py-0 ps-4 pe-3">
        <WindowDots />
        <p className="min-w-0 flex-1 truncate rounded-md bg-muted px-2.5 py-1 text-muted-foreground text-sm">
          <span className="sr-only">Address: </span>orders.example.com/PO-4821
        </p>
      </FrameHeader>
      <Empty className="gap-5 border-t bg-background px-4 py-14 md:py-14">
        <EmptyMedia className="mb-0">
          <ShelfWithGap />
        </EmptyMedia>
        <EmptyHeader className="max-w-64">
          <EmptyTitle className="font-semibold text-base">No page at this address</EmptyTitle>
          <EmptyDescription>
            Order numbers have five digits, this link has four. Look it up in the list.
          </EmptyDescription>
        </EmptyHeader>
        <EmptyContent className="flex-row flex-wrap justify-center gap-2">
          <Button variant="outline">Go back</Button>
          <Button>See all orders</Button>
        </EmptyContent>
      </Empty>
    </Frame>
  );
}
