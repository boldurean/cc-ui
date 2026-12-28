'use client';

import { EllipsisIcon, PlusIcon } from 'lucide-react';
import { useState } from 'react';
import { useCopy } from '@/registry/default/hooks/use-copy';
import { Button } from '@/registry/default/ui/button';
import { Card, CardPanel } from '@/registry/default/ui/card';
import { Menu, MenuItem, MenuPopup, MenuTrigger } from '@/registry/default/ui/menu';

const rack = { name: 'Rack B4', units: 42, unitsPerServer: 2, kilowattsPerServer: 0.35 };
const mostServers = rack.units / rack.unitsPerServer;

type ServersProps = { servers: number; onChange: (servers: number) => void };

const words = { copied: 'Copied', failed: 'Not copied', idle: 'Copy the name' };

const CopyItem = () => {
  const { copy, state } = useCopy();
  return (
    <MenuItem closeOnClick={false} onClick={() => copy(rack.name)}>
      <span aria-live="polite">{words[state]}</span>
    </MenuItem>
  );
};

const MoreMenu = ({ servers, onChange }: ServersProps) => (
  <Menu>
    <MenuTrigger
      render={<Button aria-label={`More actions for ${rack.name}`} size="icon" variant="ghost" />}
    >
      <EllipsisIcon aria-hidden="true" />
    </MenuTrigger>
    <MenuPopup align="end">
      <MenuItem>Print the plan</MenuItem>
      <CopyItem />
      <MenuItem disabled={servers === 0} onClick={() => onChange(servers - 1)}>
        Take the last server out
      </MenuItem>
    </MenuPopup>
  </Menu>
);

const Actions = ({ servers, onChange }: ServersProps) => (
  <div className="flex flex-wrap gap-2">
    <Button className="@max-sm:flex-1" variant="outline">
      Edit
    </Button>
    <MoreMenu onChange={onChange} servers={servers} />
    <Button
      className="@max-sm:order-first @max-sm:w-full"
      disabled={servers === mostServers}
      icon={<PlusIcon aria-hidden="true" />}
      onClick={() => onChange(servers + 1)}
    >
      Place a server
    </Button>
  </div>
);

const factsOf = (servers: number) => [
  { name: 'servers', value: servers },
  { name: 'free units', value: rack.units - servers * rack.unitsPerServer },
  { name: 'kW of power', value: (servers * rack.kilowattsPerServer).toFixed(1) },
];

export function Button45() {
  const [servers, setServers] = useState(14);

  return (
    <Card className="@container w-full max-w-2xl">
      <CardPanel className="flex flex-col gap-5">
        <div className="flex items-center justify-between gap-4 @max-sm:flex-col @max-sm:items-stretch">
          <div>
            <p className="font-semibold text-lg leading-6">{rack.name}</p>
            <p aria-live="polite" className="text-muted-foreground text-sm tabular-nums">
              {servers * rack.unitsPerServer} of {rack.units} units used
            </p>
          </div>
          <Actions onChange={setServers} servers={servers} />
        </div>
        <dl className="grid grid-cols-3 divide-x rounded-lg bg-muted py-3">
          {factsOf(servers).map(({ name, value }) => (
            <div className="flex flex-col-reverse justify-end px-4 @max-sm:px-3" key={name}>
              <dt className="text-muted-foreground text-xs">{name}</dt>
              <dd className="font-semibold text-lg tabular-nums leading-6">{value}</dd>
            </div>
          ))}
        </dl>
      </CardPanel>
    </Card>
  );
}
