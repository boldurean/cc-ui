'use client';

import { useState } from 'react';
import { Button } from '@/registry/default/ui/button';
import { Listbox, ListboxItem, ListboxLabel, ListboxList } from '@/registry/default/ui/listbox';

const sizes = [
  { width: 25, height: 25, use: 'Small parts', text: '' },
  { width: 57, height: 32, use: 'Cables', text: 'PC-204' },
  { width: 62, height: 29, use: 'Laptops', text: 'LT-1903' },
  { width: 89, height: 36, use: 'Shelves', text: 'Shelf B7' },
  { width: 102, height: 59, use: 'Racks and boxes', text: 'Rack B4, Hall 1' },
];

type Size = (typeof sizes)[number];

const nameOf = ({ width, height }: Size) => `${width} × ${height} mm`;

const bars = [
  { x: 0, width: 2 },
  { x: 4, width: 1 },
  { x: 7, width: 3 },
  { x: 12, width: 1 },
  { x: 15, width: 2 },
  { x: 20, width: 1 },
  { x: 23, width: 1 },
  { x: 26, width: 3 },
  { x: 31, width: 2 },
  { x: 35, width: 1 },
  { x: 39, width: 1 },
  { x: 42, width: 2 },
  { x: 46, width: 3 },
  { x: 51, width: 1 },
  { x: 54, width: 1 },
  { x: 57, width: 2 },
  { x: 62, width: 1 },
  { x: 65, width: 3 },
  { x: 70, width: 1 },
  { x: 73, width: 2 },
  { x: 78, width: 1 },
  { x: 81, width: 2 },
];

// A narrow label shows only the first bars.
const Barcode = () => (
  <svg
    className="max-h-5.5 min-h-0 w-full flex-1 fill-foreground"
    preserveAspectRatio="xMinYMid slice"
    viewBox="0 0 83 22"
  >
    {bars.map(({ x, width }) => (
      <rect height="22" key={x} width={width} x={x} y="0" />
    ))}
  </svg>
);

// One pixel is one millimeter, so all sizes keep their true proportions.
const LabelDrawing = ({ size }: { size: Size }) => {
  const { width, height, text } = size;

  return (
    <div
      aria-hidden="true"
      className="flex h-24 w-32 shrink-0 flex-col items-center justify-center gap-1.5"
    >
      <div className="flex items-center gap-1.5 ps-3">
        <div
          className="flex shrink-0 flex-col justify-between gap-0.5 overflow-hidden rounded-[.1875rem] border border-foreground/18 bg-background p-1"
          style={{ width, height }}
        >
          {text !== '' && (
            <span className="whitespace-nowrap font-semibold text-[.625rem] leading-3">{text}</span>
          )}
          <Barcode />
        </div>
        <span
          className="flex w-1.5 flex-col items-center border-muted-foreground/64 border-y"
          style={{ height }}
        >
          <span className="w-px flex-1 bg-muted-foreground/64" />
        </span>
      </div>
      <span
        className="flex h-1.5 items-center border-muted-foreground/64 border-x"
        style={{ width }}
      >
        <span className="h-px flex-1 bg-muted-foreground/64" />
      </span>
      <span className="text-muted-foreground text-xs tabular-nums leading-4">{nameOf(size)}</span>
    </div>
  );
};

export function Listbox13() {
  const [picked, setPicked] = useState<string | null>('102 × 59 mm');
  const size = sizes.find((one) => nameOf(one) === picked);

  return (
    <div className="@container w-full max-w-82">
      <Listbox activateOnFocus onValueChange={setPicked} value={picked}>
        <ListboxLabel>Label size</ListboxLabel>
        <div className="flex items-center gap-4 @max-xs:flex-col">
          <ListboxList className="flex-1 @max-xs:flex-none">
            {sizes.map((one) => (
              <ListboxItem key={nameOf(one)} label={nameOf(one)} value={nameOf(one)}>
                <span className="block tabular-nums">{nameOf(one)}</span>
                <span className="block text-muted-foreground text-xs">{one.use}</span>
              </ListboxItem>
            ))}
          </ListboxList>
          {size !== undefined && <LabelDrawing size={size} />}
        </div>
      </Listbox>
      <div className="mt-4 flex items-center justify-between gap-3">
        <p className="text-muted-foreground text-xs">About a quarter of the real size</p>
        <Button disabled={size === undefined}>Print label</Button>
      </div>
    </div>
  );
}
