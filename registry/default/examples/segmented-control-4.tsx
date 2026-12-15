'use client';

import { LayoutGridIcon, ListIcon } from 'lucide-react';
import type { ReactNode } from 'react';
import { useState } from 'react';
import { Frame, FrameHeader, FramePanel, FrameTitle } from '@/registry/default/ui/frame';
import { RadioGroupPrimitive, RadioPrimitive } from '@/registry/default/ui/radio-group';
import { SegmentedControl, SegmentedControlItem } from '@/registry/default/ui/segmented-control';

type DrawingProps = { className: string };

const Drawing = ({ className, children }: DrawingProps & { children: ReactNode }) => (
  <svg
    aria-hidden="true"
    className={`fill-background stroke-muted-foreground ${className}`}
    strokeLinecap="round"
    strokeLinejoin="round"
    strokeWidth="1.5"
    viewBox="0 0 112 40"
  >
    {children}
  </svg>
);

const PatchCable = ({ className }: DrawingProps) => (
  <Drawing className={className}>
    <path className="fill-none" d="M52 34h22" />
    <circle className="fill-muted" cx="44" cy="19" r="15" />
    <circle className="fill-none" cx="44" cy="19" r="12" strokeWidth="1" />
    <circle cx="44" cy="19" r="9" />
    <path d="M40.5 2h7v10h-7zM74 29h16v10H74z" />
    <path className="fill-none" d="M77 29v-3h8M86 32h4M86 34h4M86 36h4" strokeWidth="1" />
  </Drawing>
);

const Ssd = ({ className }: DrawingProps) => (
  <Drawing className={className}>
    <rect className="fill-muted" height="36" rx="4" width="56" x="28" y="2" />
    <g strokeWidth="1">
      <rect height="22" rx="2" width="28" x="39" y="9" />
      <path className="fill-none" d="M44 16h18M44 20h18M44 24h10" />
      <path d="M84 9h-6v7h6M84 20h-6v11h6" />
      <circle cx="33.5" cy="7.5" r="1.5" />
      <circle cx="33.5" cy="32.5" r="1.5" />
    </g>
  </Drawing>
);

const PowerCable = ({ className }: DrawingProps) => (
  <Drawing className={className}>
    <path
      className="fill-none"
      d="M36 14c18 0 10 19 21 19s3-19 19-19M21 10h-7M21 18h-7"
      strokeWidth="2"
    />
    <path className="fill-muted" d="M21 5h9l6 4v10l-6 4h-9zM76 8h14v12H76z" />
    <path d="M90 6h8v16h-8z" />
  </Drawing>
);

const RailKit = ({ className }: DrawingProps) => (
  <Drawing className={className}>
    <path className="fill-muted" d="M9 6h94v8H9zM9 26h94v8H9z" />
    <path d="M4 3h5v14H4zM103 3h5v14h-5zM4 23h5v14H4zM103 23h5v14h-5z" />
    <path
      className="fill-none"
      d="M22 10h6M40 10h6M66 10h6M84 10h6M22 30h6M40 30h6M66 30h6M84 30h6"
    />
  </Drawing>
);

const parts = [
  { name: 'Patch cable', stock: 340, Picture: PatchCable },
  { name: 'SSD, 960 GB', stock: 18, Picture: Ssd },
  { name: 'Power cable set', stock: 40, Picture: PowerCable },
  { name: 'Rail kit, 2U', stock: 12, Picture: RailKit },
];

const Stock = ({ children }: { children: number }) => (
  <p className="text-muted-foreground tabular-nums">
    {children}
    <span className="sr-only"> in stock</span>
  </p>
);

const Tiles = () => (
  <ul aria-label="Parts" className="grid grid-cols-2 gap-1">
    {parts.map(({ name, stock, Picture }) => (
      <li className="grid" key={name}>
        <FramePanel className="flex flex-col p-0">
          <Picture className="mx-auto my-3.5 h-10" />
          <div className="flex justify-between gap-x-2 px-4 pb-3 text-sm leading-5 @max-xs:flex-col @max-xs:px-3">
            <p className="font-medium">{name}</p>
            <Stock>{stock}</Stock>
          </div>
        </FramePanel>
      </li>
    ))}
  </ul>
);

const Rows = () => (
  <FramePanel className="overflow-hidden p-0">
    <ul aria-label="Parts">
      {parts.map(({ name, stock, Picture }) => (
        <li
          className="flex items-center gap-3 border-t py-3 ps-3 pe-4 text-sm leading-5 first:border-t-0"
          key={name}
        >
          <Picture className="h-5 shrink-0" />
          <p className="flex-1 font-medium">{name}</p>
          <Stock>{stock}</Stock>
        </li>
      ))}
    </ul>
  </FramePanel>
);

const views = {
  list: { name: 'List', Icon: ListIcon, Parts: Rows },
  tiles: { name: 'Tiles', Icon: LayoutGridIcon, Parts: Tiles },
};

type View = keyof typeof views;

export function SegmentedControl4() {
  const [view, setView] = useState<View>('tiles');
  const { Parts } = views[view];

  return (
    <Frame className="@container w-full max-w-82">
      <FrameHeader className="h-12 flex-row items-center justify-between py-0 ps-4 pe-2">
        <FrameTitle>Parts you use most</FrameTitle>
        <SegmentedControl
          aria-label="View"
          render={
            <RadioGroupPrimitive onValueChange={(value) => setView(value as View)} value={view} />
          }
          size="sm"
        >
          {Object.entries(views).map(([id, { name, Icon }]) => (
            <SegmentedControlItem
              aria-label={name}
              key={id}
              render={<RadioPrimitive.Root value={id} />}
            >
              <Icon aria-hidden="true" />
            </SegmentedControlItem>
          ))}
        </SegmentedControl>
      </FrameHeader>
      <div className="min-h-52">
        <Parts />
      </div>
    </Frame>
  );
}
