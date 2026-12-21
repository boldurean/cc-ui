'use client';

import {
  Frame,
  FrameFooter,
  FrameHeader,
  FramePanel,
  FrameTitle,
} from '@/registry/default/ui/frame';
import {
  Tooltip,
  TooltipCreateHandle,
  TooltipPopup,
  TooltipProvider,
  TooltipTrigger,
} from '@/registry/default/ui/tooltip';

const height = 42;

const kinds = [
  { id: 'servers', name: 'Servers', color: 'bg-primary group-hover/part:bg-primary/80' },
  {
    id: 'switches',
    name: 'Switches',
    color: 'bg-cobalt-300 group-hover/part:bg-cobalt-500 dark:bg-cobalt-400',
  },
  { id: 'free', name: 'Free', color: 'bg-foreground/10 group-hover/part:bg-foreground/20' },
] as const;

const racks = [
  { name: 'A1', servers: 28, switches: 6 },
  { name: 'A2', servers: 20, switches: 4 },
  { name: 'A3', servers: 36, switches: 4 },
  { name: 'A4', servers: 24, switches: 2 },
  { name: 'A5', servers: 30, switches: 2 },
].map((rack) => ({ ...rack, free: height - rack.servers - rack.switches }));

const free = racks.reduce((sum, rack) => sum + rack.free, 0);

type Rack = (typeof racks)[number];
type Part = { name: string; units: number };

// One tooltip for all bars: it slides from part to part instead of closing.
const partTooltip = TooltipCreateHandle<Part>();

const Bar = ({ rack }: { rack: Rack }) => (
  <div className="flex gap-0.5 @md:flex-1 @max-md:order-last @max-md:w-full">
    {kinds.map(({ color, id, name }) => (
      <TooltipTrigger
        aria-label={`${rack.name}: ${name} ${rack[id]}U`}
        className="group/part relative flex h-6 min-w-0 cursor-default items-center outline-none focus-visible:z-10"
        handle={partTooltip}
        key={id}
        payload={{ name, units: rack[id] }}
        style={{ flex: `${rack[id]} 0 0%` }}
      >
        <span
          className={`h-3 w-full rounded-[3px] ring-ring ring-offset-1 ring-offset-background group-focus-visible/part:ring-2 ${color}`}
        />
      </TooltipTrigger>
    ))}
  </div>
);

const RackRow = ({ rack }: { rack: Rack }) => (
  <li className="flex flex-wrap items-center gap-x-4 gap-y-1 border-t px-4 py-3.5 text-sm first:border-t-0">
    <p className="w-12 font-medium @max-md:flex-1">{rack.name}</p>
    <Bar rack={rack} />
    <p className="shrink-0 text-right tabular-nums @md:w-19">
      {height - rack.free} of {height}U
    </p>
  </li>
);

const Legend = () => (
  <ul className="flex flex-wrap gap-x-4 gap-y-1">
    {kinds.map(({ color, id, name }) => (
      <li className="flex items-center gap-2" key={id}>
        <span aria-hidden="true" className={`size-2 rounded-full ${color}`} />
        {name}
      </li>
    ))}
  </ul>
);

export function Tooltip13() {
  return (
    <TooltipProvider>
      <Frame className="@container w-full max-w-2xl">
        <FrameHeader className="h-12 flex-row items-center justify-between px-4 py-0">
          <FrameTitle>Rack space, Hall 1</FrameTitle>
          <p className="text-muted-foreground text-sm">{racks.length} racks</p>
        </FrameHeader>
        <FramePanel className="overflow-hidden p-0">
          <ul aria-label="Space used in each rack">
            {racks.map((rack) => (
              <RackRow key={rack.name} rack={rack} />
            ))}
          </ul>
        </FramePanel>
        <FrameFooter className="flex flex-wrap items-center justify-between gap-x-4 gap-y-1 px-4 py-3 text-muted-foreground text-sm">
          <Legend />
          <p className="tabular-nums">{free}U free</p>
        </FrameFooter>
      </Frame>
      <Tooltip handle={partTooltip}>
        {({ payload }) => (
          <TooltipPopup sideOffset={0}>
            {payload !== undefined && (
              <span className="flex gap-1.5 tabular-nums">
                {payload.name} <span className="text-muted-foreground">{payload.units}U</span>
              </span>
            )}
          </TooltipPopup>
        )}
      </Tooltip>
    </TooltipProvider>
  );
}
