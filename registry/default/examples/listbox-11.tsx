'use client';

import { useState } from 'react';
import { Avatar, AvatarFallback } from '@/registry/default/ui/avatar';
import { Badge } from '@/registry/default/ui/badge';
import { Button } from '@/registry/default/ui/button';
import {
  DescriptionItem,
  DescriptionLabel,
  DescriptionList,
  DescriptionValue,
} from '@/registry/default/ui/description-list';
import { Kbd } from '@/registry/default/ui/kbd';
import { Listbox, ListboxItem, ListboxLabel, ListboxList } from '@/registry/default/ui/listbox';

const people = {
  anton: {
    name: 'Anton Klymko',
    initials: 'AK',
    color: 'bg-citron-400/12 text-citron-700 dark:bg-citron-300/16 dark:text-citron-300',
  },
  tim: {
    name: 'Tim Collins',
    initials: 'TC',
    color: 'bg-jade-500/12 text-jade-700 dark:bg-jade-400/16 dark:text-jade-300',
  },
};

const models = {
  small: { name: 'Rack server, 1U', price: 420 },
  big: { name: 'Rack server, 2U', price: 640 },
};

const servers = [
  {
    name: 'files-02',
    ends: '31 December',
    days: 16,
    model: models.big,
    serial: 'SR-220-0398',
    bought: '31 December 2021',
    place: 'Hall 1, rack A3',
    runs: 'Shared folders',
    person: people.anton,
  },
  {
    name: 'stock-01',
    ends: '14 January',
    days: 30,
    model: models.big,
    serial: 'SR-220-0417',
    bought: '14 January 2022',
    place: 'Hall 1, rack A3',
    runs: 'Stock list and orders',
    person: people.anton,
  },
  {
    name: 'backup-01',
    ends: '2 February',
    days: 49,
    model: models.big,
    serial: 'SR-220-0425',
    bought: '2 February 2022',
    place: 'Hall 2, rack D4',
    runs: 'Backups of the night',
    person: people.tim,
  },
  {
    name: 'print-01',
    ends: '18 February',
    days: 65,
    model: models.small,
    serial: 'SR-110-0733',
    bought: '18 February 2024',
    place: 'Hall 1, rack A4',
    runs: 'Printers and labels',
    person: people.tim,
  },
  {
    name: 'mail-02',
    ends: '9 March',
    days: 84,
    model: models.small,
    serial: 'SR-110-0512',
    bought: '9 March 2022',
    place: 'Hall 1, rack A5',
    runs: 'Mail',
    person: people.anton,
  },
  {
    name: 'door-01',
    ends: '22 March',
    days: 97,
    model: models.small,
    serial: 'SR-110-0741',
    bought: '22 March 2024',
    place: 'Hall 2, rack C2',
    runs: 'Door readers',
    person: people.tim,
  },
  {
    name: 'test-04',
    ends: '30 April',
    days: 136,
    model: models.small,
    serial: 'SR-110-0808',
    bought: '30 April 2024',
    place: 'Hall 2, rack C2',
    runs: 'Tests of new software',
    person: people.anton,
  },
];

type Server = (typeof servers)[number];

const Person = ({ person: { name, initials, color } }: { person: Server['person'] }) => (
  <span className="flex items-center gap-2">
    <Avatar aria-hidden="true" className="-my-0.5 [--avatar-size:--spacing(6)]">
      <AvatarFallback className={`text-[.5625rem] ${color}`}>{initials}</AvatarFallback>
    </Avatar>
    {name}
  </span>
);

const Facts = ({ server }: { server: Server }) => {
  const { name, days, model, serial, bought, place, runs, person } = server;
  const facts = {
    Model: model.name,
    'Serial number': <span className="font-mono font-normal text-[.8125rem]">{serial}</span>,
    Bought: bought,
    Place: place,
    Runs: runs,
    'Looked after by': <Person person={person} />,
  };

  return (
    <section aria-label={name} aria-live="polite">
      <p className="mb-3 flex items-center gap-2 font-semibold text-base leading-5">
        {name}
        <Badge className="tabular-nums" variant={days > 30 ? 'secondary' : 'warning'}>
          {days} days left
        </Badge>
      </p>
      <DescriptionList className="border-t">
        {Object.entries(facts).map(([label, value]) => (
          <DescriptionItem className="py-2" key={label}>
            <DescriptionLabel>{label}</DescriptionLabel>
            <DescriptionValue>{value}</DescriptionValue>
          </DescriptionItem>
        ))}
      </DescriptionList>
    </section>
  );
};

const KeyHint = () => (
  <p className="mt-3 flex items-center gap-1 text-muted-foreground text-xs pointer-coarse:hidden">
    <Kbd>↑</Kbd>
    <Kbd>↓</Kbd>
    <span className="ps-1">The facts follow the keys</span>
  </p>
);

export function Listbox11() {
  const [picked, setPicked] = useState<string | null>('stock-01');
  const server = servers.find(({ name }) => name === picked);

  return (
    <div className="@container w-full max-w-2xl">
      <div className="flex gap-6 @max-lg:flex-col">
        <div className="w-60 shrink-0 @max-lg:w-full">
          <Listbox activateOnFocus onValueChange={setPicked} value={picked}>
            <ListboxLabel className="flex-col items-start gap-1">
              Support ends soon
              <span className="font-normal text-muted-foreground text-xs">Servers in Dublin</span>
            </ListboxLabel>
            <ListboxList>
              {servers.map(({ name, ends }) => (
                <ListboxItem key={name} label={name} value={name}>
                  <span className="flex items-baseline justify-between gap-3">
                    {name}
                    <span className="shrink-0 text-muted-foreground text-xs tabular-nums">
                      {ends}
                    </span>
                  </span>
                </ListboxItem>
              ))}
            </ListboxList>
          </Listbox>
          <KeyHint />
        </div>
        {server !== undefined && (
          <div className="flex min-w-0 flex-1 flex-col justify-between gap-4">
            <Facts server={server} />
            <div className="flex items-center justify-between gap-3">
              <p className="text-muted-foreground text-sm">One more year, €{server.model.price}</p>
              <Button>Renew support</Button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
