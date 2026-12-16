'use client';

import { CheckIcon, CircleAlertIcon, CircleCheckIcon } from 'lucide-react';
import { useEffect, useState } from 'react';
import { Alert, AlertAction, AlertDescription, AlertTitle } from '@/registry/default/ui/alert';
import { Button } from '@/registry/default/ui/button';
import { Frame, FrameHeader, FramePanel, FrameTitle } from '@/registry/default/ui/frame';

const syncingMs = 1200;

// Every answer stands in the same place and names the one that a new try brings.
const answers = {
  failed: {
    variant: 'error',
    Icon: CircleAlertIcon,
    title: 'No answer at 09:42',
    note: 'Prices are from 08:42',
    action: 'Try again',
    next: 'changed',
  },
  changed: {
    variant: 'success',
    Icon: CircleCheckIcon,
    title: 'Up to date at 09:44',
    note: '6 prices changed',
    action: 'Sync now',
    next: 'same',
  },
  same: {
    variant: 'success',
    Icon: CircleCheckIcon,
    title: 'Up to date at 09:45',
    note: 'Nothing new',
    action: 'Sync now',
    next: 'same',
  },
} as const;

type Answer = keyof typeof answers;

const earlier = [
  { time: '08:42', result: '214 prices changed' },
  { time: '07:42', result: '9 prices changed' },
  { time: '06:42', result: 'Nothing new' },
  { time: '05:42', result: '31 prices changed' },
];

const EarlierSyncs = () => (
  <ul aria-label="Earlier syncs" className="text-sm">
    {earlier.map(({ time, result }) => (
      <li className="flex h-12.5 items-center gap-4 border-t px-4" key={time}>
        <time className="w-10 shrink-0 text-muted-foreground tabular-nums">{time}</time>
        <span className="min-w-0 flex-1 tabular-nums">{result}</span>
        <CheckIcon aria-hidden="true" className="size-4 shrink-0 text-muted-foreground" />
        <span className="sr-only">, worked</span>
      </li>
    ))}
  </ul>
);

export function Button53() {
  const [answer, setAnswer] = useState<Answer>('failed');
  const [isSyncing, setIsSyncing] = useState(false);
  const { variant, Icon, title, note, action, next } = answers[answer];

  useEffect(() => {
    if (!isSyncing) return undefined;
    const timer = window.setTimeout(() => {
      setAnswer(next);
      setIsSyncing(false);
    }, syncingMs);
    return () => window.clearTimeout(timer);
  }, [isSyncing, next]);

  return (
    <Frame className="w-full max-w-md">
      <FrameHeader className="h-12 flex-row items-center justify-between px-4 py-0">
        <FrameTitle>Sync with Northlink</FrameTitle>
        <p className="text-muted-foreground text-sm">Every hour</p>
      </FrameHeader>
      <FramePanel className="overflow-hidden p-0">
        <div className="p-3">
          <Alert variant={variant}>
            <Icon aria-hidden="true" />
            <AlertTitle className="tabular-nums">{title}</AlertTitle>
            <AlertDescription className="tabular-nums">{note}</AlertDescription>
            <AlertAction>
              <Button
                className="min-w-24 data-disabled:pointer-events-none sm:min-w-22"
                focusableWhenDisabled
                loading={isSyncing}
                onClick={() => setIsSyncing(true)}
                variant="outline"
              >
                {action}
              </Button>
            </AlertAction>
          </Alert>
        </div>
        <EarlierSyncs />
      </FramePanel>
    </Frame>
  );
}
