'use client';

import { Fragment, useId, useState } from 'react';
import { Button } from '@/registry/default/ui/button';
import { Frame, FrameHeader, FramePanel, FrameTitle } from '@/registry/default/ui/frame';
import {
  ToggleGroup,
  ToggleGroupItem,
  ToggleGroupSeparator,
} from '@/registry/default/ui/toggle-group';

// Top and height are the place of the rails on the drawing.
const kits = {
  '1U': { number: 'RK-300', stock: 0, price: '€12.50', top: 40.5, height: 19 },
  '2U': { number: 'RK-220', stock: 12, price: '€5.00', top: 30.5, height: 39 },
  '4U': { number: 'RK-440', stock: 6, price: '€24.00', top: 10.5, height: 79 },
};

type Size = keyof typeof kits;

const posts = [20.5, 163.5];
const bolts = [28.5, 171.5];
const holes = [8, 18, 28, 38, 48, 58, 68, 78, 88];

const RailDrawing = ({ size }: { size: Size }) => {
  const { top, height } = kits[size];

  return (
    <svg aria-hidden="true" className="h-20 w-40" viewBox="0 0 200 100">
      {posts.map((left) => (
        <g key={left}>
          <rect
            className="fill-background stroke-muted-foreground/64"
            height="99"
            rx="2"
            width="16"
            x={left}
            y="0.5"
          />
          {holes.map((y) => (
            <rect
              className="fill-foreground/16"
              height="4"
              key={y}
              rx="1"
              width="4"
              x={left + 6}
              y={y}
            />
          ))}
        </g>
      ))}
      <path
        className="fill-none stroke-foreground/24"
        d="M37 10H163M37 90H163"
        strokeDasharray="3 4"
      />
      <g strokeWidth="1.25">
        <rect className="fill-background" height={height} rx="3" width="159" x="20.5" y={top} />
        <rect
          className="fill-primary/10 stroke-primary"
          height={height}
          rx="3"
          width="159"
          x="20.5"
          y={top}
        />
      </g>
      {bolts.flatMap((x) =>
        [top + 9.5, top + height - 9.5].map((y) => (
          <circle className="fill-primary" cx={x} cy={y} key={`${x}-${y}`} r="2" />
        ))
      )}
    </svg>
  );
};

type SizePickerProps = { size: Size; note: string; onPick: (size: Size) => void };

const SizePicker = ({ size, note, onPick }: SizePickerProps) => (
  <ToggleGroup
    aria-label="Size"
    className="w-full"
    // A kit always has a size, so a second press on the same one changes nothing.
    onValueChange={([next], details) => (next ? onPick(next as Size) : details.cancel())}
    value={[size]}
    variant="outline"
  >
    {Object.entries(kits).map(([id, { stock }], place) => (
      <Fragment key={id}>
        {place > 0 && <ToggleGroupSeparator />}
        <ToggleGroupItem
          aria-describedby={stock === 0 ? note : undefined}
          className="flex-1"
          disabled={stock === 0}
          value={id}
        >
          {id}
        </ToggleGroupItem>
      </Fragment>
    ))}
  </ToggleGroup>
);

export function ToggleGroup15() {
  const note = useId();
  const [size, setSize] = useState<Size>('2U');
  const [ordered, setOrdered] = useState<Size[]>([]);
  const { number, stock, price } = kits[size];
  const isOrdered = ordered.includes(size);
  const changeOrder = () =>
    setOrdered(isOrdered ? ordered.filter((other) => other !== size) : [...ordered, size]);

  return (
    <Frame className="w-full max-w-82">
      <FrameHeader className="h-12 flex-row items-center justify-between px-4 py-0">
        <FrameTitle>Rail kit</FrameTitle>
        <p className="text-muted-foreground text-sm">Hartmann</p>
      </FrameHeader>
      <FramePanel className="p-1">
        <div className="grid h-26 place-items-center rounded-lg bg-muted">
          <RailDrawing size={size} />
        </div>
        <div className="p-3">
          <SizePicker note={note} onPick={setSize} size={size} />
          <p className="pt-1.5 text-muted-foreground text-xs" id={note}>
            1U is back on Friday
          </p>
          <div aria-live="polite" className="flex items-center justify-between gap-4 py-2.5">
            <div>
              <p className="font-medium text-sm leading-5">{number}</p>
              <p className="text-muted-foreground text-xs leading-4">
                {isOrdered ? '1 in your order' : `${stock} in stock`}
              </p>
            </div>
            <p className="font-semibold text-lg tabular-nums">{price}</p>
          </div>
          <Button
            className="w-full"
            onClick={changeOrder}
            variant={isOrdered ? 'outline' : 'default'}
          >
            {isOrdered ? 'Remove from order' : 'Add to order'}
          </Button>
        </div>
      </FramePanel>
    </Frame>
  );
}
