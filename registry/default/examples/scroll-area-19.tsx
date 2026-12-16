'use client';

import { useEffect, useRef, useState, type MouseEvent, type UIEvent } from 'react';
import { Button } from '@/registry/default/ui/button';
import {
  Frame,
  FrameFooter,
  FrameHeader,
  FramePanel,
  FrameTitle,
} from '@/registry/default/ui/frame';
import { ScrollArea } from '@/registry/default/ui/scroll-area';

// `top` is the highest unit of a device, `size` is how many units it takes.
const devices = [
  { top: 42, size: 1, name: 'Patch panel', id: 'PP-024' },
  { top: 41, size: 1, name: 'Patch panel', id: 'PP-024' },
  { top: 40, size: 1, name: 'Switch, 48 ports', id: 'SW-048' },
  { top: 37, size: 1, name: 'Rack server, 1U', id: 'SR-110' },
  { top: 36, size: 1, name: 'Rack server, 1U', id: 'SR-110' },
  { top: 35, size: 1, name: 'Rack server, 1U', id: 'SR-110' },
  { top: 34, size: 1, name: 'Rack server, 1U', id: 'SR-110' },
  { top: 33, size: 2, name: 'Rack server, 2U', id: 'SR-220' },
  { top: 31, size: 2, name: 'Rack server, 2U', id: 'SR-220' },
  { top: 29, size: 2, name: 'Rack server, 2U', id: 'SR-220' },
  { top: 27, size: 4, name: 'Storage, 4U', id: 'ST-400' },
  { top: 23, size: 1, name: 'Rack server, 1U', id: 'SR-110' },
  { top: 22, size: 1, name: 'Rack server, 1U', id: 'SR-110' },
  { top: 21, size: 2, name: 'Rack server, 2U', id: 'SR-220' },
  { top: 15, size: 2, name: 'Rack server, 2U', id: 'SR-220' },
  { top: 13, size: 2, name: 'Rack server, 2U', id: 'SR-220' },
  { top: 11, size: 2, name: 'Rack server, 2U', id: 'SR-220' },
  { top: 4, size: 2, name: 'Tape drive, 2U', id: 'TD-200' },
  { top: 2, size: 2, name: 'Battery, 2U', id: 'BT-200' },
];
const gpuServer = { top: 19, size: 4, name: 'GPU server, 4U', id: 'GP-440' };

type Device = typeof gpuServer;

const units = Array.from({ length: 42 }, (_, step) => 42 - step);
const used = devices.reduce((sum, { size }) => sum + size, 0);

// Pixels: one unit in the rack, the same unit on the map, the space above the rack, the view.
const unit = 20;
const mapUnit = 5;
const space = 8;
const view = 264;

// One pixel stays free, so two devices never touch.
const placeOf = ({ top, size }: Device, height: number) => ({
  top: (units.length - top) * height,
  height: size * height - 1,
});
const middleOf = (device: Device) => {
  const { top, height } = placeOf(device, unit);
  return space + top + height / 2;
};
const start = middleOf(gpuServer) - view / 2;

const unitsOf = ({ top, size }: Device) =>
  size === 1 ? `unit ${top}` : `units ${top - size + 1} to ${top}`;

const box = 'absolute inset-x-1 flex items-center rounded-sm border bg-clip-padding';
const marked =
  'border-primary bg-[color-mix(in_srgb,var(--background),var(--primary)_8%)] text-primary';

const DeviceBox = ({ device, isNew = false }: { device: Device; isNew?: boolean }) => (
  <li
    className={`${box} gap-2 px-2.5 text-xs @max-xs:px-1.5 leading-4 ${isNew ? marked : 'bg-background'}`}
    style={placeOf(device, unit)}
  >
    <span
      aria-hidden="true"
      className={`size-1.5 shrink-0 rounded-full @max-xs:hidden ${isNew ? 'bg-primary' : 'bg-foreground/24'}`}
    />
    <span className="min-w-0 flex-1 truncate font-medium">{device.name}</span>
    <span className="sr-only">, {unitsOf(device)}</span>
    <span className={`@max-md:hidden ${isNew ? '' : 'text-muted-foreground'}`}>{device.id}</span>
  </li>
);

const FreePlace = () => (
  <li
    className={`${box} justify-center border-dashed px-2 text-center font-medium text-sm ${marked}`}
    style={placeOf(gpuServer, unit)}
  >
    Free, {unitsOf(gpuServer)}
  </li>
);

const Rack = ({ placed }: { placed: boolean }) => (
  <div className="flex gap-2 py-2 ps-3 pe-5 @max-md:pe-3">
    <div aria-hidden="true" className="w-5 text-right text-muted-foreground text-xs tabular-nums">
      {units.map((number) => (
        <p
          className={`h-5 leading-5 ${number > gpuServer.top - gpuServer.size && number <= gpuServer.top ? 'font-medium text-primary' : ''}`}
          key={number}
        >
          {number}
        </p>
      ))}
    </div>
    <ul aria-label="Rack B4, from the top" className="relative min-w-0 flex-1 bg-foreground/8">
      {devices.map((device) => (
        <DeviceBox device={device} key={device.top} />
      ))}
      {placed ? <DeviceBox device={gpuServer} isNew /> : <FreePlace />}
    </ul>
  </div>
);

type RackMapProps = { scrolled: number; onJump: (middle: number) => void };

const RackMap = ({ scrolled, onJump }: RackMapProps) => {
  const jump = ({ clientY, currentTarget, detail }: MouseEvent<HTMLButtonElement>) => {
    const pressed =
      space + (clientY - currentTarget.getBoundingClientRect().top) * (unit / mapUnit);
    // A press from the keyboard has no place on the map, so it goes to the marked one.
    onJump(detail === 0 ? middleOf(gpuServer) : pressed);
  };

  return (
    <div className="flex w-33 shrink-0 items-center justify-center border-s @max-md:w-16">
      <button
        aria-label="Jump to a place in the rack"
        className="relative w-16 cursor-pointer rounded-sm bg-foreground/8 outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-8 focus-visible:ring-offset-background @max-md:w-8"
        onClick={jump}
        style={{ height: units.length * mapUnit }}
        type="button"
      >
        {devices.map((device) => (
          <span
            className="absolute inset-x-0.5 bg-background"
            key={device.top}
            style={placeOf(device, mapUnit)}
          />
        ))}
        <span
          className="absolute inset-x-0.5 rounded-[.125rem] bg-primary"
          style={placeOf(gpuServer, mapUnit)}
        />
        <span
          className="absolute -inset-x-1.5 rounded-md border-2 border-foreground"
          style={{
            top: ((scrolled - space) * mapUnit) / unit,
            height: (view * mapUnit) / unit,
          }}
        />
      </button>
    </div>
  );
};

const viewportIn = (area: HTMLElement | null) =>
  area?.querySelector('[data-slot=scroll-area-viewport]');

export function ScrollArea19() {
  const rack = useRef<HTMLDivElement>(null);
  const [scrolled, setScrolled] = useState(start);
  const [placed, setPlaced] = useState(false);
  const free = units.length - used - (placed ? gpuServer.size : 0);

  const show = (middle: number) => viewportIn(rack.current)?.scrollTo({ top: middle - view / 2 });

  // Opens at the free place, without a ride through the rack.
  useEffect(() => {
    viewportIn(rack.current)?.scrollTo({ top: start, behavior: 'instant' });
  }, []);

  const follow = ({ target }: UIEvent) => {
    if (target instanceof HTMLElement) setScrolled(target.scrollTop);
  };

  const place = () => {
    setPlaced(!placed);
    show(middleOf(gpuServer));
  };

  return (
    <Frame className="@container w-full max-w-2xl">
      <FrameHeader className="h-12 flex-row items-center justify-between gap-3 px-4 py-0">
        <FrameTitle>Rack B4</FrameTitle>
        <p className="text-muted-foreground text-sm tabular-nums">
          {free} of {units.length} units free
        </p>
      </FrameHeader>
      <FramePanel className="p-0">
        <div className="flex" ref={rack} style={{ height: view }}>
          <ScrollArea
            className="min-w-0 flex-1 rounded-s-[calc(var(--radius-xl)-1px)] motion-safe:**:data-[slot=scroll-area-viewport]:scroll-smooth"
            onScrollCapture={follow}
            scrollFade
          >
            <Rack placed={placed} />
          </ScrollArea>
          <RackMap onJump={show} scrolled={scrolled} />
        </div>
      </FramePanel>
      <FrameFooter className="flex items-center justify-between gap-4 ps-4 pe-1 pt-2 pb-1">
        <p aria-live="polite" className="text-muted-foreground text-sm">
          {placed
            ? `The GPU server is in ${unitsOf(gpuServer)}`
            : 'A GPU server needs 4 units in a row'}
        </p>
        <Button className="min-w-27" onClick={place} variant={placed ? 'outline' : 'default'}>
          {placed ? 'Take it out' : 'Place it here'}
        </Button>
      </FrameFooter>
    </Frame>
  );
}
