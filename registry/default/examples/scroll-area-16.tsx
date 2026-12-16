'use client';

import { ServerIcon } from 'lucide-react';
import { useEffect, useRef, useState } from 'react';
import { Badge } from '@/registry/default/ui/badge';
import { Button } from '@/registry/default/ui/button';
import { Frame, FrameHeader, FramePanel, FrameTitle } from '@/registry/default/ui/frame';
import { RadioGroupPrimitive, RadioPrimitive } from '@/registry/default/ui/radio-group';
import { ScrollArea } from '@/registry/default/ui/scroll-area';

const limit = 27;

const racksIn = (row: string, heat: number[]) =>
  heat.map((degrees, place) => ({ name: `${row}${place + 1}`, degrees }));

const upper = racksIn('A', [22, 23, 25, 38, 26, 23, 22, 24]);
const lower = racksIn('B', [22, 21, 23, 24, 22, 22, 21, 23]);
const racks = [...upper, ...lower];

const cool = {
  rack: 'bg-background data-checked:border-primary data-checked:outline-primary/16',
  heat: 'text-muted-foreground',
  front: 'bg-foreground/24',
  note: `Nothing runs hot, ${limit} °C is the limit`,
  badge: 'secondary',
} as const;
const hot = {
  rack: 'border-destructive/64 bg-destructive/8 data-checked:border-destructive data-checked:outline-destructive/16 dark:bg-destructive/16',
  heat: 'font-semibold text-destructive-foreground',
  front: 'bg-destructive',
  note: `The rack server in unit 12 runs hot, ${limit} °C is the limit`,
  badge: 'error',
} as const;

const toneOf = (degrees: number) => (degrees > limit ? hot : cool);

type Rack = (typeof racks)[number];

const RackTile = ({ name, degrees, side }: Rack & { side: string }) => {
  const tone = toneOf(degrees);

  return (
    <RadioPrimitive.Root
      className={`flex h-20 w-22 cursor-pointer select-none justify-between rounded-lg border p-2 shadow-xs/5 outline-3 outline-transparent transition-[outline-color,border-color] focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-1 focus-visible:ring-offset-background ${side} ${tone.rack}`}
      value={name}
    >
      <span className="text-sm leading-4.5">
        <span className="block font-semibold">{name}</span>
        <span className={`block text-xs leading-4 tabular-nums ${tone.heat}`}>{degrees} °C</span>
      </span>
      <span aria-hidden="true" className={`h-1 rounded-full ${tone.front}`} />
    </RadioPrimitive.Root>
  );
};

// The fronts of both rows face the cold aisle between them.
const RackRow = ({ racks: inRow, side }: { racks: Rack[]; side: string }) => (
  <div className="flex gap-2">
    {inRow.map((rack) => (
      <RackTile key={rack.name} side={side} {...rack} />
    ))}
  </div>
);

const RackPanel = ({ name, degrees }: Rack) => {
  const { note, badge } = toneOf(degrees);

  return (
    <FramePanel className="flex items-center gap-3 px-4 py-3 @max-md:flex-wrap">
      <ServerIcon
        aria-hidden="true"
        className="size-4 shrink-0 text-muted-foreground @max-md:hidden"
      />
      <div aria-live="polite" className="min-w-0 flex-1">
        <p className="font-medium text-sm leading-5">Rack {name}</p>
        <p className="text-muted-foreground text-xs leading-4 @max-md:min-h-8">{note}</p>
      </div>
      <Badge className="tabular-nums" variant={badge}>
        {degrees} °C
      </Badge>
      <Button className="@max-md:w-full" variant="outline">
        Open rack
      </Button>
    </FramePanel>
  );
};

export function ScrollArea16() {
  const plan = useRef<HTMLDivElement>(null);
  const [picked, setPicked] = useState('A4');
  const shown = racks.find(({ name }) => name === picked);

  // Opens with the picked rack in the middle.
  useEffect(() => {
    const viewport = plan.current?.closest('[data-slot=scroll-area-viewport]');
    const rack = plan.current?.querySelector<HTMLElement>('[data-checked]');
    if (!viewport || !rack) return;
    viewport.scrollTo({
      left: rack.offsetLeft + rack.offsetWidth / 2 - viewport.clientWidth / 2,
    });
  }, []);

  return (
    <Frame className="@container w-full max-w-2xl">
      <FrameHeader className="h-12 flex-row items-center justify-between gap-3 px-4 py-0">
        <FrameTitle>Hall 1</FrameTitle>
        <p className="text-muted-foreground text-sm">{racks.length} racks</p>
      </FrameHeader>
      <FramePanel className="p-0">
        <ScrollArea
          className="rounded-[calc(var(--radius-xl)-1px)]"
          overscrollContain
          scrollbarGutter
          scrollFade
        >
          <RadioGroupPrimitive
            aria-label="Rack in Hall 1"
            className="relative flex w-max flex-col gap-4 p-4"
            onValueChange={(name) => setPicked(name as string)}
            ref={plan}
            value={picked}
          >
            <RackRow racks={upper} side="flex-col" />
            <p className="sticky start-1/2 w-fit -translate-x-1/2 text-muted-foreground text-xs">
              Cold aisle
            </p>
            <RackRow racks={lower} side="flex-col-reverse" />
          </RadioGroupPrimitive>
        </ScrollArea>
      </FramePanel>
      {shown && <RackPanel {...shown} />}
    </Frame>
  );
}
