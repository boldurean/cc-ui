'use client';

import { ChevronLeftIcon } from 'lucide-react';
import { useState } from 'react';
import { Button } from '@/registry/default/ui/button';
import { Slider } from '@/registry/default/ui/slider';

const firstCount = [
  { name: 'B1', part: 'Power cable set', boxes: 12 },
  { name: 'B2', part: 'Rail kit, 1U', boxes: 7 },
  { name: 'B3', part: 'Patch cable, 3 m', boxes: 9 },
  { name: 'B4', part: 'Fiber cable, 3 m', boxes: 6 },
  { name: 'B5', part: 'Cage nuts, 100', boxes: 14 },
  { name: 'B6', part: 'Docking station', boxes: 4 },
  { name: 'B7', part: 'SSD, 960 GB', boxes: 11 },
  { name: 'B8', part: 'Rail kit, 2U', boxes: 8 },
  { name: 'B9', part: 'Fiber cable, 1 m', boxes: 13 },
];

// Three boards with five boxes each. The lowest board fills up first, from the left.
const boards = [
  { name: 'top', places: [10, 11, 12, 13, 14] },
  { name: 'middle', places: [5, 6, 7, 8, 9] },
  { name: 'bottom', places: [0, 1, 2, 3, 4] },
];
const room = boards.flatMap(({ places }) => places).length;

const ShelfDrawing = ({ boxes }: { boxes: number }) => (
  <div aria-hidden="true" className="mt-3.5 flex flex-col gap-2.5">
    {boards.map(({ name, places }) => (
      <div key={name}>
        <div className="flex gap-1.5 px-2.5">
          {places.map((place) => (
            <span
              className={`h-9 flex-1 rounded-t-sm border border-b-0 border-foreground/24 ${place < boxes ? 'bg-foreground/14' : 'border-dashed'}`}
              key={place}
            />
          ))}
        </div>
        <div className="h-1.25 rounded-xs bg-muted-foreground/72" />
      </div>
    ))}
  </div>
);

type HeadProps = { name: string; position: number; total: number; onBack: () => void };

const Head = ({ name, position, total, onBack }: HeadProps) => (
  <div className="grid h-9 grid-cols-[1fr_auto_1fr] items-center">
    <Button
      aria-label="Previous shelf"
      className="-ms-2"
      disabled={position === 1}
      onClick={onBack}
      size="icon"
      variant="ghost"
    >
      <ChevronLeftIcon aria-hidden="true" />
    </Button>
    <p className="font-semibold text-base leading-6">Shelf {name}</p>
    <p className="text-right text-muted-foreground text-xs tabular-nums">
      <span aria-hidden="true">
        {position}/{total}
      </span>
      <span className="sr-only">
        {position} of {total} shelves
      </span>
    </p>
  </div>
);

export function Slider39() {
  const [shelves, setShelves] = useState(firstCount);
  const [position, setPosition] = useState(3);
  const { name = '', part = '', boxes = 0 } = shelves.at(position - 1) ?? {};
  const isLast = position === shelves.length;

  const count = (next: number) =>
    setShelves(shelves.map((shelf) => (shelf.name === name ? { ...shelf, boxes: next } : shelf)));

  return (
    <div className="w-full max-w-78 rounded-4xl border bg-background p-4">
      <Head
        name={name}
        onBack={() => setPosition(position - 1)}
        position={position}
        total={shelves.length}
      />
      <ShelfDrawing boxes={boxes} />
      <div aria-live="polite" className="py-9 text-center">
        <p className="font-bold text-2xl leading-8 tabular-nums tracking-tight">
          {/* Room for two digits, so the words stay in place while people drag. */}
          <span className="inline-block min-w-[2ch] text-right">{boxes}</span> of {room} boxes
        </p>
        <p className="text-base text-muted-foreground leading-6">{part}</p>
      </div>
      <Slider
        className="**:data-[slot=slider-control]:min-w-0!"
        getAriaLabel={() => `Boxes on shelf ${name}`}
        getAriaValueText={(_, value) => `${value} of ${room} boxes`}
        largeStep={5}
        max={room}
        onValueChange={(value) => count(Number(value))}
        value={boxes}
      />
      <p className="mt-2 mb-5 flex justify-between text-muted-foreground text-xs leading-4">
        <span>Empty</span>
        <span>Full</span>
      </p>
      <Button
        className="w-full"
        onClick={() => setPosition(isLast ? position : position + 1)}
        size="xl"
      >
        {isLast ? 'Send the count' : 'Next shelf'}
      </Button>
    </div>
  );
}
