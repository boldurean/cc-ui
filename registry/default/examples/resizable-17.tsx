'use client';

import { useState } from 'react';
import { Button } from '@/registry/default/ui/button';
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

const sites = [
  {
    name: 'Dublin',
    servers: [
      { name: 'SR-110', rack: 'A6', address: '10.4.12.10', load: '34%' },
      { name: 'SR-118', rack: 'A7', address: '10.4.12.18', load: '12%' },
      { name: 'SR-440', rack: 'D2', address: '10.4.12.40', load: '81%' },
    ],
  },
  {
    name: 'Leeds',
    servers: [
      { name: 'SR-220', rack: 'B4', address: '10.6.3.20', load: '47%' },
      { name: 'SR-512', rack: 'B5', address: '10.6.3.12', load: '9%' },
    ],
  },
  {
    name: 'Cork',
    servers: [{ name: 'SR-305', rack: 'A1', address: '10.8.1.5', load: '55%' }],
  },
];

type ColumnProps = {
  title: string;
  names: string[];
  openName?: string;
  onOpen: (name: string) => void;
};

const Column = ({ title, names, openName, onOpen }: ColumnProps) => (
  <>
    <h3 className="px-2.5 pt-2 pb-1.5 text-muted-foreground text-sm">{title}</h3>
    {names.map((name) => (
      <Button
        aria-current={name === openName ? 'true' : undefined}
        className="justify-start font-normal aria-[current=true]:bg-accent aria-[current=true]:font-medium"
        key={name}
        onClick={() => onOpen(name)}
        variant="ghost"
      >
        {name}
      </Button>
    ))}
  </>
);

export function Resizable17() {
  const left = useResizablePanel({ defaultSize: 150, maxSize: 220, minSize: 110 });
  const middle = useResizablePanel({ defaultSize: 170, maxSize: 260, minSize: 120 });
  const [siteName, setSiteName] = useState('Dublin');
  const [serverName, setServerName] = useState('SR-440');
  const site = sites.find(({ name }) => name === siteName);
  const server = site?.servers.find(({ name }) => name === serverName) ?? site?.servers.at(0);

  return (
    <ResizablePanelGroup className="@lg/resizable:h-64">
      <ResizablePanel className="gap-0.5 p-1.5" panel={left}>
        <Column
          names={sites.map(({ name }) => name)}
          onOpen={setSiteName}
          openName={siteName}
          title="Sites"
        />
      </ResizablePanel>
      <ResizableHandle aria-label="Width of the sites" panel={left} />
      <ResizablePanel className="gap-0.5 p-1.5" panel={middle}>
        <Column
          names={site?.servers.map(({ name }) => name) ?? []}
          onOpen={setServerName}
          openName={server?.name}
          title="Servers"
        />
      </ResizablePanel>
      <ResizableHandle aria-label="Width of the servers" panel={middle} />
      <ResizablePanel className="px-5 py-4" minSize={210}>
        <h3 className="font-semibold">{server?.name}</h3>
        <DescriptionList className="mt-1">
          <DescriptionItem>
            <DescriptionLabel>Rack</DescriptionLabel>
            <DescriptionValue>{server?.rack}</DescriptionValue>
          </DescriptionItem>
          <DescriptionItem>
            <DescriptionLabel>Address</DescriptionLabel>
            <DescriptionValue>{server?.address}</DescriptionValue>
          </DescriptionItem>
          <DescriptionItem>
            <DescriptionLabel>Load</DescriptionLabel>
            <DescriptionValue>{server?.load}</DescriptionValue>
          </DescriptionItem>
        </DescriptionList>
      </ResizablePanel>
    </ResizablePanelGroup>
  );
}
