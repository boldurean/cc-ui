'use client';

import { ArrowDownIcon, ArrowUpIcon, type LucideIcon } from 'lucide-react';
import { useState } from 'react';
import { Button } from '@/registry/default/ui/button';
import {
  Card,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from '@/registry/default/ui/card';
import {
  Progress,
  ProgressIndicator,
  ProgressLabel,
  ProgressTrack,
  ProgressValue,
} from '@/registry/default/ui/progress';

const syncing = {
  when: 'Now',
  note: 'Keep the tablet switched on',
  action: 'Sync later',
  word: undefined,
};
const waiting = {
  when: 'Next',
  note: '126 are still to come',
  action: 'Sync now',
  word: 'Paused',
};

type WayProps = {
  name: string;
  Icon: LucideIcon;
  count: number;
  total: number;
  // Takes the place of the percent. A way with a word does not run, so it turns gray.
  word?: string;
};

const Way = ({ name, Icon, count, total, word }: WayProps) => {
  const running = word === undefined;
  const ink = running ? '' : 'font-normal text-muted-foreground';

  return (
    <Progress
      className="gap-3.5 rounded-lg bg-muted px-3 py-3.5"
      getAriaValueText={() => `${count} of ${total}${running ? '' : `, ${word}`}`}
      max={total}
      value={count}
    >
      <div className="flex items-center gap-2">
        <Icon
          aria-hidden="true"
          className={`size-4 shrink-0 ${running ? '' : 'text-muted-foreground'}`}
        />
        <ProgressLabel className={`flex-1 ${ink}`}>{name}</ProgressLabel>
        <ProgressValue className={`font-medium ${ink}`}>
          {(percent) => word ?? percent}
        </ProgressValue>
      </div>
      <p className="text-muted-foreground text-sm tabular-nums">
        <span className="font-bold text-foreground text-xl">{count}</span> of {total}
      </p>
      <ProgressTrack>
        <ProgressIndicator className={running ? '' : 'bg-muted-foreground/64'} />
      </ProgressTrack>
    </Progress>
  );
};

export function Progress14() {
  const [running, setRunning] = useState(true);
  const { when, note, action, word } = running ? syncing : waiting;

  return (
    <Card className="@container w-full max-w-md">
      <CardHeader className="pb-4">
        <CardTitle>Omar’s tablet is back online</CardTitle>
        <CardDescription>It was offline on the road for two hours</CardDescription>
      </CardHeader>
      <div className="grid grid-cols-2 gap-3 px-5 pb-4 @max-sm:grid-cols-1">
        <Way Icon={ArrowUpIcon} count={24} name="Sent" total={24} word="Done" />
        <Way Icon={ArrowDownIcon} count={54} name="Getting" total={180} word={word} />
      </div>
      <dl className="flex h-14 items-center justify-between gap-4 border-t px-5 text-sm">
        <dt className="text-muted-foreground">{when}</dt>
        <dd>Tickets for Dublin</dd>
      </dl>
      <CardFooter>
        <CardDescription aria-live="polite">{note}</CardDescription>
        <Button onClick={() => setRunning(!running)} variant="outline">
          {action}
        </Button>
      </CardFooter>
    </Card>
  );
}
