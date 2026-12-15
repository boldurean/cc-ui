import { ChevronRightIcon } from 'lucide-react';
import {
  Collapsible,
  CollapsiblePanel,
  CollapsibleTrigger,
} from '@/registry/default/ui/collapsible';
import {
  Frame,
  FrameFooter,
  FrameHeader,
  FramePanel,
  FrameTitle,
} from '@/registry/default/ui/frame';

// Largest amount first. The first three stay in view, the rest folds away.
const lines = [
  { name: 'Rack server, 2U', pieces: 2, amount: 11600 },
  { name: 'Core switch, 48 ports', pieces: 1, amount: 2900 },
  { name: 'Firewall', pieces: 1, amount: 1850 },
  { name: 'Rack, 42U', pieces: 1, amount: 1250 },
  { name: 'SSD, 960 GB', pieces: 16, amount: 800 },
  { name: 'Docking station', pieces: 4, amount: 380 },
  { name: 'Patch cable, 3 m', pieces: 40, amount: 160 },
  { name: 'Fiber cable, 3 m', pieces: 20, amount: 120 },
  { name: 'Power cable set', pieces: 4, amount: 50 },
  { name: 'Rail kit, 1U', pieces: 2, amount: 25 },
  { name: 'Cage nuts, 100', pieces: 2, amount: 18 },
  { name: 'Rail kit, 2U', pieces: 2, amount: 10 },
];

type Line = (typeof lines)[number];

const mainLines = lines.slice(0, 3);
const otherLines = lines.slice(3);

const euros = (amount: number) => `€${amount.toLocaleString('en')}`;
const sumOf = (some: Line[]) => some.reduce((sum, { amount }) => sum + amount, 0);

const LineCells = ({ line: { name, pieces, amount } }: { line: Line }) => (
  <>
    <span className="min-w-0 flex-1">{name}</span>
    <span className="w-8 text-end text-muted-foreground tabular-nums">
      {pieces}
      <span className="sr-only"> pieces,</span>
    </span>
    <span className="w-16 text-end tabular-nums">{euros(amount)}</span>
  </>
);

const OtherLines = () => (
  <Collapsible className="border-t" defaultOpen>
    <CollapsibleTrigger className="group flex w-full cursor-pointer items-center gap-2 rounded-xl py-3 ps-3 pe-3.5 text-start font-medium text-sm leading-5 outline-none focus-visible:ring-2 focus-visible:ring-ring">
      <ChevronRightIcon
        aria-hidden="true"
        className="size-4 shrink-0 text-muted-foreground transition-transform duration-200 group-data-panel-open:rotate-90 motion-reduce:transition-none"
      />
      <span className="flex-1">The other {otherLines.length} lines</span>
      <span className="tabular-nums">{euros(sumOf(otherLines))}</span>
    </CollapsibleTrigger>
    <CollapsiblePanel>
      <ul className="flex flex-col ps-9 pe-3.5 pb-3 text-muted-foreground text-sm">
        {otherLines.map((line) => (
          <li className="flex gap-2 py-1 leading-5" key={line.name}>
            <LineCells line={line} />
          </li>
        ))}
      </ul>
    </CollapsiblePanel>
  </Collapsible>
);

export function Collapsible4() {
  return (
    <Frame className="w-full max-w-82">
      <FrameHeader className="h-12 flex-row items-center justify-between px-4 py-0">
        <FrameTitle>PO-48221</FrameTitle>
        <p className="text-muted-foreground text-sm">To Dublin</p>
      </FrameHeader>
      <FramePanel className="p-0">
        <ul className="text-sm">
          {mainLines.map((line) => (
            <li
              className="flex gap-2 border-t px-3.5 py-2.5 font-medium leading-5 first:border-t-0"
              key={line.name}
            >
              <LineCells line={line} />
            </li>
          ))}
        </ul>
        <OtherLines />
      </FramePanel>
      <FrameFooter className="flex items-center justify-between px-4 py-3 text-sm">
        <p className="text-muted-foreground">{lines.length} lines</p>
        <p className="font-semibold tabular-nums">{euros(sumOf(lines))}</p>
      </FrameFooter>
    </Frame>
  );
}
