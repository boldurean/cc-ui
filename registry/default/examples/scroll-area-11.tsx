'use client';

import { useEffect, useRef, useState } from 'react';
import { Button } from '@/registry/default/ui/button';
import { Checkbox } from '@/registry/default/ui/checkbox';
import {
  Frame,
  FrameFooter,
  FrameHeader,
  FramePanel,
  FrameTitle,
} from '@/registry/default/ui/frame';
import { Label } from '@/registry/default/ui/label';
import { ScrollArea } from '@/registry/default/ui/scroll-area';

const parts = [
  { name: 'Cage nuts, 100', shelf: 'Shelf B1', pieces: 1 },
  { name: 'Rail kit, 1U', shelf: 'Shelf B2', pieces: 2 },
  { name: 'Patch cable, 3 m', shelf: 'Shelf B3', pieces: 6 },
  { name: 'Power cable set', shelf: 'Shelf B3', pieces: 3 },
  { name: 'Fiber cable, 3 m', shelf: 'Shelf B4', pieces: 6 },
  { name: 'SSD, 960 GB', shelf: 'Shelf B6', pieces: 8 },
  { name: 'Blank panel, 1U', shelf: 'Shelf B7', pieces: 4 },
];

type Part = (typeof parts)[number];
type RowProps = Part & { picked: boolean; onPick: (picked: boolean) => void };

const piecesIn = (list: Part[]) => list.reduce((sum, { pieces }) => sum + pieces, 0);

const PartRow = ({ name, shelf, pieces, picked, onPick }: RowProps) => (
  <li className="border-t first:border-t-0">
    <Label className="flex cursor-pointer gap-3 px-4 py-2 hover:bg-accent/50">
      <Checkbox checked={picked} onCheckedChange={onPick} />
      <span className="min-w-0 flex-1">
        <span className="block text-sm leading-5">{name}</span>
        <span className="block font-normal text-muted-foreground text-xs leading-4">{shelf}</span>
      </span>
      <span className="text-sm tabular-nums">× {pieces}</span>
    </Label>
  </li>
);

export function ScrollArea11() {
  const viewport = useRef<HTMLDivElement>(null);
  const [picked, setPicked] = useState(parts.slice(0, 4).map(({ name }) => name));
  const done = piecesIn(parts.filter(({ name }) => picked.includes(name)));

  // Opens half a row down, so both edges show that the list goes on.
  useEffect(() => {
    viewport.current?.scrollTo({ top: 26 });
  }, []);

  return (
    <Frame className="w-full max-w-82">
      <FrameHeader className="h-12 flex-row items-center justify-between gap-3 px-4 py-0">
        <FrameTitle>Pick list</FrameTitle>
        <p className="text-muted-foreground text-sm">Rack B4</p>
      </FrameHeader>
      <FramePanel className="p-0">
        <ScrollArea
          className="h-68 rounded-[calc(var(--radius-xl)-1px)]"
          scrollFade
          viewportProps={{ ref: viewport }}
        >
          <ul aria-label="Pick list">
            {parts.map((part) => (
              <PartRow
                key={part.name}
                {...part}
                onPick={(add) =>
                  setPicked(
                    add ? [...picked, part.name] : picked.filter((name) => name !== part.name)
                  )
                }
                picked={picked.includes(part.name)}
              />
            ))}
          </ul>
        </ScrollArea>
      </FramePanel>
      <FrameFooter className="flex items-center justify-between gap-4 ps-4 pe-1 pt-2 pb-1">
        <p aria-live="polite" className="text-muted-foreground text-sm tabular-nums">
          {done} of {piecesIn(parts)} picked
        </p>
        <Button disabled={done === 0}>Confirm picks</Button>
      </FrameFooter>
    </Frame>
  );
}
