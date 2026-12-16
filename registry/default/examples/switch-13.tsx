'use client';

import { useState } from 'react';
import { Avatar, AvatarFallback } from '@/registry/default/ui/avatar';
import { Field, FieldDescription, FieldLabel } from '@/registry/default/ui/field';
import { Frame, FrameHeader, FramePanel, FrameTitle } from '@/registry/default/ui/frame';
import { Switch } from '@/registry/default/ui/switch';

const notes = {
  earlier: 'On since 9:10. New tickets wait.',
  now: 'On from now. New tickets wait.',
  off: 'Off. New tickets come through.',
};

const tickets = [
  {
    name: 'One fan is loud',
    person: 'Anthony Quane',
    initials: 'AQ',
    time: '9:24',
    color: 'bg-azure-500/12 text-azure-700 dark:bg-azure-400/16 dark:text-azure-300',
  },
  {
    name: 'Add two disks',
    person: 'Michael Lever',
    initials: 'ML',
    time: '10:05',
    color: 'bg-iris-500/12 text-iris-700 dark:bg-iris-400/16 dark:text-iris-300',
  },
];

const spread = (count: number, start: number, step: number) =>
  Array.from({ length: count }, (_, place) => start + place * step);

const Ports = ({ y }: { y: number }) => (
  <g>
    <rect className="fill-muted" height="13" rx="2" width="148" x="26" y={y} />
    {spread(14, 33, 9.8).map((x) => (
      <rect height="5" key={x} rx="1" width="5" x={x} y={y + 4} />
    ))}
  </g>
);

const FlatServer = ({ y }: { y: number }) => (
  <g>
    <rect className="fill-muted" height="13" rx="2" width="148" x="26" y={y} />
    <path d={`M34 ${y + 6.5}h26m6 0h26m6 0h26m6 0h26`} strokeLinecap="round" strokeWidth="3" />
    <circle className="fill-success stroke-none" cx="166" cy={y + 6.5} r="1.5" />
  </g>
);

const DiskServer = () => (
  <g>
    <rect className="fill-muted" height="28" rx="2" width="148" x="26" y="134" />
    {spread(12, 33, 10.6).map((x) => (
      <rect height="18" key={x} rx="1" width="7" x={x} y="139" />
    ))}
    <circle className="fill-success stroke-none" cx="166" cy="142" r="1.5" />
  </g>
);

const Fans = () => (
  <g>
    <rect className="fill-muted" height="58" rx="2" width="148" x="26" y="166" />
    {spread(4, 47, 35.3).map((x) => (
      <g key={x}>
        <circle cx={x} cy="195" r="14" />
        <circle className="fill-muted" cx={x} cy="195" r="4.5" />
      </g>
    ))}
  </g>
);

// Drawn pulled out. Scaled down, it is as wide as the devices around it.
const PickedServer = ({ out }: { out: boolean }) => (
  <g
    className={`origin-center transition-[scale] duration-200 [transform-box:fill-box] *:[vector-effect:non-scaling-stroke] motion-reduce:transition-none ${out ? 'stroke-primary' : 'scale-x-75 scale-y-81'}`}
  >
    <rect height="34.5" rx="4" width="198.5" x=".75" y="92.75" />
    <rect
      className={out ? 'fill-primary/6' : 'fill-muted'}
      height="34.5"
      rx="4"
      width="198.5"
      x=".75"
      y="92.75"
    />
    {spread(12, 14, 13.4).map((x) => (
      <rect height="22" key={x} rx="1.5" width="9" x={x} y="99" />
    ))}
    <circle
      className={`stroke-none ${out ? 'fill-primary' : 'fill-success'}`}
      cx="186"
      cy="103"
      r="2"
    />
  </g>
);

const Rack = ({ out }: { out: boolean }) => (
  <svg
    aria-hidden="true"
    className="w-50 fill-background stroke-muted-foreground/64 @max-lg:h-44 @max-lg:w-auto"
    viewBox="0 0 200 248"
  >
    <rect height="246" rx="5" width="184" x="8" y="1" />
    <path className="opacity-50" d="M22 1v246M178 1v246" />
    <Ports y={10} />
    <Ports y={27} />
    <FlatServer y={56} />
    <FlatServer y={73} />
    <DiskServer />
    <Fans />
    <PickedServer out={out} />
  </svg>
);

const Tickets = () => (
  <ul>
    {tickets.map(({ name, person, initials, time, color }) => (
      <li className="flex items-center gap-3 px-4 py-2" key={name}>
        <Avatar aria-hidden="true" className="[--avatar-size:--spacing(7)]">
          <AvatarFallback className={`text-[.625rem] ${color}`}>{initials}</AvatarFallback>
        </Avatar>
        <div className="min-w-0 flex-1">
          <p className="font-medium text-sm leading-5">{name}</p>
          <p className="text-muted-foreground text-xs leading-4">{person}</p>
        </div>
        <p className="text-muted-foreground text-sm tabular-nums">{time}</p>
      </li>
    ))}
  </ul>
);

export function Switch13() {
  const [mode, setMode] = useState<keyof typeof notes>('earlier');
  const out = mode !== 'off';

  return (
    <Frame className="@container w-full max-w-2xl">
      <FrameHeader className="h-12 flex-row items-center gap-2 px-4 py-0 text-muted-foreground text-sm">
        <FrameTitle className="text-foreground">Rack B4</FrameTitle>
        <p className="flex-1">Hall 1, Dublin</p>
        <p className="@max-2xs:hidden">7 devices</p>
      </FrameHeader>
      <div className="flex gap-1 @max-lg:flex-col">
        <FramePanel className="grid w-64 shrink-0 place-items-center p-3 @max-lg:w-full">
          <Rack out={out} />
        </FramePanel>
        <FramePanel className="min-w-0 flex-1 overflow-hidden p-0 pb-2">
          <div className="px-4 pt-4 pb-3">
            <p className="font-semibold text-base leading-6">Rack server, 2U</p>
            <p className="text-muted-foreground text-xs leading-4">SR-220</p>
          </div>
          <Field className="flex-row items-center gap-3 border-t px-4 py-3.5">
            <div className="grid min-w-0 flex-1 gap-1">
              <FieldLabel>Maintenance mode</FieldLabel>
              <FieldDescription aria-live="polite">{notes[mode]}</FieldDescription>
            </div>
            <Switch checked={out} onCheckedChange={(on) => setMode(on ? 'now' : 'off')} />
          </Field>
          <p
            aria-live="polite"
            className="border-t px-4 pt-3 pb-1 text-muted-foreground text-xs leading-4"
          >
            {out ? '2 tickets wait' : '2 tickets are open again'}
          </p>
          <Tickets />
        </FramePanel>
      </div>
    </Frame>
  );
}
