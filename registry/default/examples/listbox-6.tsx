'use client';

import { useState } from 'react';
import { Badge } from '@/registry/default/ui/badge';
import {
  DescriptionValue,
  DescriptionItem,
  DescriptionList,
  DescriptionLabel,
} from '@/registry/default/ui/description-list';
import { Listbox, ListboxItem, ListboxList } from '@/registry/default/ui/listbox';

const servers = [
  { id: 'web-01', name: 'web-01', place: 'Rack A4', load: '38%', disk: '61%', isUp: true },
  { id: 'web-02', name: 'web-02', place: 'Rack A4', load: '41%', disk: '58%', isUp: true },
  { id: 'mail-01', name: 'mail-01', place: 'Rack A5', load: '0%', disk: '83%', isUp: false },
  { id: 'files-01', name: 'files-01', place: 'Rack C1', load: '12%', disk: '74%', isUp: true },
];

type Server = (typeof servers)[number];

const Facts = ({ server: { name, place, load, disk, isUp } }: { server: Server }) => (
  <section aria-label={name} aria-live="polite" className="min-w-0 flex-1">
    <h3 className="mb-3 flex items-center gap-2 font-medium text-sm">
      {name}
      <Badge variant={isUp ? 'success' : 'error'}>{isUp ? 'Running' : 'Down'}</Badge>
    </h3>
    <DescriptionList>
      {Object.entries({ Place: place, Load: load, 'Disk in use': disk }).map(([term, value]) => (
        <DescriptionItem key={term}>
          <DescriptionLabel>{term}</DescriptionLabel>
          <DescriptionValue>{value}</DescriptionValue>
        </DescriptionItem>
      ))}
    </DescriptionList>
  </section>
);

export function Listbox6() {
  const [id, setId] = useState<string | null>('mail-01');
  const server = servers.find((one) => one.id === id);

  return (
    <div className="flex w-full flex-col gap-5 sm:flex-row">
      <Listbox activateOnFocus onValueChange={setId} value={id}>
        <ListboxList aria-label="Servers" className="sm:w-44 sm:shrink-0">
          {servers.map(({ id: value, name }) => (
            <ListboxItem key={value} value={value}>
              {name}
            </ListboxItem>
          ))}
        </ListboxList>
      </Listbox>
      {server !== undefined && <Facts server={server} />}
    </div>
  );
}
