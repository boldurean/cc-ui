'use client';

import { useEffect, useState } from 'react';
import { Badge } from '@/registry/default/ui/badge';
import { Button } from '@/registry/default/ui/button';
import {
  Frame,
  FrameFooter,
  FrameHeader,
  FramePanel,
  FrameTitle,
} from '@/registry/default/ui/frame';
import { ScrollArea } from '@/registry/default/ui/scroll-area';

const events = [
  { at: '11:30', title: 'Rule 14 changed', note: 'Backups from Leeds may pass' },
  { at: '11:26', title: 'Rules saved', note: 'Copy 212, kept for 30 days' },
  { at: '11:12', title: 'Port 8 is up', note: 'Core switch, 10 Gbit' },
  { at: '10:58', title: 'Tim Collins signed in', note: 'From Hall 2' },
  { at: '10:41', title: 'Cork is connected', note: 'Through the second line' },
  { at: '10:20', title: 'Update 7.2 is in', note: 'Took 4 minutes' },
  { at: '10:16', title: 'Update 7.2 started', note: 'The second firewall took over' },
  { at: '10:14', title: 'Rules saved', note: 'Copy 211, kept for 30 days' },
  { at: '10:02', title: 'Rule 22 added', note: 'The service desk may open tickets' },
  { at: '9:55', title: 'Port 6 is up', note: 'Rack A7, 10 Gbit' },
  { at: '9:54', title: 'Port 6 is down', note: 'Cable changed in rack A7' },
  { at: '9:47', title: 'Anton Klymko signed in', note: 'From Cork' },
  { at: '9:40', title: 'Bristol is connected', note: 'Through the first line' },
  { at: '9:31', title: 'Rules saved', note: 'Copy 210, kept for 30 days' },
  { at: '9:30', title: 'Rule 9 removed', note: 'The old printer is gone' },
  { at: '9:18', title: 'Leeds is connected', note: 'Through the first line' },
  { at: '9:05', title: 'Time checked', note: 'All clocks agree' },
  { at: '8:52', title: 'Port 3 is up', note: 'Rack B4, 10 Gbit' },
  { at: '8:40', title: 'Address list updated', note: '18 new addresses blocked' },
  { at: '8:31', title: 'Vasilii Boldurean signed in', note: 'From the office' },
  { at: '8:22', title: 'Cork moved to the second line', note: 'The first line was slow' },
  { at: '8:15', title: 'Backup of the rules done', note: 'Copy 209, kept for 30 days' },
  { at: '8:04', title: 'Port 1 is up', note: 'Way out to the internet' },
  { at: '8:00', title: 'Day plan started', note: 'Rules for work hours' },
];

// These come in one by one while people look, the next one first.
const coming = [
  { at: '11:31', title: 'Backup from Leeds passed', note: 'By rule 14' },
  { at: '11:33', title: 'Port 9 is up', note: 'Rack A8, 10 Gbit' },
  { at: '11:34', title: 'Rules saved', note: 'Copy 213, kept for 30 days' },
];

type EventRowProps = (typeof events)[number] & { newest: boolean };

const EventRow = ({ at, title, note, newest }: EventRowProps) => (
  <li className="group/event flex h-13 items-center gap-3 px-4">
    <p className={`w-10 text-sm tabular-nums ${newest ? '' : 'text-muted-foreground'}`}>{at}</p>
    <span
      aria-hidden="true"
      className="relative flex w-4 items-center justify-center self-stretch before:absolute before:inset-y-0 before:w-px before:bg-border group-first/event:before:top-1/2 group-last/event:before:bottom-1/2"
    >
      <span className="relative rounded-full bg-background p-1">
        <span
          className={`block size-2 rounded-full ${newest ? 'bg-primary ring-4 ring-primary/16' : 'bg-[color-mix(in_srgb,var(--background),var(--foreground)_24%)]'}`}
        />
      </span>
    </span>
    <div className="min-w-0 flex-1">
      <p className="truncate font-medium text-sm leading-5">{title}</p>
      <p className="truncate text-muted-foreground text-xs leading-4">{note}</p>
    </div>
    {newest && (
      <Badge className="@max-sm:sr-only" variant="secondary">
        Just now
      </Badge>
    )}
  </li>
);

const states = {
  live: { name: 'Live', variant: 'success', dot: 'bg-success', action: 'Pause' },
  paused: {
    name: 'Paused',
    variant: 'secondary',
    dot: 'bg-muted-foreground',
    action: 'Resume',
  },
} as const;

export function ScrollArea12() {
  const [state, setState] = useState<keyof typeof states>('live');
  const [arrived, setArrived] = useState(0);
  const { name, variant, dot, action } = states[state];
  const shown = [...coming.slice(0, arrived).toReversed(), ...events];

  useEffect(() => {
    if (state === 'paused' || arrived === coming.length) return undefined;
    const next = window.setTimeout(() => setArrived(arrived + 1), 8000);
    return () => window.clearTimeout(next);
  }, [state, arrived]);

  return (
    <Frame className="@container w-full max-w-md">
      <FrameHeader className="h-12 flex-row items-center justify-between gap-3 px-4 py-0">
        <FrameTitle>Firewall, Dublin</FrameTitle>
        <div aria-live="polite">
          <Badge variant={variant}>
            <span aria-hidden="true" className={`size-1.5 rounded-full ${dot}`} />
            {name}
          </Badge>
        </div>
      </FrameHeader>
      <FramePanel className="p-0">
        <ScrollArea className="h-71 rounded-[calc(var(--radius-xl)-1px)]" scrollFade>
          <ul aria-label="Events, the newest first">
            {shown.map((event, place) => (
              <EventRow key={event.at} {...event} newest={place === 0} />
            ))}
          </ul>
        </ScrollArea>
      </FramePanel>
      <FrameFooter className="flex items-center justify-between gap-4 ps-4 pe-1 pt-2 pb-1">
        <p className="text-muted-foreground text-sm tabular-nums">
          {shown.length} events since 8:00
        </p>
        <Button
          className="min-w-21"
          onClick={() => setState(state === 'live' ? 'paused' : 'live')}
          variant="outline"
        >
          {action}
        </Button>
      </FrameFooter>
    </Frame>
  );
}
