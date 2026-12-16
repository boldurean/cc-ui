'use client';

import { LayoutGridIcon, ListIcon } from 'lucide-react';
import { type ReactNode, useState } from 'react';
import { Frame, FrameHeader, FramePanel, FrameTitle } from '@/registry/default/ui/frame';
import {
  ToggleGroup,
  ToggleGroupItem,
  ToggleGroupSeparator,
} from '@/registry/default/ui/toggle-group';

const parts = [
  {
    name: 'Patch cable, 3 m',
    stock: '340',
    drawing: (
      <>
        <path d="M16 11H44a9 9 0 0 1 0 18H28a6 6 0 0 0 0 5H56" strokeWidth="2" />
        <rect className="fill-background" height="10" rx="2" width="13" x="3" y="6" />
        <rect className="fill-background" height="10" rx="2" width="13" x="56" y="29" />
        <path className="stroke-foreground/24" d="M6 9v4M66 32v4" />
      </>
    ),
  },
  {
    name: 'Fiber cable, 3 m',
    stock: '96',
    drawing: (
      <>
        <circle className="fill-background" cx="30" cy="22" r="19" />
        <circle cx="30" cy="22" r="15.5" />
        <circle className="fill-muted" cx="30" cy="22" r="12" />
        <path d="M30 41H58M42 37H58" />
        <path d="M58 41h8M58 37h8" strokeLinecap="butt" strokeWidth="3" />
      </>
    ),
  },
  {
    name: 'Cage nuts, 100',
    stock: '2,410 packs',
    drawing: (
      <>
        <rect className="fill-background" height="30" rx="4" width="30" x="21" y="7" />
        <path d="M21 15h-5v14h5M51 15h5v14h-5" />
        <rect className="fill-muted" height="18" rx="2" width="18" x="27" y="13" />
        <circle className="fill-background" cx="36" cy="22" r="5" />
      </>
    ),
  },
];

const PartDrawing = ({ children }: { children: ReactNode }) => (
  <svg
    aria-hidden="true"
    className="h-11 w-18 fill-none stroke-muted-foreground/64"
    strokeLinecap="round"
    strokeLinejoin="round"
    strokeWidth="1.25"
    viewBox="0 0 72 44"
  >
    {children}
  </svg>
);

// Both views fill the same height, so nothing below the frame moves when people switch.
const viewHeight = 'h-37 @max-sm:h-46 @max-2xs:h-72';

const Tiles = () => (
  <ul className={`grid grid-cols-3 gap-1 @max-2xs:grid-cols-2 ${viewHeight}`}>
    {parts.map(({ name, stock, drawing }) => (
      <li
        className="flex flex-col rounded-xl border bg-background bg-clip-padding p-1 shadow-xs/5"
        key={name}
      >
        <div className="grid flex-1 place-items-center rounded-lg bg-muted">
          <PartDrawing>{drawing}</PartDrawing>
        </div>
        <div className="px-2 pt-2 pb-1.5 @max-sm:px-1.5">
          <p className="font-medium text-[.8125rem] leading-4.5 @max-sm:min-h-9">{name}</p>
          <p className="text-muted-foreground text-xs leading-4">
            {stock}
            <span className="@max-sm:hidden"> left</span>
          </p>
        </div>
      </li>
    ))}
  </ul>
);

const Rows = () => (
  <FramePanel className={`overflow-hidden p-0 ${viewHeight}`}>
    <ul className="flex h-full flex-col">
      {parts.map(({ name, stock }) => (
        <li
          className="flex flex-1 items-center justify-between gap-4 border-t px-4 text-sm first:border-t-0"
          key={name}
        >
          <span className="font-medium">{name}</span>
          <span className="text-muted-foreground tabular-nums">{stock} left</span>
        </li>
      ))}
    </ul>
  </FramePanel>
);

const views = { list: <Rows />, tiles: <Tiles /> };

type View = keyof typeof views;

export function ToggleGroup19() {
  const [view, setView] = useState<View>('tiles');

  return (
    <Frame className="@container w-full max-w-md">
      <FrameHeader className="h-12 flex-row items-center gap-2 py-0 ps-4 pe-2">
        <FrameTitle>Stock, Leeds</FrameTitle>
        <p className="flex-1 text-muted-foreground text-sm">3 parts</p>
        <ToggleGroup
          aria-label="View"
          // There is always one view, so a second press on it changes nothing.
          onValueChange={([next], details) => (next ? setView(next as View) : details.cancel())}
          value={[view]}
          variant="outline"
        >
          <ToggleGroupItem aria-label="List" value="list">
            <ListIcon aria-hidden="true" />
          </ToggleGroupItem>
          <ToggleGroupSeparator />
          <ToggleGroupItem aria-label="Tiles" value="tiles">
            <LayoutGridIcon aria-hidden="true" />
          </ToggleGroupItem>
        </ToggleGroup>
      </FrameHeader>
      {views[view]}
    </Frame>
  );
}
