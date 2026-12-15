'use client';

import { ClockIcon, XIcon } from 'lucide-react';
import { useRef, useState } from 'react';
import { Alert, AlertAction, AlertDescription, AlertTitle } from '@/registry/default/ui/alert';
import { Avatar, AvatarFallback } from '@/registry/default/ui/avatar';
import { Button } from '@/registry/default/ui/button';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/registry/default/ui/table';
import { Collapsible, CollapsiblePanel } from '@/registry/default/ui/collapsible';
import { Tabs, TabsList, TabsPanel, TabsTab } from '@/registry/default/ui/tabs';

const views = [
  {
    name: 'Orders',
    columns: ['Order', 'Goes to', 'Total'],
    rows: [
      ['PO-48213', 'Dublin', '€960'],
      ['PO-48207', 'Cork', '€1,000'],
      ['PO-48198', 'Galway', '€390'],
    ],
  },
  {
    name: 'Stock',
    columns: ['Part', 'Shelf', 'In stock'],
    rows: [
      ['Patch cable', 'B4', '340'],
      ['Rail kit, 1U', 'A2', '44'],
      ['SSD, 960 GB', 'C1', '18'],
    ],
  },
  {
    name: 'Deliveries',
    columns: ['From', 'Day', 'Boxes'],
    rows: [
      ['Hartmann', '17 December', '20'],
      ['Northlink', '18 December', '6'],
      ['Hartmann', '21 December', '14'],
    ],
  },
  {
    name: 'People',
    columns: ['Name', 'Team', 'Floor'],
    rows: [
      ['Tim Collins', 'Field', '1'],
      ['Michael Lever', 'Service desk', '2'],
      ['Fergal Coffey', 'Purchasing', '2'],
    ],
  },
] as const;

type View = (typeof views)[number];

const ViewTable = ({ name, columns, rows }: View) => (
  <Table aria-label={name}>
    <TableHeader>
      <TableRow>
        {columns.map((column) => (
          <TableHead
            className="h-8.5 font-normal text-xs first:w-1/2 first:ps-4 last:pe-4 last:text-end"
            key={column}
          >
            {column}
          </TableHead>
        ))}
      </TableRow>
    </TableHeader>
    <TableBody>
      {rows.map(([first, second, last]) => (
        <TableRow className="h-10" key={`${first} ${second}`}>
          <TableCell className="ps-4 font-medium">{first}</TableCell>
          <TableCell className="text-muted-foreground">{second}</TableCell>
          <TableCell className="pe-4 text-end">{last}</TableCell>
        </TableRow>
      ))}
    </TableBody>
  </Table>
);

// The banner runs from edge to edge, so it gives up its own corners and side borders.
const PlannedWork = ({ onClose }: { onClose: () => void }) => (
  <Alert className="gap-x-3 rounded-none border-x-0 border-t-0 px-4" variant="info">
    <ClockIcon aria-hidden="true" />
    <AlertTitle>Planned work tonight, 22:00 – 23:30</AlertTitle>
    <AlertDescription>You can read everything, but not save.</AlertDescription>
    <AlertAction className="-me-1.5 -mt-1 max-sm:col-start-3 max-sm:row-start-1 max-sm:-mt-1 sm:self-start">
      <Button aria-label="Close" onClick={onClose} size="icon-sm" variant="ghost">
        <XIcon aria-hidden="true" />
      </Button>
    </AlertAction>
  </Alert>
);

const PageBar = () => (
  <div className="relative flex h-12 items-center justify-between gap-3 border-b ps-2 pe-4">
    <TabsList className="*:data-[slot=tab-indicator]:hidden" variant="underline">
      {views.map(({ name }) => (
        <TabsTab className="px-2 data-active:font-semibold" key={name} value={name}>
          {name}
        </TabsTab>
      ))}
    </TabsList>
    <span className="sr-only">Signed in as Vasilii Boldurean</span>
    <Avatar aria-hidden="true" className="[--avatar-size:--spacing(7)]">
      <AvatarFallback className="bg-cobalt-500/12 text-[.625rem] text-cobalt-700 dark:bg-cobalt-400/16 dark:text-cobalt-300">
        VB
      </AvatarFallback>
    </Avatar>
  </div>
);

export function Alert13() {
  const [open, setOpen] = useState(true);
  const page = useRef<HTMLDivElement>(null);

  const close = () => {
    setOpen(false);
    page.current?.focus();
  };

  return (
    <div className="w-full max-w-md overflow-hidden rounded-2xl border bg-background">
      <Collapsible open={open}>
        <CollapsiblePanel>
          <PlannedWork onClose={close} />
        </CollapsiblePanel>
      </Collapsible>
      <Tabs className="gap-0 outline-none" defaultValue="Orders" ref={page} tabIndex={-1}>
        <PageBar />
        {views.map((view) => (
          <TabsPanel key={view.name} value={view.name}>
            <ViewTable {...view} />
          </TabsPanel>
        ))}
      </Tabs>
    </div>
  );
}
