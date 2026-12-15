'use client';

import { BoxIcon, CheckIcon, LayoutGridIcon, MapPinIcon, TruckIcon } from 'lucide-react';
import { useState } from 'react';
import { Badge } from '@/registry/default/ui/badge';
import { Frame, FramePanel } from '@/registry/default/ui/frame';

// Only the pages with something to do show a count. The strong one waits for the person here.
const pages = [
  {
    name: 'Home',
    Icon: LayoutGridIcon,
    title: 'Tuesday, 15 December',
    rows: [
      { what: 'Change the fans in rack D1', note: 'Tim Collins', value: '13:00' },
      { what: 'Walk through Hall 2', note: 'Vasilii Boldurean', value: '15:30' },
    ],
  },
  {
    name: 'Approvals',
    Icon: CheckIcon,
    title: 'Waits for your yes',
    tone: 'default',
    rows: [
      { what: '12 docking stations', note: 'Michael Lever, today', value: '€1,140' },
      { what: '1 core switch', note: 'Tim Collins, today', value: '€2,900' },
      { what: '40 power cable sets', note: 'Vasilii Boldurean, yesterday', value: '€500' },
    ],
  },
  {
    name: 'Deliveries',
    Icon: TruckIcon,
    title: 'On the way to you',
    tone: 'secondary',
    rows: [
      { what: '6 access points', note: 'Northlink', value: 'Today' },
      { what: '24 patch cables', note: 'Hartmann', value: 'Today' },
      { what: '2 firewalls', note: 'Northlink', value: 'Tomorrow' },
      { what: '12 SSDs, 960 GB', note: 'Northlink', value: 'Thursday' },
      { what: '4 rack rails', note: 'Hartmann', value: 'Friday' },
    ],
  },
  {
    name: 'Stock',
    Icon: BoxIcon,
    title: 'On the shelf',
    rows: [
      { what: 'Laptops, 14 inch', note: 'Shelf A2', value: '18' },
      { what: 'Docking stations', note: 'Shelf A3', value: '4' },
      { what: 'Patch cables, 2 m', note: 'Shelf B1', value: '126' },
    ],
  },
  {
    name: 'Sites',
    Icon: MapPinIcon,
    title: 'Your sites',
    rows: [
      { what: 'Dublin', note: '8 Dock Road', value: '42 racks' },
      { what: 'Cork', note: '3 Mill Lane', value: '16 racks' },
    ],
  },
] as const;

type Page = (typeof pages)[number];
type PageName = Page['name'];

const CountBadge = ({ page }: { page: Page }) =>
  'tone' in page && (
    <Badge className="ms-auto tabular-nums" variant={page.tone}>
      {page.rows.length}
    </Badge>
  );

const PageMenu = ({ current, onOpen }: { current: PageName; onOpen: (name: PageName) => void }) => (
  <nav
    aria-label="Pages"
    className="flex shrink-0 gap-0.5 p-1 @max-sm:justify-between @sm:w-38 @sm:flex-col"
  >
    {pages.map((page) => (
      <button
        aria-current={page.name === current ? 'page' : undefined}
        className="flex h-8 cursor-pointer items-center gap-2 rounded-md px-2 text-muted-foreground text-sm outline-none hover:bg-foreground/4 focus-visible:ring-2 focus-visible:ring-ring aria-[current=page]:bg-foreground/8 aria-[current=page]:font-medium aria-[current=page]:text-foreground"
        key={page.name}
        onClick={() => onOpen(page.name)}
        type="button"
      >
        <page.Icon aria-hidden="true" className="size-4 shrink-0" />
        <span className="@max-sm:sr-only">{page.name}</span>
        <CountBadge page={page} />
      </button>
    ))}
  </nav>
);

const PagePanel = ({ page: { title, rows } }: { page: Page }) => (
  <FramePanel className="min-h-84 min-w-0 flex-1 p-0">
    <p className="px-4 py-3 font-semibold">{title}</p>
    <ul className="text-sm">
      {rows.map(({ what, note, value }) => (
        <li className="flex items-center gap-3 border-t px-4 py-2.5" key={what}>
          <div className="min-w-0 flex-1">
            <p className="font-medium leading-5">{what}</p>
            <p className="text-muted-foreground text-xs leading-4">{note}</p>
          </div>
          <p className="shrink-0 tabular-nums">{value}</p>
        </li>
      ))}
    </ul>
  </FramePanel>
);

export function Badge20() {
  const [current, setCurrent] = useState<PageName>('Approvals');
  const page = pages.find(({ name }) => name === current);

  return (
    <Frame className="@container w-full max-w-md">
      <div className="flex gap-1 @max-sm:flex-col">
        <PageMenu current={current} onOpen={setCurrent} />
        {page !== undefined && <PagePanel page={page} />}
      </div>
    </Frame>
  );
}
