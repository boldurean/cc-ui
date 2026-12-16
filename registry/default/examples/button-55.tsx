'use client';

import { CalendarIcon, ChevronDownIcon, PackageIcon, TruckIcon } from 'lucide-react';
import { useEffect, useState } from 'react';
import { Avatar, AvatarFallback } from '@/registry/default/ui/avatar';
import { Button } from '@/registry/default/ui/button';
import {
  Frame,
  FrameFooter,
  FrameHeader,
  FramePanel,
  FrameTitle,
} from '@/registry/default/ui/frame';
import { Group, GroupSeparator } from '@/registry/default/ui/group';
import { Menu, MenuItem, MenuPopup, MenuTrigger } from '@/registry/default/ui/menu';

const shippingMs = 1000;

const bays = [5, 11, 17, 23, 29, 35];
const ports = [5, 10, 15, 20, 25, 30, 35, 40];

const ServerDrawing = () => (
  <svg aria-hidden="true" className="w-12" viewBox="0 0 48 18">
    <rect height="17" rx="2" width="47" x=".5" y=".5" />
    {bays.map((x) => (
      <rect
        className="fill-muted-foreground/32 stroke-none"
        height="9"
        key={x}
        rx=".75"
        width="4"
        x={x}
        y="4.5"
      />
    ))}
    <circle className="fill-muted-foreground stroke-none" cx="43" cy="9" r="1.25" />
  </svg>
);

const SwitchDrawing = () => (
  <svg aria-hidden="true" className="w-12" viewBox="0 0 48 12">
    <rect height="11" rx="2" width="47" x=".5" y=".5" />
    {ports.map((x) => (
      <rect
        className="fill-muted-foreground/48 stroke-none"
        height="4"
        key={x}
        rx=".5"
        width="3"
        x={x}
        y="4"
      />
    ))}
  </svg>
);

const CableDrawing = () => (
  <svg aria-hidden="true" className="w-12" viewBox="0 0 48 28">
    <path
      className="fill-none"
      d="M10 6h20a5 5 0 0 1 0 10H20a3.5 3.5 0 0 0 0 7h18"
      strokeWidth="1.5"
    />
    <rect height="7" rx="1.5" width="9" x="1.5" y="2.5" />
    <rect height="7" rx="1.5" width="9" x="37.5" y="19.5" />
  </svg>
);

const packed = [
  { code: 'SR-220', name: 'Rack server, 2U', count: 2, Drawing: ServerDrawing },
  { code: 'SW-480', name: 'Core switch, 48 ports', count: 1, Drawing: SwitchDrawing },
  { code: 'PC-204', name: 'Patch cable, 3 m', count: 48, Drawing: CableDrawing },
];

const pieces = packed.reduce((sum, { count }) => sum + count, 0);

const otherWays = [
  { id: 'tomorrow', name: 'Ship tomorrow', when: '10:00', Icon: CalendarIcon },
  { id: 'leeds', name: 'Ship from Leeds', when: 'Friday', Icon: TruckIcon },
  { id: 'hold', name: 'Hold at the dock', when: '', Icon: PackageIcon },
] as const;

const results = {
  now: 'On the van to Cork',
  tomorrow: 'Leaves tomorrow at 10:00',
  leeds: 'Leaves Leeds on Friday',
  hold: 'Stays at the dock',
};

type Way = keyof typeof results;

const Packed = () => (
  <Frame className="min-w-0 flex-1 @max-xl:w-full">
    <FrameHeader className="h-12 flex-row items-center justify-between px-4 py-0">
      <FrameTitle>Packed for Cork</FrameTitle>
      <p className="text-muted-foreground text-sm tabular-nums">{pieces} pieces</p>
    </FrameHeader>
    <FramePanel className="overflow-hidden p-0">
      <ul aria-label="Packed for Cork">
        {packed.map(({ code, name, count, Drawing }) => (
          <li className="flex items-center gap-3 border-t px-3.5 py-3 first:border-t-0" key={code}>
            <span className="grid h-11 w-16 shrink-0 place-items-center rounded-md bg-muted fill-background stroke-muted-foreground @max-xs:hidden">
              <Drawing />
            </span>
            <div className="min-w-0 flex-1">
              <p className="font-medium text-sm leading-5">{name}</p>
              <p className="text-muted-foreground text-xs leading-4">{code}</p>
            </div>
            <p className="shrink-0 text-muted-foreground text-sm tabular-nums">× {count}</p>
          </li>
        ))}
      </ul>
    </FramePanel>
  </Frame>
);

type ShipButtonProps = { way: Way | null; isSending: boolean; onShip: (way: Way) => void };

const ShipButton = ({ way, isSending, onShip }: ShipButtonProps) => (
  <Group aria-label="Ship the order" className="w-full">
    <Button
      className="flex-1 data-disabled:pointer-events-none"
      disabled={way === 'now'}
      focusableWhenDisabled
      loading={isSending}
      onClick={() => onShip('now')}
    >
      Ship order
    </Button>
    <GroupSeparator className="bg-primary/72" />
    <Menu>
      <MenuTrigger render={<Button aria-label="Other ways to ship" size="icon" />}>
        <ChevronDownIcon aria-hidden="true" />
      </MenuTrigger>
      <MenuPopup align="end" className="min-w-53">
        {otherWays.map(({ id, name, when, Icon }) => (
          <MenuItem disabled={isSending || way === id} key={id} onClick={() => onShip(id)}>
            <Icon aria-hidden="true" />
            {name}
            <span className="ms-auto ps-4 text-muted-foreground text-xs tabular-nums">{when}</span>
          </MenuItem>
        ))}
      </MenuPopup>
    </Menu>
  </Group>
);

const Driver = () => (
  <div className="flex items-center gap-3">
    <Avatar aria-hidden="true">
      <AvatarFallback className="bg-jade-500/12 text-jade-700 dark:bg-jade-400/16 dark:text-jade-300">
        TC
      </AvatarFallback>
    </Avatar>
    <div className="min-w-0">
      <p className="font-medium text-sm leading-5">Tim Collins</p>
      <p className="text-muted-foreground text-xs leading-4">Drives 2 h 40 min to Cork</p>
    </div>
  </div>
);

export function Button55() {
  const [way, setWay] = useState<Way | null>(null);
  const [sending, setSending] = useState<Way | null>(null);

  useEffect(() => {
    if (sending === null) return undefined;
    const timer = window.setTimeout(() => {
      setWay(sending);
      setSending(null);
    }, shippingMs);
    return () => window.clearTimeout(timer);
  }, [sending]);

  return (
    <div className="@container w-full max-w-2xl">
      <div className="flex items-start gap-3 @max-xl:flex-col">
        <Packed />
        <Frame className="w-62 shrink-0 @max-xl:w-full">
          <FrameHeader className="h-12 flex-row items-center px-4 py-0">
            <FrameTitle>The van leaves at 16:30</FrameTitle>
          </FrameHeader>
          <FramePanel className="flex flex-col gap-3.5 p-3">
            <Driver />
            <ShipButton isSending={sending !== null} onShip={setSending} way={way} />
          </FramePanel>
          <FrameFooter className="px-4 py-3">
            <p aria-live="polite" className="text-muted-foreground text-sm tabular-nums">
              {way === null ? 'Not shipped yet' : results[way]}
            </p>
          </FrameFooter>
        </Frame>
      </div>
    </div>
  );
}
