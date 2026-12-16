'use client';

import { ChevronLeftIcon, ChevronRightIcon } from 'lucide-react';
import { cn } from 'cn';
import { type FormEvent, type ReactNode, useState } from 'react';
import { Button, buttonVariants } from '@/registry/default/ui/button';
import {
  Frame,
  FrameFooter,
  FrameHeader,
  FramePanel,
  FrameTitle,
} from '@/registry/default/ui/frame';
import { Input } from '@/registry/default/ui/input';
import { Pagination, PaginationLink } from '@/registry/default/ui/pagination';

const lastPage = 214;

// Each chapter starts on a page and shows its machines as the slots on their fronts.
const chapters = [
  { from: 1, title: 'Patch panels', units: [{ slots: 12, height: 20 }] },
  { from: 41, title: 'Firewalls', units: [{ slots: 6, height: 20 }] },
  {
    from: 90,
    title: 'Rack servers',
    units: [
      { slots: 4, height: 20 },
      { slots: 8, height: 40 },
    ],
  },
  {
    from: 121,
    title: 'Switches',
    units: [
      { slots: 10, height: 20 },
      { slots: 14, height: 20 },
    ],
  },
  { from: 168, title: 'Disk shelves', units: [{ slots: 12, height: 52 }] },
];

type Unit = (typeof chapters)[number]['units'][number];

const chapterOf = (page: number) => chapters.findLast(({ from }) => from <= page);

const slotPlaces = (slots: number) =>
  Array.from({ length: slots }, (_, step) => 15 + (step * 100) / slots);

const RackUnit = ({ slots, height }: Unit) => (
  <svg
    aria-hidden="true"
    className="w-full stroke-foreground/64"
    fill="none"
    viewBox={`0 0 146 ${height + 1}`}
  >
    <rect className="fill-muted" height={height} rx="1.5" width="145" x=".5" y=".5" />
    <path d={`M9.5 .5V${height + 0.5}M136.5 .5V${height + 0.5}`} />
    {slotPlaces(slots).map((x) => (
      <rect
        className="fill-background"
        height={height - 10}
        key={x}
        width={100 / slots - 3}
        x={x}
        y="5.5"
      />
    ))}
    <circle cx="125" cy="10.5" r="3" />
  </svg>
);

const Sheet = ({ page }: { page: number }) => {
  const chapter = chapterOf(page);

  return (
    <div
      aria-live="polite"
      className="flex h-58 min-w-0 max-w-44 flex-1 flex-col rounded-sm border bg-background p-3.5 shadow-xs/5"
    >
      <p className="font-semibold text-xs leading-4">{chapter?.title}</p>
      <div className="mt-4 flex flex-col gap-1.5">
        {chapter?.units.map((unit) => (
          <RackUnit key={`${unit.slots}-${unit.height}`} {...unit} />
        ))}
      </div>
      <div aria-hidden="true" className="mt-5 flex flex-col gap-2 *:h-1 *:bg-foreground/8">
        <span />
        <span className="w-11/12" />
        <span className="w-3/5" />
      </div>
      <p className="mt-auto text-center text-muted-foreground text-xs tabular-nums">
        <span className="sr-only">Page </span>
        {page}
      </p>
    </div>
  );
};

const arrowClassName = cn(
  buttonVariants({ size: 'icon', variant: 'outline' }),
  'aria-disabled:pointer-events-none aria-disabled:opacity-64'
);

type ArrowProps = {
  children: ReactNode;
  label: string;
  to: number;
  onTurn: (page: number) => void;
};

const Arrow = ({ children, label, onTurn, to }: ArrowProps) => {
  const target = Math.min(Math.max(to, 1), lastPage);

  return (
    <PaginationLink
      aria-disabled={to !== target}
      aria-label={label}
      className={arrowClassName}
      href={`?page=${target}`}
      onClick={(event) => {
        event.preventDefault();
        onTurn(target);
      }}
    >
      {children}
    </PaginationLink>
  );
};

type TurnProps = { page: number; onTurn: (page: number) => void };

const Viewer = ({ page, onTurn }: TurnProps) => (
  <Pagination
    aria-label="Pages of the catalog"
    className="items-center justify-between gap-2 px-3 py-4"
  >
    <Arrow label="Go to previous page" onTurn={onTurn} to={page - 1}>
      <ChevronLeftIcon aria-hidden="true" className="rtl:rotate-180" />
    </Arrow>
    <Sheet page={page} />
    <Arrow label="Go to next page" onTurn={onTurn} to={page + 1}>
      <ChevronRightIcon aria-hidden="true" className="rtl:rotate-180" />
    </Arrow>
  </Pagination>
);

export function Pagination5() {
  const [page, setPage] = useState(96);
  const [typed, setTyped] = useState('128');
  const target = Number(typed);
  const exists = target >= 1 && target <= lastPage;

  const turnTo = (next: number) => {
    setPage(next);
    setTyped(String(next));
  };

  const jump = (event: FormEvent) => {
    event.preventDefault();
    if (exists) turnTo(target);
  };

  return (
    <Frame className="w-full max-w-82">
      <FrameHeader className="h-12 flex-row items-center justify-between px-4 py-0">
        <FrameTitle>Hartmann catalog</FrameTitle>
        <p className="text-muted-foreground text-sm">2026</p>
      </FrameHeader>
      <FramePanel className="border-0 bg-foreground/4 p-0 shadow-none before:hidden">
        <Viewer onTurn={turnTo} page={page} />
      </FramePanel>
      <FrameFooter className="ps-4 pe-1 pt-2 pb-1">
        <form className="flex items-center gap-2 text-muted-foreground text-sm" onSubmit={jump}>
          <label htmlFor="catalog-page">Page</label>
          <Input
            aria-describedby="catalog-pages"
            aria-invalid={typed !== '' && !exists}
            className="w-14 tabular-nums"
            id="catalog-page"
            inputMode="numeric"
            maxLength={3}
            onChange={(event) => setTyped(event.target.value.replace(/\D/g, ''))}
            value={typed}
          />
          <span className="flex-1" id="catalog-pages">
            of {lastPage}
          </span>
          <Button disabled={!exists} type="submit" variant="outline">
            Go
          </Button>
        </form>
      </FrameFooter>
    </Frame>
  );
}
