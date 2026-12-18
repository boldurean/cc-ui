'use client';

import { Building2Icon, HardDriveIcon, ServerIcon } from 'lucide-react';
import { useState } from 'react';
import {
  DescriptionItem,
  DescriptionLabel,
  DescriptionList,
  DescriptionValue,
} from '@/registry/default/ui/description-list';
import {
  ResizableHandle,
  ResizablePanel,
  ResizablePanelGroup,
  useResizablePanel,
} from '@/registry/default/ui/resizable';
import { Tree, TreeItem } from '@/registry/default/ui/tree';

type Fact = [label: string, value: string];
type Place = { id: string; name: string; facts: Fact[]; inside?: Place[] };

const places: Place[] = [
  {
    id: 'dublin',
    name: 'Dublin',
    facts: [
      ['Racks', '2'],
      ['Servers', '4'],
      ['On call', 'Tim Collins'],
    ],
    inside: [
      {
        id: 'a4',
        name: 'Rack A4',
        facts: [
          ['Free units', '12 of 42'],
          ['Power', '1.6 kW'],
          ['Key', 'Front desk'],
        ],
        inside: [
          {
            id: 'sr-110',
            name: 'SR-110',
            facts: [
              ['Address', '10.4.12.10'],
              ['Unit', '18'],
              ['Disk', '34% full'],
            ],
          },
          {
            id: 'sr-440',
            name: 'SR-440',
            facts: [
              ['Address', '10.4.12.40'],
              ['Unit', '16'],
              ['Disk', '91% full'],
            ],
          },
        ],
      },
      {
        id: 'a5',
        name: 'Rack A5',
        facts: [
          ['Free units', '30 of 42'],
          ['Power', '0.7 kW'],
          ['Key', 'Front desk'],
        ],
        inside: [
          {
            id: 'sr-118',
            name: 'SR-118',
            facts: [
              ['Address', '10.4.12.18'],
              ['Unit', '4'],
              ['Disk', '12% full'],
            ],
          },
        ],
      },
    ],
  },
];

const icons = [
  <Building2Icon key="site" />,
  <ServerIcon key="rack" />,
  <HardDriveIcon key="server" />,
];

const everyPlace = (from: Place[]): Place[] =>
  from.flatMap((place) => [place, ...everyPlace(place.inside ?? [])]);

const Item = ({ place, level = 0 }: { place: Place; level?: number }) => (
  <TreeItem icon={icons.at(level)} label={place.name} value={place.id}>
    {place.inside?.map((one) => (
      <Item key={one.id} level={level + 1} place={one} />
    ))}
  </TreeItem>
);

export function Tree5() {
  const side = useResizablePanel({ defaultSize: 240, maxSize: 340, minSize: 180 });
  const [value, setValue] = useState('sr-440');
  const open = everyPlace(places).find(({ id }) => id === value);

  return (
    <ResizablePanelGroup className="@lg/resizable:h-72">
      <ResizablePanel className="p-1.5" panel={side}>
        <Tree
          aria-label="Places"
          defaultOpen={['dublin', 'a4', 'a5']}
          onValueChange={setValue}
          value={value}
        >
          {places.map((place) => (
            <Item key={place.id} place={place} />
          ))}
        </Tree>
      </ResizablePanel>
      <ResizableHandle aria-label="Width of the places" panel={side} />
      <ResizablePanel className="px-5 py-4" minSize={240}>
        <h3 className="font-semibold">{open?.name}</h3>
        <DescriptionList className="mt-1">
          {open?.facts.map(([label, text]) => (
            <DescriptionItem key={label}>
              <DescriptionLabel>{label}</DescriptionLabel>
              <DescriptionValue>{text}</DescriptionValue>
            </DescriptionItem>
          ))}
        </DescriptionList>
      </ResizablePanel>
    </ResizablePanelGroup>
  );
}
