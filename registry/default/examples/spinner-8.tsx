'use client';

import { useEffect, useState } from 'react';
import { Button } from '@/registry/default/ui/button';
import {
  Frame,
  FrameFooter,
  FrameHeader,
  FramePanel,
  FrameTitle,
} from '@/registry/default/ui/frame';
import { RadioGroupPrimitive, RadioPrimitive } from '@/registry/default/ui/radio-group';
import { Spinner } from '@/registry/default/ui/spinner';

// The bigger a device, the taller its row, as in the rack.
const devices = [
  { id: 'switch', name: 'Core switch', place: 'Unit 42', front: 'ports', height: 'h-11' },
  { id: 'firewall', name: 'Firewall', place: 'Unit 41', front: 'bar', height: 'h-11' },
  { id: 'gpu', name: 'GPU server, 4U', place: 'Units 37–40', front: 'drives', height: 'h-18' },
  {
    id: 'server-35',
    name: 'Rack server, 2U',
    place: 'Units 35–36',
    front: 'drives',
    height: 'h-14',
  },
  {
    id: 'server-33',
    name: 'Rack server, 2U',
    place: 'Units 33–34',
    front: 'drives',
    height: 'h-14',
  },
  { id: 'server-32', name: 'Rack server, 1U', place: 'Unit 32', front: 'drives', height: 'h-11' },
] as const;

type Device = (typeof devices)[number];
type DeviceId = Device['id'];

const restartTime = 5000;

const clock = (minutes: number) =>
  `${Math.floor(minutes / 60)}:${String(minutes % 60).padStart(2, '0')}`;

const fronts = {
  ports: (
    <path
      d="M2 3h.01M9 3h.01M16 3h.01M23 3h.01M30 3h.01M37 3h.01M2 12h.01M9 12h.01M16 12h.01M23 12h.01M30 12h.01M37 12h.01"
      strokeLinecap="square"
      strokeWidth="4"
    />
  ),
  bar: <path d="M2 8h37" strokeLinecap="round" strokeWidth="4" />,
  drives: (
    <path
      className="fill-background"
      d="M.5.5h7v15h-7zM11.5.5h7v15h-7zM22.5.5h7v15h-7zM33.5.5h7v15h-7z"
    />
  ),
};

const Front = ({ front }: Pick<Device, 'front'>) => (
  <svg
    aria-hidden="true"
    className="h-4 w-10.25 shrink-0 fill-none stroke-foreground/36 in-data-checked:stroke-primary/40"
    viewBox="0 0 41 16"
  >
    {fronts[front]}
  </svg>
);

const Light = () => (
  <>
    <span aria-hidden="true" className="size-2 rounded-full bg-success" />
    <span className="sr-only">, running</span>
  </>
);

type DeviceRowProps = { device: Device; note: string; restarting: boolean };

const DeviceRow = ({ device, note, restarting }: DeviceRowProps) => (
  <RadioPrimitive.Root
    className={`flex cursor-pointer items-center gap-3 rounded-sm border bg-muted px-3 text-start outline-none transition-colors hover:border-foreground/20 focus-visible:ring-2 focus-visible:ring-ring data-checked:border-primary data-checked:bg-primary/5 ${device.height}`}
    value={device.id}
  >
    <Front front={device.front} />
    <span className="min-w-0 flex-1">
      <span className="block font-medium text-sm leading-5">{device.name}</span>
      <span className="block text-muted-foreground text-xs tabular-nums leading-4">{note}</span>
    </span>
    <span className="grid size-4 shrink-0 place-items-center">
      {restarting ? <Spinner aria-hidden="true" className="text-primary" /> : <Light />}
    </span>
  </RadioPrimitive.Root>
);

export function Spinner8() {
  const [picked, setPicked] = useState<DeviceId>('server-35');
  const [restarting, setRestarting] = useState<DeviceId | null>('server-35');
  const [back, setBack] = useState<Partial<Record<DeviceId, string>>>({});
  // Minutes since midnight, so 848 is 14:08.
  const [minute, setMinute] = useState(848);
  const running = devices.filter(({ id }) => id !== restarting).length;

  useEffect(() => {
    if (restarting === null) return undefined;
    const answer = window.setTimeout(() => {
      setBack((times) => ({ ...times, [restarting]: clock(minute + 2) }));
      setMinute(minute + 3);
      setRestarting(null);
    }, restartTime);
    return () => window.clearTimeout(answer);
  }, [restarting, minute]);

  const noteOf = ({ id, place }: Device) => {
    if (id === restarting) return `Restarting since ${clock(minute)}`;
    return back[id] === undefined ? place : `Back since ${back[id]}`;
  };

  return (
    <Frame className="w-full max-w-82">
      <FrameHeader className="h-12 flex-row items-center justify-between px-4 py-0">
        <FrameTitle>Rack B2</FrameTitle>
        <p className="text-muted-foreground text-sm">Dublin, Hall 1</p>
      </FrameHeader>
      <FramePanel className="p-2">
        <RadioGroupPrimitive
          aria-label="Device"
          className="flex flex-col gap-1"
          onValueChange={setPicked}
          value={picked}
        >
          {devices.map((device) => (
            <DeviceRow
              device={device}
              key={device.id}
              note={noteOf(device)}
              restarting={device.id === restarting}
            />
          ))}
        </RadioGroupPrimitive>
      </FramePanel>
      <FrameFooter className="flex items-center justify-between gap-4 ps-4 pe-1 pt-2 pb-1">
        <p aria-live="polite" className="text-muted-foreground text-sm">
          {running} of {devices.length} are running
        </p>
        <Button
          disabled={restarting !== null}
          focusableWhenDisabled
          onClick={() => setRestarting(picked)}
          variant="outline"
        >
          Restart
        </Button>
      </FrameFooter>
    </Frame>
  );
}
