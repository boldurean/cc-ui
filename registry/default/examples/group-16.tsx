'use client';

import { MinusIcon, PlusIcon } from 'lucide-react';
import { useState } from 'react';
import { Button } from '@/registry/default/ui/button';
import { Frame, FrameHeader, FramePanel, FrameTitle } from '@/registry/default/ui/frame';
import { Group, GroupSeparator } from '@/registry/default/ui/group';

const step = 20;
const smallest = 60;
const largest = 140;

const units = [
  { name: 'Switch', height: 'h-5' },
  { name: 'Patch panel', height: 'h-5' },
  { name: 'Server 1', height: 'h-9' },
  { name: 'Server 2', height: 'h-9' },
  { name: 'Storage', height: 'h-12' },
];

const ports = [1, 2, 3, 4];

const RackPlan = ({ zoom }: { zoom: number }) => (
  <ul
    aria-label="Rack B4 from top to bottom"
    className="flex w-36 flex-col gap-0.5 rounded-lg border bg-background p-1 transition-[scale] duration-200 ease-out motion-reduce:transition-none"
    style={{ scale: zoom / 100 }}
  >
    {units.map(({ name, height }) => (
      <li
        className={`flex items-center justify-between rounded-sm bg-muted px-1.5 text-[.625rem] ${height}`}
        key={name}
      >
        {name}
        <span aria-hidden="true" className="flex gap-0.5">
          {ports.map((port) => (
            <span className="size-1 rounded-[1px] bg-foreground/24" key={port} />
          ))}
        </span>
      </li>
    ))}
  </ul>
);

type ZoomProps = { zoom: number; onZoom: (zoom: number) => void };

const ZoomControls = ({ zoom, onZoom }: ZoomProps) => (
  <Group aria-label="Zoom">
    <Button
      aria-label="Zoom out"
      disabled={zoom === smallest}
      onClick={() => onZoom(zoom - step)}
      size="icon-sm"
      variant="outline"
    >
      <MinusIcon aria-hidden="true" />
    </Button>
    <GroupSeparator />
    <Button
      aria-label={`${zoom}%, set back to 100%`}
      className="w-16 tabular-nums sm:w-14"
      onClick={() => onZoom(100)}
      size="sm"
      variant="outline"
    >
      {zoom}%
    </Button>
    <GroupSeparator />
    <Button
      aria-label="Zoom in"
      disabled={zoom === largest}
      onClick={() => onZoom(zoom + step)}
      size="icon-sm"
      variant="outline"
    >
      <PlusIcon aria-hidden="true" />
    </Button>
  </Group>
);

export function Group16() {
  const [zoom, setZoom] = useState(80);

  return (
    <Frame className="w-full max-w-82">
      <FrameHeader className="h-12 flex-row items-center justify-between ps-4 pe-2 py-0">
        <FrameTitle>Rack B4</FrameTitle>
        <ZoomControls onZoom={setZoom} zoom={zoom} />
        <output className="sr-only">Zoom {zoom}%</output>
      </FrameHeader>
      <FramePanel className="flex h-68 items-center justify-center overflow-hidden p-0">
        <RackPlan zoom={zoom} />
      </FramePanel>
    </Frame>
  );
}
