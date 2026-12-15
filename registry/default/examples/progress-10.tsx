'use client';

import { useEffect, useState } from 'react';
import { Button } from '@/registry/default/ui/button';
import {
  Card,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from '@/registry/default/ui/card';
import { Progress, ProgressIndicator, ProgressTrack } from '@/registry/default/ui/progress';

const total = 48;

const facts = [
  { name: 'Invoices', value: `${total}`, ink: '' },
  { name: 'Pay by', value: '15 January', ink: '' },
  { name: 'Total', value: '€61,420', ink: 'font-semibold' },
];

const noteFor = (sent: number, running: boolean) => {
  if (sent === total) return `All ${total} emails are sent`;
  return running ? 'Each customer gets one email' : `Stopped after ${sent} of ${total} emails`;
};

// It takes the place of the send button and has its size, so nothing moves.
const SendingBar = ({ sent }: { sent: number }) => (
  <Progress
    aria-label="Sending the November invoices"
    className="relative h-9 flex-1 items-center justify-center overflow-hidden rounded-lg sm:h-8"
    getAriaValueText={() => `${sent} of ${total}`}
    max={total}
    value={sent}
  >
    <ProgressTrack className="absolute inset-0 h-full rounded-none bg-primary/72">
      <ProgressIndicator className="motion-reduce:transition-none" />
    </ProgressTrack>
    <span className="relative font-medium text-base text-primary-foreground tabular-nums sm:text-sm">
      Sending {sent} of {total}
    </span>
  </Progress>
);

type ActionsProps = {
  sent: number;
  running: boolean;
  onRun: (running: boolean) => void;
  onAgain: () => void;
};

const Actions = ({ sent, running, onRun, onAgain }: ActionsProps) => {
  if (sent === total) {
    return (
      <Button className="ms-auto" onClick={onAgain} variant="outline">
        Send again
      </Button>
    );
  }

  return (
    <>
      <Button
        className={running ? undefined : 'flex-1'}
        onClick={() => onRun(!running)}
        variant={running ? 'outline' : 'default'}
      >
        {running ? 'Stop' : `Send ${total - sent} more`}
      </Button>
      {running ? <SendingBar sent={sent} /> : null}
    </>
  );
};

export function Progress10() {
  const [sent, setSent] = useState(36);
  const [running, setRunning] = useState(true);
  const sending = running && sent < total;

  useEffect(() => {
    if (!sending) return undefined;
    const timer = setInterval(() => setSent((count) => Math.min(count + 1, total)), 1500);
    return () => clearInterval(timer);
  }, [sending]);

  return (
    <Card className="w-full max-w-md">
      <CardHeader className="pb-4">
        <CardTitle>Send the November invoices</CardTitle>
        <CardDescription aria-live="polite">{noteFor(sent, running)}</CardDescription>
      </CardHeader>
      <dl className="text-sm">
        {facts.map(({ name, value, ink }) => (
          <div className="flex h-14 items-center justify-between gap-4 border-t px-5" key={name}>
            <dt className="text-muted-foreground">{name}</dt>
            <dd className={ink}>{value}</dd>
          </div>
        ))}
      </dl>
      <CardFooter>
        <Actions onAgain={() => setSent(0)} onRun={setRunning} running={running} sent={sent} />
      </CardFooter>
    </Card>
  );
}
