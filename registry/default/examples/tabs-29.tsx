'use client';

import { useState } from 'react';
import { Button } from '@/registry/default/ui/button';
import { Card, CardFooter, CardPanel } from '@/registry/default/ui/card';
import { Tabs, TabsList, TabsPanel, TabsTab } from '@/registry/default/ui/tabs';

const servers = [
  {
    diskRows: ['only'],
    facts: [
      { label: 'Height', value: '1 unit' },
      { label: 'Disks', value: 'Up to 4' },
      { label: 'Delivery', value: '2 days' },
    ],
    front: 'h-7',
    id: 'SR-110',
    name: 'Rack server, 1U',
    price: 3900,
  },
  {
    diskRows: ['top', 'middle', 'bottom'],
    facts: [
      { label: 'Height', value: '2 units' },
      { label: 'Disks', value: 'Up to 12' },
      { label: 'Delivery', value: '5 days' },
    ],
    front: 'h-14',
    id: 'SR-220',
    name: 'Rack server, 2U',
    price: 5800,
  },
];

type Server = (typeof servers)[number];

const columns = ['first', 'second', 'third', 'fourth'];

// Both fronts have the same width, so the second unit shows as twice the height.
const ServerFront = ({ diskRows, front }: Pick<Server, 'diskRows' | 'front'>) => (
  <div
    aria-hidden="true"
    className="flex h-24 items-center justify-center rounded-lg bg-muted px-4"
  >
    <div className={`flex w-55 gap-2 rounded-sm border bg-background p-1.5 ${front}`}>
      <div className="grid flex-1 grid-cols-4 gap-1">
        {diskRows.flatMap((row) =>
          columns.map((column) => (
            <span className="rounded-[2px] bg-foreground/10" key={`${row}-${column}`} />
          ))
        )}
      </div>
      <div className="flex w-3 items-center justify-center">
        <span className="size-2 rounded-full border border-muted-foreground/64" />
      </div>
    </div>
  </div>
);

const ServerPanel = ({ diskRows, facts, front, id, name, price }: Server) => (
  <TabsPanel className="flex flex-col gap-4" value={id}>
    <ServerFront diskRows={diskRows} front={front} />
    <div className="flex items-center justify-between gap-4 font-semibold text-base leading-6">
      <p>{name}</p>
      <p className="tabular-nums">€{price.toLocaleString('en')}</p>
    </div>
    <dl className="flex flex-col gap-2 text-sm leading-5">
      {facts.map(({ label, value }) => (
        <div className="flex justify-between gap-4" key={label}>
          <dt className="text-muted-foreground">{label}</dt>
          <dd>{value}</dd>
        </div>
      ))}
    </dl>
  </TabsPanel>
);

export function Tabs29() {
  const [open, setOpen] = useState('SR-220');
  const [quote, setQuote] = useState<string[]>([]);
  const added = quote.includes(open);

  return (
    <Card className="w-full max-w-82">
      <CardPanel>
        <Tabs className="gap-4" onValueChange={(id) => setOpen(String(id))} value={open}>
          <TabsList aria-label="Servers to compare" className="min-w-full">
            {servers.map(({ id }) => (
              <TabsTab key={id} value={id}>
                {id}
              </TabsTab>
            ))}
          </TabsList>
          {servers.map((server) => (
            <ServerPanel key={server.id} {...server} />
          ))}
        </Tabs>
      </CardPanel>
      <CardFooter className="*:flex-1">
        <Button
          onClick={() => setQuote(added ? quote.filter((id) => id !== open) : [...quote, open])}
          variant={added ? 'outline' : 'default'}
        >
          <span aria-live="polite">{added ? 'Remove from quote' : 'Add to quote'}</span>
        </Button>
      </CardFooter>
    </Card>
  );
}
