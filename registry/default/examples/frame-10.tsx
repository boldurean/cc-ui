'use client';

import { EllipsisIcon, PrinterIcon } from 'lucide-react';
import { useState } from 'react';
import { Button } from '@/registry/default/ui/button';
import { Checkbox } from '@/registry/default/ui/checkbox';
import {
  Frame,
  FrameFooter,
  FrameHeader,
  FramePanel,
  FrameTitle,
} from '@/registry/default/ui/frame';
import { Menu, MenuItem, MenuPopup, MenuSeparator, MenuTrigger } from '@/registry/default/ui/menu';

const firstBoxes = [
  { id: '1041', inside: '20 packs of cage nuts', weight: 18 },
  { id: '1042', inside: '12 docking stations', weight: 12 },
  { id: '1043', inside: '16 power cable sets', weight: 9 },
  { id: '1044', inside: '4 rail kits, 2U', weight: 14 },
  { id: '1045', inside: '40 patch cables, 3 m', weight: 8 },
];

type Box = (typeof firstBoxes)[number];
type BoxRowProps = { box: Box; picked: boolean; onPick: (picked: boolean) => void };

const Count = ({ picked, all }: { picked: number; all: number }) => {
  const word = all === 1 ? 'box' : 'boxes';
  if (picked === 0) return `${all} ${word}`;

  return (
    <>
      {picked} of {all}
      <span className="@max-sm:sr-only"> {word}</span>
    </>
  );
};

const BoxRow = ({ box: { id, inside, weight }, picked, onPick }: BoxRowProps) => (
  <li className="border-t first:border-t-0">
    <label className="flex cursor-pointer items-center gap-3 px-4 py-1.75 has-data-checked:bg-primary/6">
      <Checkbox checked={picked} onCheckedChange={onPick} />
      <span className="min-w-0 flex-1">
        <span className="block font-medium text-sm leading-5">Box {id}</span>
        <span className="block text-muted-foreground text-xs leading-4">{inside}</span>
      </span>
      <span className="text-muted-foreground text-sm tabular-nums">{weight} kg</span>
    </label>
  </li>
);

type ActionsProps = { disabled: boolean; onInvert: () => void; onRemove: () => void };

const Actions = ({ disabled, onInvert, onRemove }: ActionsProps) => (
  <div className="flex gap-1.5">
    <Button
      aria-label="Print labels"
      className="@max-sm:gap-0"
      disabled={disabled}
      icon={<PrinterIcon aria-hidden="true" />}
      size="sm"
      variant="outline"
    >
      <span className="@max-sm:hidden">Print labels</span>
    </Button>
    <Button disabled={disabled} size="sm" variant="outline">
      Move
    </Button>
    <Menu>
      <MenuTrigger
        render={<Button aria-label="More for these boxes" size="icon-sm" variant="ghost" />}
      >
        <EllipsisIcon aria-hidden="true" />
      </MenuTrigger>
      <MenuPopup align="end">
        <MenuItem onClick={onInvert}>Pick the others</MenuItem>
        <MenuSeparator />
        <MenuItem disabled={disabled} onClick={onRemove} variant="destructive">
          Take off the list
        </MenuItem>
      </MenuPopup>
    </Menu>
  </div>
);

export function Frame10() {
  const [boxes, setBoxes] = useState(firstBoxes);
  const [picked, setPicked] = useState(['1042', '1043']);
  const others = boxes.filter(({ id }) => !picked.includes(id));
  const remove = () => {
    setBoxes(others);
    setPicked([]);
  };

  return (
    <Frame className="@container w-full max-w-md">
      <FrameHeader className="h-12 flex-row items-center gap-3 ps-4 pe-2 py-0 @max-sm:gap-2">
        <Checkbox
          aria-label="Pick all boxes"
          checked={boxes.length > 0 && others.length === 0}
          disabled={boxes.length === 0}
          indeterminate={picked.length > 0 && others.length > 0}
          onCheckedChange={(all) => setPicked(all ? boxes.map(({ id }) => id) : [])}
        />
        <FrameTitle aria-live="polite" className="flex-1 tabular-nums">
          <Count all={boxes.length} picked={picked.length} />
        </FrameTitle>
        <Actions
          disabled={picked.length === 0}
          onInvert={() => setPicked(others.map(({ id }) => id))}
          onRemove={remove}
        />
      </FrameHeader>
      <FramePanel className="overflow-hidden p-0">
        <ul>
          {boxes.map((box) => (
            <BoxRow
              box={box}
              key={box.id}
              onPick={(add) =>
                setPicked(add ? [...picked, box.id] : picked.filter((id) => id !== box.id))
              }
              picked={picked.includes(box.id)}
            />
          ))}
        </ul>
        {boxes.length === 0 && (
          <p className="px-4 py-8 text-center text-muted-foreground text-sm">
            No boxes left to send
          </p>
        )}
      </FramePanel>
      <FrameFooter className="flex justify-between gap-4 px-4 py-3 text-muted-foreground text-sm">
        <p>All go to Dublin</p>
        <p className="tabular-nums">{boxes.reduce((sum, { weight }) => sum + weight, 0)} kg</p>
      </FrameFooter>
    </Frame>
  );
}
