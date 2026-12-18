'use client';

import {
  ResizableHandle,
  ResizablePanel,
  ResizablePanelGroup,
  useResizablePanel,
} from '@/registry/default/ui/resizable';

const racks = [
  { name: 'Today', servers: ['Server 1, unit 14', 'Server 2, unit 12', 'Server 3, unit 10'] },
  {
    name: 'After the move',
    servers: ['Server 1, unit 20', 'Server 2, unit 18', 'Server 3, unit 16'],
  },
];

type RackProps = { rack: (typeof racks)[number] | undefined };

const Rack = ({ rack }: RackProps) => (
  <>
    <h3 className="font-semibold text-sm">{rack?.name}</h3>
    <ul className="mt-3 flex flex-col gap-1.5">
      {rack?.servers.map((server) => (
        <li className="truncate rounded-md bg-muted px-3 py-2 text-sm" key={server}>
          {server}
        </li>
      ))}
    </ul>
  </>
);

export function Resizable4() {
  const first = useResizablePanel({ minSize: 180 });

  return (
    <ResizablePanelGroup>
      <ResizablePanel className="p-5" panel={first}>
        <Rack rack={racks.at(0)} />
      </ResizablePanel>
      <ResizableHandle aria-label="Width of the first rack" panel={first} />
      <ResizablePanel className="p-5" minSize={180}>
        <Rack rack={racks.at(1)} />
      </ResizablePanel>
    </ResizablePanelGroup>
  );
}
