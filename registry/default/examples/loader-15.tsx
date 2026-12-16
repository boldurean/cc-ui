'use client';

import { useEffect, useState } from 'react';
import { Badge } from '@/registry/default/ui/badge';
import { Button } from '@/registry/default/ui/button';
import { Card, CardDescription, CardHeader, CardTitle } from '@/registry/default/ui/card';
import { Loader } from '@/registry/default/ui/loader';
import { Tabs, TabsList, TabsPanel, TabsTab } from '@/registry/default/ui/tabs';

type Row = { id: string; name: string; note: string; end: string };
type View = { id: string; label: string; words: string; count: number; rows: Row[] };

const views: View[] = [
  {
    id: 'parts',
    label: 'Parts',
    words: 'parts',
    count: 15,
    rows: [
      { id: 'SR-220', name: 'Rack server, 2U', note: 'SR-220', end: '€5,800.00' },
      { id: 'RK-042', name: 'Rack, 42U', note: 'RK-042', end: '€1,250.00' },
      { id: 'PW-112', name: 'Power cable set', note: 'PW-112', end: '€12.50' },
      { id: 'PC-204', name: 'Patch cable, 3 m', note: 'PC-204', end: '€4.00' },
    ],
  },
  {
    id: 'orders',
    label: 'Orders',
    words: 'orders',
    count: 38,
    rows: [
      { id: 'PO-48213', name: 'Rack server, 2U', note: 'PO-48213', end: 'Waits for you' },
      { id: 'PO-48204', name: 'Patch cable, 3 m', note: 'PO-48204', end: 'On its way' },
      { id: 'PO-48190', name: 'Rack, 42U', note: 'PO-48190', end: 'On its way' },
      { id: 'PO-48187', name: 'Power cable set', note: 'PO-48187', end: 'Received' },
    ],
  },
  {
    id: 'contracts',
    label: 'Contracts',
    words: 'contracts',
    count: 3,
    rows: [
      { id: 'prices', name: 'Server prices', note: 'Since 2024', end: 'Until 2028' },
      { id: 'repairs', name: 'Repairs', note: 'Since 2025', end: 'Until 2027' },
      { id: 'returns', name: 'Returns', note: 'Since 2024', end: 'Until 2028' },
    ],
  },
];
const answerTime = 3000;

const Rows = ({ words, count, rows }: View) => (
  <>
    <ul className="h-52">
      {rows.map(({ id, name, note, end }) => (
        <li className="flex h-13 items-center gap-4 border-b px-5 text-sm" key={id}>
          <div className="min-w-0 flex-1">
            <p className="font-medium leading-5">{name}</p>
            <p className="text-muted-foreground text-xs tabular-nums leading-4">{note}</p>
          </div>
          <p className="shrink-0 text-muted-foreground tabular-nums">{end}</p>
        </li>
      ))}
    </ul>
    <div className="flex h-12 items-center justify-between gap-4 ps-5 pe-3">
      <p className="text-muted-foreground text-sm">
        {rows.length} of {count} {words}
      </p>
      {rows.length < count && (
        <Button aria-label={`Show all ${words}`} size="sm" variant="ghost">
          Show all
        </Button>
      )}
    </div>
  </>
);

const SupplierHeader = () => (
  <CardHeader className="flex items-center gap-3 pb-2">
    <span
      aria-hidden="true"
      className="grid size-10 shrink-0 place-items-center rounded-lg bg-muted font-semibold text-muted-foreground @max-sm:hidden"
    >
      H
    </span>
    <div className="min-w-0 flex-1">
      <CardTitle>Hartmann</CardTitle>
      <CardDescription>Servers, racks and cables</CardDescription>
    </div>
    <Button variant="outline">New order</Button>
  </CardHeader>
);

export function Loader15() {
  const [open, setOpen] = useState('orders');
  const [loaded, setLoaded] = useState<string | null>(null);

  useEffect(() => {
    const answer = window.setTimeout(() => setLoaded(open), answerTime);
    return () => window.clearTimeout(answer);
  }, [open]);

  return (
    <Card className="@container w-full max-w-md">
      <SupplierHeader />
      <Tabs className="gap-0" onValueChange={(next) => setOpen(String(next))} value={open}>
        <div className="border-b px-2.5">
          <TabsList aria-label="Hartmann" variant="underline">
            {views.map(({ id, label, count }) => (
              <TabsTab key={id} value={id}>
                {label}
                <Badge variant="secondary">{count}</Badge>
              </TabsTab>
            ))}
          </TabsList>
        </div>
        {views.map((view) => (
          <TabsPanel className="h-65 flex-none" key={view.id} value={view.id}>
            {loaded === view.id ? (
              <Rows {...view} />
            ) : (
              <div className="grid h-full place-items-center">
                <Loader label={`Loading ${view.count} ${view.words}`} showLabel />
              </div>
            )}
          </TabsPanel>
        ))}
      </Tabs>
    </Card>
  );
}
