'use client';

import { ServerIcon } from 'lucide-react';
import { type KeyboardEvent, type MouseEvent, useState } from 'react';
import {
  Frame,
  FrameFooter,
  FrameHeader,
  FramePanel,
  FrameTitle,
} from '@/registry/default/ui/frame';
import { Kbd } from '@/registry/default/ui/kbd';
import {
  Pagination,
  PaginationContent,
  PaginationItem,
  PaginationNext,
  PaginationPrevious,
} from '@/registry/default/ui/pagination';

const racks = [
  { place: 'Cork, Rack A1', names: ['SR-110', 'SW-480', 'FW-100'] },
  { place: 'Cork, Rack A2', names: ['SR-220', 'SR-440'] },
  { place: 'Dublin, Rack C4', names: ['SR-220', 'SR-110'] },
  { place: 'Dublin, Rack B4', names: ['SW-480'] },
  { place: 'Dublin, Rack A1', names: ['FW-100'] },
  { place: 'Leeds, Rack D2', names: ['SR-440', 'SR-110', 'SW-480', 'DS-110'] },
  { place: 'Leeds, Rack D1', names: ['FW-100', 'SR-220'] },
  { place: 'Cork, Rack A3', names: ['SW-480', 'DS-110', 'SR-110'] },
  { place: 'Cork, Rack B1', names: ['SR-440', 'SR-220'] },
  { place: 'Dublin, Rack C1', names: ['SR-110', 'SR-440', 'SW-480', 'FW-100'] },
  { place: 'Dublin, Rack C2', names: ['DS-110', 'SR-220', 'SR-110'] },
  { place: 'Galway, Rack A1', names: ['FW-100', 'SW-480', 'SR-220'] },
  { place: 'Galway, Rack A2', names: ['SR-110', 'DS-110'] },
  { place: 'Leeds, Rack C1', names: ['SR-220', 'SR-440', 'SR-110'] },
  { place: 'Leeds, Rack C2', names: ['SW-480', 'SR-110', 'DS-110'] },
  { place: 'Limerick, Rack A1', names: ['FW-100', 'SW-480', 'SR-110', 'SR-220'] },
  { place: 'Limerick, Rack A2', names: ['DS-110', 'SR-440', 'SR-110'] },
];

const devices = racks.flatMap(({ place, names }) => names.map((name) => ({ name, place })));

type Device = (typeof devices)[number];

const pageSize = 5;
const lastPage = Math.ceil(devices.length / pageSize);

const steps: Partial<Record<string, number>> = { j: 1, k: -1 };

const Devices = ({ rows }: { rows: Device[] }) => (
  <ul aria-label="Devices" className="text-sm">
    {rows.map(({ name, place }) => (
      <li
        className="flex h-12 items-center gap-3 border-t px-4 first:border-t-0"
        key={`${place}, ${name}`}
      >
        <ServerIcon aria-hidden="true" className="size-4 shrink-0 text-muted-foreground" />
        <p className="flex-1 font-medium">{name}</p>
        <p className="text-muted-foreground">{place}</p>
      </li>
    ))}
  </ul>
);

const endClassName = 'aria-disabled:pointer-events-none aria-disabled:opacity-64 sm:px-2';

type PagerProps = { page: number; onTurn: (page: number) => void };

const Pager = ({ page, onTurn }: PagerProps) => {
  const linkTo = (target: number) => ({
    className: endClassName,
    href: `?page=${Math.min(Math.max(target, 1), lastPage)}`,
    onClick: (event: MouseEvent) => {
      event.preventDefault();
      onTurn(target);
    },
  });

  return (
    <Pagination aria-label="Pages of devices">
      <PaginationContent className="w-full justify-between">
        <PaginationItem className="flex items-center gap-1">
          <PaginationPrevious
            {...linkTo(page - 1)}
            aria-disabled={page === 1}
            aria-keyshortcuts="K"
          />
          <Kbd aria-hidden="true" className="bg-foreground/8">
            K
          </Kbd>
        </PaginationItem>
        <PaginationItem className="flex items-center gap-1">
          <Kbd aria-hidden="true" className="bg-foreground/8">
            J
          </Kbd>
          <PaginationNext
            {...linkTo(page + 1)}
            aria-disabled={page === lastPage}
            aria-keyshortcuts="J"
          />
        </PaginationItem>
      </PaginationContent>
    </Pagination>
  );
};

export function Pagination13() {
  const [page, setPage] = useState(2);
  const first = (page - 1) * pageSize;
  const rows = devices.slice(first, first + pageSize);

  const turnTo = (target: number) => setPage(Math.min(Math.max(target, 1), lastPage));
  const handleKeyDown = ({ altKey, ctrlKey, key, metaKey }: KeyboardEvent) => {
    if (altKey || ctrlKey || metaKey) return;
    turnTo(page + (steps[key.toLowerCase()] ?? 0));
  };

  // A press anywhere in the frame gives it the focus, and from then on it hears the keys.
  return (
    <Frame className="w-full max-w-82 outline-none" onKeyDown={handleKeyDown} tabIndex={-1}>
      <FrameHeader className="h-12 flex-row items-center justify-between px-4 py-0">
        <FrameTitle>Devices</FrameTitle>
        <p aria-live="polite" className="text-muted-foreground text-sm tabular-nums">
          {first + 1} to {first + rows.length} of {devices.length}
        </p>
      </FrameHeader>
      <FramePanel className="overflow-hidden p-0">
        <Devices rows={rows} />
      </FramePanel>
      <FrameFooter className="px-1 pt-2 pb-1">
        <Pager onTurn={turnTo} page={page} />
      </FrameFooter>
    </Frame>
  );
}
