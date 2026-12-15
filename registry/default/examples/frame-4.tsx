'use client';

import { CheckIcon, CircleAlertIcon, ClockIcon } from 'lucide-react';
import { type ReactNode, useEffect, useState } from 'react';
import { Button } from '@/registry/default/ui/button';
import { Frame, FrameHeader, FramePanel, FrameTitle } from '@/registry/default/ui/frame';
import { Spinner } from '@/registry/default/ui/spinner';

const states = {
  running: {
    name: 'Running',
    ink: 'text-muted-foreground',
    icon: <CheckIcon aria-hidden="true" className="size-4 shrink-0" />,
  },
  waiting: {
    name: 'Waiting',
    ink: 'text-muted-foreground',
    icon: <ClockIcon aria-hidden="true" className="size-4 shrink-0" />,
  },
  starting: {
    name: 'Starting',
    ink: 'text-muted-foreground',
    icon: <Spinner aria-hidden="true" />,
  },
  stopped: {
    name: 'Stopped',
    ink: 'font-medium text-destructive-foreground',
    icon: <CircleAlertIcon aria-hidden="true" className="size-4 shrink-0" />,
  },
} as const;

type State = keyof typeof states;
type ServiceProps = { name: string; note: string; state: State; children?: ReactNode };

const priceNotes = {
  stopped: 'No answer from Hartmann since 12:40',
  starting: 'Asking Hartmann for prices',
  running: 'New prices from Hartmann at 14:21',
} as const;

const Service = ({ name, note, state, children }: ServiceProps) => (
  <li>
    <FramePanel className="flex min-h-14 items-center gap-x-4 gap-y-2 @max-sm:flex-wrap px-4 py-2">
      <div className="min-w-0 flex-1">
        <p className="font-medium text-sm leading-5">{name}</p>
        <p className="text-muted-foreground text-xs leading-4">{note}</p>
      </div>
      {children}
      <p
        aria-live="polite"
        className={`flex w-20 shrink-0 items-center gap-2 text-sm ${states[state].ink}`}
      >
        {states[state].icon}
        {states[state].name}
      </p>
    </FramePanel>
  </li>
);

export function Frame4() {
  const [prices, setPrices] = useState<keyof typeof priceNotes>('stopped');

  useEffect(() => {
    if (prices !== 'starting') return undefined;
    const timer = window.setTimeout(() => setPrices('running'), 1800);
    return () => window.clearTimeout(timer);
  }, [prices]);

  return (
    <Frame className="@container w-full max-w-2xl">
      <FrameHeader className="h-12 flex-row items-center justify-between gap-4 px-4 py-0">
        <FrameTitle>Services, Dublin</FrameTitle>
        <p className="text-muted-foreground text-sm">
          Checked at {prices === 'running' ? '14:21' : '14:20'}
        </p>
      </FrameHeader>
      <ul className="flex flex-col gap-1">
        <Service name="Order sync" note="Every 5 minutes, last at 14:18" state="running" />
        <Service name="Label printing" note="214 labels today" state="running" />
        <Service name="Supplier prices" note={priceNotes[prices]} state={prices}>
          {prices === 'stopped' && (
            <Button
              className="@max-sm:order-last @max-sm:w-full"
              onClick={() => setPrices('starting')}
              size="sm"
              variant="outline"
            >
              Start again
            </Button>
          )}
        </Service>
        <Service name="Visit planning" note="8 visits planned for tomorrow" state="running" />
        <Service name="Night backup" note="Starts at 2:00" state="waiting" />
      </ul>
    </Frame>
  );
}
