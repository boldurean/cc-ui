'use client';

import { useState } from 'react';
import { Badge } from '@/registry/default/ui/badge';
import { Button } from '@/registry/default/ui/button';
import {
  ResizableHandle,
  ResizablePanel,
  ResizablePanelGroup,
  useResizablePanel,
} from '@/registry/default/ui/resizable';

const servers = [
  { name: 'Server 1', failed: [] as number[] },
  { name: 'Server 2', failed: [4] },
  { name: 'Server 3', failed: [] as number[] },
];

const disks = [1, 2, 3, 4, 5, 6, 7, 8];

type DiskProps = { number: number; isFailed: boolean; isOpen: boolean; onOpen: () => void };

const Disk = ({ number, isFailed, isOpen, onOpen }: DiskProps) => (
  <button
    aria-label={`Disk ${number}${isFailed ? ', failed' : ''}`}
    aria-pressed={isOpen}
    className="flex h-full min-w-0 flex-1 flex-col items-center justify-between rounded-sm border bg-background py-2 text-xs outline-none hover:border-foreground/24 focus-visible:ring-2 focus-visible:ring-ring aria-pressed:border-foreground"
    onClick={onOpen}
    type="button"
  >
    <span className="text-muted-foreground tabular-nums">{number}</span>
    <span className={`size-1.5 rounded-full ${isFailed ? 'bg-destructive' : 'bg-success'}`} />
  </button>
);

export function Resizable18() {
  const list = useResizablePanel({ defaultSize: 170, maxSize: 260, minSize: 130 });
  const facts = useResizablePanel({ defaultSize: 120, maxSize: 160, minSize: 92 });
  const [name, setName] = useState('Server 2');
  const [disk, setDisk] = useState(4);
  const failed = servers.find((server) => server.name === name)?.failed ?? [];
  const isFailed = failed.includes(disk);

  return (
    <ResizablePanelGroup className="@lg/resizable:h-80">
      <ResizablePanel className="gap-0.5 p-1.5" panel={list}>
        {servers.map((server) => (
          <Button
            aria-current={server.name === name ? 'true' : undefined}
            className="justify-start font-normal aria-[current=true]:bg-accent aria-[current=true]:font-medium"
            key={server.name}
            onClick={() => setName(server.name)}
            variant="ghost"
          >
            {server.name}
            {server.failed.length > 0 && (
              <span className="ms-auto size-1.5 rounded-full bg-destructive">
                <span className="sr-only">A disk failed</span>
              </span>
            )}
          </Button>
        ))}
      </ResizablePanel>
      <ResizableHandle aria-label="Width of the server list" panel={list} />
      <ResizablePanel minSize={280}>
        <ResizablePanelGroup className="h-80 @lg/resizable:h-full" orientation="vertical">
          <ResizablePanel className="p-5" minSize={130}>
            <h3 className="font-semibold text-sm">Front of {name.toLowerCase()}</h3>
            <div className="mt-3 flex max-h-28 min-h-14 flex-1 gap-1 rounded-lg bg-muted p-1.5">
              {disks.map((number) => (
                <Disk
                  isFailed={failed.includes(number)}
                  isOpen={number === disk}
                  key={number}
                  number={number}
                  onOpen={() => setDisk(number)}
                />
              ))}
            </div>
          </ResizablePanel>
          <ResizableHandle aria-label="Height of the disk" panel={facts} />
          <ResizablePanel className="justify-center px-5" panel={facts}>
            <div className="flex items-center justify-between gap-3">
              <h3 className="font-semibold">Disk {disk}</h3>
              <Badge variant={isFailed ? 'error' : 'success'}>
                {isFailed ? 'Failed' : 'Working'}
              </Badge>
            </div>
            <p className="mt-1 truncate text-muted-foreground text-sm">
              {isFailed ? 'Pull it out, and put a new one in.' : 'SSD, 960 GB, 38% full'}
            </p>
          </ResizablePanel>
        </ResizablePanelGroup>
      </ResizablePanel>
    </ResizablePanelGroup>
  );
}
