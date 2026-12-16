'use client';

import type { MouseEvent } from 'react';
import { useState } from 'react';
import {
  Breadcrumb,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbList,
  BreadcrumbPage,
  BreadcrumbSeparator,
} from '@/registry/default/ui/breadcrumb';
import { Button } from '@/registry/default/ui/button';
import {
  Card,
  CardAction,
  CardDescription,
  CardFooter,
  CardHeader,
  CardPanel,
  CardTitle,
} from '@/registry/default/ui/card';
import { Menu, MenuItem, MenuPopup, MenuSeparator, MenuTrigger } from '@/registry/default/ui/menu';

const shares = [
  { id: 'free', name: 'Free', color: 'bg-primary' },
  { id: 'racks', name: 'Kept for new racks', color: 'bg-cobalt-400' },
  { id: 'repairs', name: 'Kept for repairs', color: 'bg-cobalt-200 dark:bg-cobalt-400/40' },
] as const;

type Counts = Record<(typeof shares)[number]['id'], number>;

const startCounts: Counts = { free: 280, racks: 40, repairs: 20 };

const step = 20;

const totalOf = (counts: Counts) => shares.reduce((sum, { id }) => sum + counts[id], 0);

const keep = (counts: Counts, id: 'racks' | 'repairs'): Counts => ({
  ...counts,
  free: counts.free - step,
  [id]: counts[id] + step,
});

const freeAll = (counts: Counts): Counts => ({ free: totalOf(counts), racks: 0, repairs: 0 });

// The site and the warehouse are other pages, so a press on a step stays here.
const stay = (event: MouseEvent) => event.preventDefault();

const Trail = () => (
  <Breadcrumb className="col-span-2">
    <BreadcrumbList className="text-xs leading-4 sm:gap-1.5">
      <BreadcrumbItem>
        <BreadcrumbLink href="#leeds" onClick={stay}>
          Leeds
        </BreadcrumbLink>
      </BreadcrumbItem>
      <BreadcrumbSeparator className="[&>svg]:size-3" />
      <BreadcrumbItem>
        <BreadcrumbLink href="#warehouse" onClick={stay}>
          Warehouse
        </BreadcrumbLink>
      </BreadcrumbItem>
      <BreadcrumbSeparator className="[&>svg]:size-3" />
      <BreadcrumbItem>
        <BreadcrumbPage>Shelf B3</BreadcrumbPage>
      </BreadcrumbItem>
    </BreadcrumbList>
  </Breadcrumb>
);

const ShareBar = ({ counts }: { counts: Counts }) => (
  <div aria-hidden="true" className="flex h-2.5 gap-0.5">
    {shares.map(({ id, color }) => (
      <span
        className={`basis-0 rounded-xs transition-[flex-grow] duration-200 ease-out first:rounded-s-full last:rounded-e-full motion-reduce:transition-none ${color}`}
        key={id}
        style={{ flexGrow: counts[id] }}
      />
    ))}
  </div>
);

const ShareList = ({ counts }: { counts: Counts }) => (
  <dl aria-live="polite" className="mt-5 flex flex-col gap-2.5 text-sm leading-5">
    {shares.map(({ id, name, color }) => (
      <div aria-atomic="true" className="flex items-center gap-2" key={id}>
        <dt className="flex flex-1 items-center gap-2 text-muted-foreground">
          <span aria-hidden="true" className={`size-2 shrink-0 rounded-full ${color}`} />
          {name}
        </dt>
        <dd className="tabular-nums">{counts[id]}</dd>
      </div>
    ))}
  </dl>
);

type MoveProps = { counts: Counts; onMove: (counts: Counts) => void };

const MoveMenu = ({ counts, onMove }: MoveProps) => {
  const isShort = counts.free < step;

  return (
    <Menu>
      <MenuTrigger render={<Button size="sm" variant="outline" />}>Move some</MenuTrigger>
      <MenuPopup align="end">
        <MenuItem disabled={isShort} onClick={() => onMove(keep(counts, 'racks'))}>
          {step} to new racks
        </MenuItem>
        <MenuItem disabled={isShort} onClick={() => onMove(keep(counts, 'repairs'))}>
          {step} to repairs
        </MenuItem>
        <MenuSeparator />
        <MenuItem
          disabled={counts.free === totalOf(counts)}
          onClick={() => onMove(freeAll(counts))}
        >
          All back to free
        </MenuItem>
      </MenuPopup>
    </Menu>
  );
};

export function Breadcrumb13() {
  const [counts, setCounts] = useState(startCounts);

  return (
    <Card className="w-full max-w-82">
      <CardHeader>
        <Trail />
        <CardTitle>Shelf B3</CardTitle>
        <CardAction className="row-start-2 text-sm">{totalOf(counts)} in stock</CardAction>
        <CardDescription className="col-span-2">Patch cable, 3 m</CardDescription>
      </CardHeader>
      <CardPanel>
        <ShareBar counts={counts} />
        <ShareList counts={counts} />
      </CardPanel>
      <CardFooter>
        <CardDescription>€4.00 each</CardDescription>
        <MoveMenu counts={counts} onMove={setCounts} />
      </CardFooter>
    </Card>
  );
}
