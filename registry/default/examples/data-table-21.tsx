'use client';

import { useRef, useState } from 'react';
import { useMediaQuery } from '@/registry/default/hooks/use-media-query';
import { columnsFor, useDataTable } from '@/registry/default/lib/data-table';
import { Avatar, AvatarFallback } from '@/registry/default/ui/avatar';
import { Button } from '@/registry/default/ui/button';
import {
  DataTable,
  DataTableCount,
  DataTableFooter,
  DataTableRows,
  DataTableSearch,
  DataTableTools,
} from '@/registry/default/ui/data-table';
import {
  DescriptionItem,
  DescriptionLabel,
  DescriptionList,
  DescriptionValue,
} from '@/registry/default/ui/description-list';
import {
  Drawer,
  DrawerDescription,
  DrawerFooter,
  DrawerHeader,
  DrawerPanel,
  DrawerPopup,
  DrawerTitle,
} from '@/registry/default/ui/drawer';
import {
  Sheet,
  SheetDescription,
  SheetFooter,
  SheetHeader,
  SheetPanel,
  SheetPopup,
  SheetTitle,
} from '@/registry/default/ui/sheet';
import {
  Timeline,
  TimelineContent,
  TimelineHeader,
  TimelineItem,
  TimelineMarker,
  TimelineNote,
  TimelineTime,
  TimelineTitle,
} from '@/registry/default/ui/timeline';

const colors = {
  VB: 'bg-cobalt-500/12 text-cobalt-700 dark:bg-cobalt-400/16 dark:text-cobalt-300',
  TC: 'bg-jade-500/12 text-jade-700 dark:bg-jade-400/16 dark:text-jade-300',
  ML: 'bg-iris-500/12 text-iris-700 dark:bg-iris-400/16 dark:text-iris-300',
  FC: 'bg-ember-400/12 text-ember-700 dark:bg-ember-300/16 dark:text-ember-300',
  AK: 'bg-citron-400/12 text-citron-700 dark:bg-citron-300/16 dark:text-citron-300',
  AQ: 'bg-azure-500/12 text-azure-700 dark:bg-azure-400/16 dark:text-azure-300',
};

type Laptop = {
  code: string;
  person: string;
  initials: keyof typeof colors;
  site: string;
  serial: string;
  bought: Date;
  given: Date;
  warranty: Date;
  ticket?: string;
};

const laptops: Laptop[] = [
  {
    code: 'LT-140',
    person: 'Vasilii Boldurean',
    initials: 'VB',
    site: 'Dublin',
    serial: '5CG4120XKP',
    bought: new Date('2024-03-11'),
    given: new Date('2024-03-13'),
    warranty: new Date('2027-03-11'),
  },
  {
    code: 'LT-152',
    person: 'Tim Collins',
    initials: 'TC',
    site: 'Dublin',
    serial: '5CG4261RTM',
    bought: new Date('2024-06-24'),
    given: new Date('2024-06-26'),
    warranty: new Date('2027-06-24'),
  },
  {
    code: 'LT-161',
    person: 'Michael Lever',
    initials: 'ML',
    site: 'Cork',
    serial: '5CG5037QBN',
    bought: new Date('2025-01-20'),
    given: new Date('2025-01-22'),
    warranty: new Date('2028-01-20'),
  },
  {
    code: 'LT-166',
    person: 'Fergal Coffey',
    initials: 'FC',
    site: 'Leeds',
    serial: '5CG5194WDL',
    bought: new Date('2025-05-06'),
    given: new Date('2025-05-08'),
    warranty: new Date('2028-05-06'),
    ticket: 'T-2051',
  },
  {
    code: 'LT-173',
    person: 'Anton Klymko',
    initials: 'AK',
    site: 'Cork',
    serial: '5CG5412HZC',
    bought: new Date('2025-10-13'),
    given: new Date('2025-10-15'),
    warranty: new Date('2028-10-13'),
  },
  {
    code: 'LT-180',
    person: 'Anthony Quane',
    initials: 'AQ',
    site: 'Bristol',
    serial: '5CG5468PJT',
    bought: new Date('2025-11-10'),
    given: new Date('2025-11-12'),
    warranty: new Date('2028-11-10'),
  },
];

const inMonths = new Intl.DateTimeFormat('en-GB', {
  month: 'long',
  year: 'numeric',
  timeZone: 'UTC',
});
const inDays = new Intl.DateTimeFormat('en-GB', { dateStyle: 'long', timeZone: 'UTC' });

type LaptopEvent = { title: string; time: string; note?: string; state?: 'next' | 'current' };

const repairOf = (ticket: string): LaptopEvent[] => [
  { title: 'New battery', time: '17 December', note: 'Tim Collins swaps it', state: 'next' },
  {
    title: 'The battery runs out fast',
    time: '14 December',
    note: `Ticket ${ticket}`,
    state: 'current',
  },
];

const eventsOf = ({ person, bought, given, ticket }: Laptop): LaptopEvent[] => [
  ...(ticket ? repairOf(ticket) : []),
  { title: `Given to ${person}`, time: inDays.format(given) },
  { title: 'Came from Hartmann', time: inDays.format(bought) },
];

const Person = ({ person, initials }: Laptop) => (
  <span className="flex items-center gap-2">
    <Avatar aria-hidden="true" className="-my-0.5 [--avatar-size:--spacing(6)]">
      <AvatarFallback className={`text-[.625rem] ${colors[initials]}`}>{initials}</AvatarFallback>
    </Avatar>
    {person}
  </span>
);

const Facts = ({ laptop }: { laptop: Laptop }) => {
  const facts = [
    { label: 'Person', value: <Person {...laptop} /> },
    { label: 'Site', value: laptop.site },
    { label: 'Serial number', value: laptop.serial },
    { label: 'Bought', value: inDays.format(laptop.bought) },
    { label: 'Warranty ends', value: inDays.format(laptop.warranty) },
  ];

  return (
    <DescriptionList>
      {facts.map(({ label, value }) => (
        <DescriptionItem key={label}>
          <DescriptionLabel>{label}</DescriptionLabel>
          <DescriptionValue>{value}</DescriptionValue>
        </DescriptionItem>
      ))}
    </DescriptionList>
  );
};

const History = ({ laptop }: { laptop: Laptop }) => (
  <section aria-label="What happened" className="flex flex-col gap-3 pt-5">
    <p className="font-semibold text-base sm:text-sm">What happened</p>
    <Timeline>
      {eventsOf(laptop).map(({ title, time, note, state }) => (
        <TimelineItem key={title} state={state}>
          <TimelineMarker />
          <TimelineContent className="pb-4">
            <TimelineHeader>
              <TimelineTitle>{title}</TimelineTitle>
              <TimelineTime>{time}</TimelineTime>
            </TimelineHeader>
            {note && <TimelineNote>{note}</TimelineNote>}
          </TimelineContent>
        </TimelineItem>
      ))}
    </Timeline>
  </section>
);

type LaptopPanelProps = {
  laptop: Laptop;
  open: boolean;
  onOpenChange: (open: boolean) => void;
};

const LaptopPanel = ({ laptop, ...props }: LaptopPanelProps) => {
  const isPhone = useMediaQuery('max-md');
  const popup = useRef<HTMLDivElement>(null);
  const action = (
    <Button variant="outline">
      {laptop.ticket ? `Open ticket ${laptop.ticket}` : 'Report a problem…'}
    </Button>
  );

  if (isPhone)
    return (
      <Drawer {...props}>
        <DrawerPopup initialFocus={popup} ref={popup} showBar>
          <DrawerHeader>
            <DrawerTitle>{laptop.code}</DrawerTitle>
            <DrawerDescription>Laptop, 14 inch</DrawerDescription>
          </DrawerHeader>
          <DrawerPanel>
            <Facts laptop={laptop} />
            <History laptop={laptop} />
          </DrawerPanel>
          <DrawerFooter>{action}</DrawerFooter>
        </DrawerPopup>
      </Drawer>
    );

  return (
    <Sheet {...props}>
      <SheetPopup initialFocus={popup} ref={popup}>
        <SheetHeader>
          <SheetTitle>{laptop.code}</SheetTitle>
          <SheetDescription>Laptop, 14 inch</SheetDescription>
        </SheetHeader>
        <SheetPanel>
          <Facts laptop={laptop} />
          <History laptop={laptop} />
        </SheetPanel>
        <SheetFooter>{action}</SheetFooter>
      </SheetPopup>
    </Sheet>
  );
};

const PressesItsRow = ({ children }: { children: string }) => (
  <Button aria-haspopup="dialog" className="-mx-2.5" size="sm" variant="ghost">
    {children}
  </Button>
);

const column = columnsFor<Laptop>();

const columns = column.columns([
  column.accessor('code', {
    header: 'Laptop',
    cell: ({ getValue }) => <PressesItsRow>{getValue()}</PressesItsRow>,
  }),
  column.accessor('person', { header: 'Person', cell: ({ row }) => <Person {...row.original} /> }),
  column.accessor('site', { header: 'Site', meta: { className: '@max-md:hidden' } }),
  column.accessor(({ warranty }) => inMonths.format(warranty), {
    id: 'warranty',
    header: 'Warranty ends',
    meta: { className: '@max-md:hidden' },
    sortFn: (a, b) => Number(a.original.warranty) - Number(b.original.warranty),
  }),
]);

export function DataTable21() {
  const [laptop, setLaptop] = useState<Laptop>();
  const [isOpen, setIsOpen] = useState(false);
  const table = useDataTable({
    data: laptops,
    columns,
    getRowId: ({ code }) => code,
    initialState: { sorting: [{ id: 'warranty', desc: false }] },
  });
  const look = (next: Laptop) => {
    setLaptop(next);
    setIsOpen(true);
  };

  return (
    <>
      <DataTable className="max-w-2xl" table={table}>
        <DataTableTools>
          <DataTableSearch placeholder="Search laptops" />
        </DataTableTools>
        <DataTableRows
          aria-label="Laptops"
          rowProps={(pressed: Laptop) => ({
            className: 'cursor-pointer',
            onClick: () => look(pressed),
          })}
        />
        <DataTableFooter>
          <DataTableCount noun="laptops" />
        </DataTableFooter>
      </DataTable>
      {laptop && <LaptopPanel laptop={laptop} onOpenChange={setIsOpen} open={isOpen} />}
    </>
  );
}
