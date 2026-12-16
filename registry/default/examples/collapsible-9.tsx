import { ChevronDownIcon } from 'lucide-react';
import {
  Collapsible,
  CollapsiblePanel,
  CollapsibleTrigger,
} from '@/registry/default/ui/collapsible';
import { Frame, FrameHeader, FramePanel, FrameTitle } from '@/registry/default/ui/frame';

const laptops = [
  {
    serial: 'LT-140-0412',
    bars: 'M1 0v16M4 0v16M8 0v16M10 0v16M14 0v16M19 0v16M21 0v16M25 0v16M28 0v16M33 0v16M35 0v16M39 0v16M42 0v16M44 0v16M49 0v16M52 0v16M55 0v16',
  },
  {
    serial: 'LT-140-0413',
    bars: 'M1 0v16M4 0v16M8 0v16M10 0v16M14 0v16M19 0v16M21 0v16M25 0v16M28 0v16M31 0v16M35 0v16M40 0v16M42 0v16M47 0v16M50 0v16M53 0v16M55 0v16',
  },
  {
    serial: 'LT-140-0414',
    bars: 'M1 0v16M4 0v16M8 0v16M10 0v16M14 0v16M19 0v16M21 0v16M25 0v16M28 0v16M33 0v16M37 0v16M39 0v16M43 0v16M46 0v16M48 0v16M52 0v16M55 0v16',
  },
];

const LaptopDrawing = () => (
  <svg className="h-auto w-17 min-w-0" fill="none" viewBox="0 0 68 46">
    <rect
      className="fill-background stroke-muted-foreground/64"
      height="36"
      rx="3.5"
      width="51"
      x="8.5"
      y="0.5"
    />
    <rect className="fill-muted stroke-input" height="28" rx="1.5" width="43" x="12.5" y="4.5" />
    <path
      className="fill-background stroke-muted-foreground/64"
      d="M1.5 38.5h65v1.5a4 4 0 0 1-4 4h-57a4 4 0 0 1-4-4z"
      strokeLinejoin="round"
    />
    <path className="stroke-input" d="M28 38.5c0 1.5 1 2 2 2h8c1 0 2-.5 2-2" />
  </svg>
);

const SerialNumbers = () => (
  <Collapsible className="border-t" defaultOpen>
    <CollapsibleTrigger className="group flex h-11 w-full cursor-pointer items-center justify-between gap-4 rounded-xl px-4 text-start font-medium text-sm outline-none focus-visible:ring-2 focus-visible:ring-ring">
      <span>
        <span className="group-data-panel-open:hidden">Show</span>
        <span className="hidden group-data-panel-open:inline">Hide</span> serial numbers
      </span>
      <ChevronDownIcon
        aria-hidden="true"
        className="size-4 shrink-0 text-muted-foreground transition-transform duration-200 group-data-panel-open:rotate-180 motion-reduce:transition-none"
      />
    </CollapsibleTrigger>
    <CollapsiblePanel>
      <ul className="px-4 pb-2 text-sm">
        {laptops.map(({ serial, bars }) => (
          <li className="flex h-10 items-center justify-between gap-4" key={serial}>
            <span className="tabular-nums">{serial}</span>
            <svg
              aria-hidden="true"
              className="h-4 w-14 shrink-0 stroke-foreground"
              viewBox="0 0 56 16"
            >
              <path d={bars} strokeWidth="1.5" />
            </svg>
          </li>
        ))}
      </ul>
    </CollapsiblePanel>
  </Collapsible>
);

export function Collapsible9() {
  return (
    <Frame className="w-full max-w-82">
      <FrameHeader className="h-12 flex-row items-center justify-between px-4 py-0">
        <FrameTitle>Arrived today</FrameTitle>
        <p className="text-muted-foreground text-sm">Dublin</p>
      </FrameHeader>
      <FramePanel className="p-0">
        <div
          aria-hidden="true"
          className="m-1 flex h-32 items-center justify-center gap-3.5 rounded-[10px] bg-muted/72 px-3"
        >
          {laptops.map(({ serial }) => (
            <LaptopDrawing key={serial} />
          ))}
        </div>
        <div className="flex flex-col gap-0.5 px-4 pt-3 pb-3.5">
          <p className="font-semibold text-base leading-5">{laptops.length} laptops received</p>
          <p className="text-muted-foreground text-sm leading-5">Laptop, 14 inch</p>
        </div>
        <SerialNumbers />
      </FramePanel>
    </Frame>
  );
}
