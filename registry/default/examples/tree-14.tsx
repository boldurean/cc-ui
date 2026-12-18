'use client';

import { DatabaseIcon, GlobeIcon, MailIcon, ServerIcon, ShoppingCartIcon } from 'lucide-react';
import { useState } from 'react';
import {
  Card,
  CardDescription,
  CardHeader,
  CardPanel,
  CardTitle,
} from '@/registry/default/ui/card';
import { Tree, TreeItem } from '@/registry/default/ui/tree';

type Service = { name: string; icon: React.ReactNode; people: number; inside?: Service[] };

const services: Service[] = [
  {
    name: 'SR-220',
    icon: <ServerIcon />,
    people: 0,
    inside: [
      {
        name: 'Order database',
        icon: <DatabaseIcon />,
        people: 0,
        inside: [
          { name: 'Web shop', icon: <ShoppingCartIcon />, people: 340 },
          { name: 'Order page', icon: <GlobeIcon />, people: 52 },
        ],
      },
      { name: 'Mail', icon: <MailIcon />, people: 610 },
    ],
  },
];

const everyOne = (from: Service[]): Service[] =>
  from.flatMap((service) => [service, ...everyOne(service.inside ?? [])]);

const peopleIn = (service: Service): number =>
  everyOne([service]).reduce((sum, { people }) => sum + people, 0);

const Item = ({ service }: { service: Service }) => (
  <TreeItem
    end={peopleIn(service).toLocaleString('en-US')}
    icon={service.icon}
    label={service.name}
    value={service.name}
  >
    {service.inside?.map((one) => (
      <Item key={one.name} service={one} />
    ))}
  </TreeItem>
);

export function Tree14() {
  const [value, setValue] = useState('Order database');
  const service = everyOne(services).find(({ name }) => name === value);
  const people = service === undefined ? 0 : peopleIn(service);

  return (
    <Card className="w-full max-w-sm">
      <CardHeader>
        <CardTitle>What stops with it</CardTitle>
        <CardDescription aria-live="polite">
          Without {value}, {people} people cannot work
        </CardDescription>
      </CardHeader>
      <CardPanel className="min-h-74 px-2 pb-2">
        <Tree
          aria-label="Services"
          defaultOpen={['SR-220', 'Order database']}
          onValueChange={setValue}
          value={value}
        >
          {services.map((one) => (
            <Item key={one.name} service={one} />
          ))}
        </Tree>
      </CardPanel>
    </Card>
  );
}
