'use client';

import { ArrowRightIcon } from 'lucide-react';
import { useState } from 'react';
import {
  Accordion,
  AccordionItem,
  AccordionPanel,
  AccordionTrigger,
} from '@/registry/default/ui/accordion';
import { Avatar, AvatarFallback } from '@/registry/default/ui/avatar';
import { Badge } from '@/registry/default/ui/badge';
import { Frame, FrameHeader, FramePanel, FrameTitle } from '@/registry/default/ui/frame';

const people = {
  TC: {
    name: 'Tim Collins',
    color: 'bg-jade-500/12 text-jade-700 dark:bg-jade-400/16 dark:text-jade-300',
  },
  AK: {
    name: 'Anton Klymko',
    color: 'bg-citron-400/12 text-citron-700 dark:bg-citron-300/16 dark:text-citron-300',
  },
} as const;

// A row of small plates on the front of a device, as one path.
const plates = (count: number, step: number, top: number, width: number, height: number) =>
  Array.from(
    { length: count },
    (_, place) => `M${5.5 + place * step} ${top}h${width}v${height}h${-width}z`
  ).join('');

const devices = [
  {
    model: 'FW-100',
    name: 'Firewall',
    top: 4.5,
    height: 25,
    front: `${plates(8, 7, 8.5, 5, 8)}M68.5 10.5h4v4h-4z`,
    changes: [
      { what: 'Port 8', before: 'Off', after: 'On' },
      { what: 'Software', before: '7.2', after: '7.4' },
      { what: 'Rules', before: '42', after: '44' },
    ],
    who: 'TC',
    day: 'Yesterday',
  },
  {
    model: 'SW-480',
    name: 'Core switch, 48 ports',
    top: 34.5,
    height: 25,
    front: plates(8, 8.6, 5.5, 6, 5) + plates(8, 8.6, 13.5, 6, 5),
    changes: [
      { what: 'Ports in use', before: '38', after: '41' },
      { what: 'Port 12', before: 'Off', after: 'On' },
      { what: 'Software', before: '4.1', after: '4.2' },
    ],
    who: 'AK',
    day: 'Today',
  },
  {
    model: 'SR-220',
    name: 'Rack server, 2U',
    top: 68.5,
    height: 46,
    front: plates(8, 8.6, 6.5, 6, 33),
    changes: [
      { what: 'Disks', before: '6', after: '8' },
      { what: 'Memory', before: '128 GB', after: '256 GB' },
      { what: 'Software', before: '2.0', after: '2.1' },
    ],
    who: 'TC',
    day: '2 December',
  },
  {
    model: 'SR-110',
    name: 'Rack server, 1U',
    top: 119.5,
    height: 25,
    front: plates(4, 17.5, 6.5, 15, 12),
    changes: [
      { what: 'Disks', before: '3', after: '4' },
      { what: 'Memory', before: '64 GB', after: '128 GB' },
      { what: 'Software', before: '1.8', after: '1.9' },
    ],
    who: 'AK',
    day: '24 November',
  },
] as const;

type Device = (typeof devices)[number];

const changedSinceVisit = ['FW-100', 'SW-480'];

// The device that is open in the list lights up in the rack.
const Rack = ({ open }: { open: string[] }) => (
  <div
    aria-hidden="true"
    className="w-26 shrink-0 rounded-xl border border-foreground/20 bg-muted p-2.25 @max-sm:hidden"
  >
    <svg className="h-full w-full rounded-xs bg-background" viewBox="0 0 84 340">
      {devices.map(({ model, top, height, front }) => {
        const isOpen = open.includes(model);

        return (
          <g
            className={`transition-colors duration-200 ${isOpen ? 'text-primary' : 'text-foreground/36'}`}
            key={model}
            transform={`translate(2.5 ${top})`}
          >
            <rect
              className={`stroke-current ${isOpen ? 'fill-primary/8' : 'fill-muted'}`}
              height={height}
              rx="2.5"
              width="79"
            />
            <path className="fill-current" d={front} />
          </g>
        );
      })}
      <path
        className="stroke-foreground/8"
        d="M4 164h76M4 184h76M4 204h76M4 224h76M4 244h76M4 264h76M4 284h76M4 304h76M4 324h76"
      />
    </svg>
  </div>
);

const Changes = ({ changes, who, day }: Pick<Device, 'changes' | 'who' | 'day'>) => (
  <>
    <dl>
      {changes.map(({ what, before, after }) => (
        <div className="flex justify-between gap-4 py-1" key={what}>
          <dt>{what}</dt>
          <dd className="flex items-center gap-1.5 tabular-nums">
            {before}
            <ArrowRightIcon aria-hidden="true" className="size-3.5 shrink-0" />
            <span className="sr-only">now</span>
            <span className="font-medium text-foreground">{after}</span>
          </dd>
        </div>
      ))}
    </dl>
    <div className="flex items-center gap-2 pt-3">
      <Avatar aria-hidden="true" className="[--avatar-size:--spacing(5)]">
        <AvatarFallback className={`font-semibold text-[.5rem] ${people[who].color}`}>
          {who}
        </AvatarFallback>
      </Avatar>
      <p className="flex-1 text-foreground">{people[who].name}</p>
      <p>{day}</p>
    </div>
  </>
);

export function Accordion17() {
  const [open, setOpen] = useState<string[]>(['FW-100']);
  const [unread, setUnread] = useState(changedSinceVisit);
  // A section that closes has been read, so its badge goes.
  const change = (next: string[]) => {
    setUnread(unread.filter((model) => !open.includes(model)));
    setOpen(next);
  };

  return (
    <Frame className="@container w-full max-w-md">
      <FrameHeader className="h-12 flex-row items-center justify-between gap-4 px-4 py-0">
        <FrameTitle>Rack A4, Dublin</FrameTitle>
        <p className="text-end text-muted-foreground text-sm">Last visit on Friday</p>
      </FrameHeader>
      <div className="flex gap-1">
        <Rack open={open} />
        <FramePanel className="min-w-0 flex-1 overflow-hidden p-0">
          <Accordion onValueChange={change} value={open}>
            {devices.map(({ model, name, changes, who, day }) => (
              <AccordionItem
                className="transition-colors duration-200 data-open:bg-primary/4"
                key={model}
                value={model}
              >
                <AccordionTrigger className="items-center gap-2 px-4 py-2.5 *:data-[slot=accordion-indicator]:translate-y-0 focus-visible:ring-inset focus-visible:ring-offset-0">
                  <span className="min-w-0 flex-1">
                    <span className="block leading-5">{name}</span>
                    <span className="block font-normal text-muted-foreground text-xs leading-4">
                      {model}
                    </span>
                  </span>
                  {unread.includes(model) ? <Badge variant="cobalt">New</Badge> : null}
                </AccordionTrigger>
                <AccordionPanel className="px-4">
                  <Changes changes={changes} day={day} who={who} />
                </AccordionPanel>
              </AccordionItem>
            ))}
          </Accordion>
        </FramePanel>
      </div>
    </Frame>
  );
}
