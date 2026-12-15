'use client';

import { WifiIcon, WifiOffIcon } from 'lucide-react';
import { useState } from 'react';
import { Button } from '@/registry/default/ui/button';
import { Card } from '@/registry/default/ui/card';
import {
  Empty,
  EmptyDescription,
  EmptyHeader,
  EmptyMedia,
  EmptyTitle,
} from '@/registry/default/ui/empty';

const tryMs = 1600;

const views = {
  offline: {
    title: 'No connection',
    note: 'Keep counting. We send your counts when you are back online.',
    lastSync: 'Today, 9:42',
    waiting: '3 counts',
    action: 'Try again',
  },
  online: {
    title: 'Back online',
    note: 'All three counts are sent. You can keep counting.',
    lastSync: 'Today, 10:06',
    waiting: 'No counts',
    action: 'Keep counting',
  },
};

const ScannerLink = ({ online }: { online: boolean }) => (
  <div aria-hidden="true" className="relative flex items-center justify-center">
    <svg className="h-10.5 w-52 stroke-foreground/20" viewBox="0 0 208 42">
      <rect className="fill-muted" height="32" rx="5" width="20" x="8.5" y="4.5" />
      <path className="stroke-2 stroke-foreground/50" d="M16 31.5H21" strokeLinecap="round" />
      <path
        className={online ? 'stroke-2 stroke-success' : 'stroke-2 stroke-foreground/25'}
        d="M38 20.5H68M142 20.5H172"
        strokeDasharray={online ? undefined : '4 8'}
        strokeLinecap="round"
      />
      <path
        className="fill-muted"
        d="M178.5 36.5V16.5L190.5 8.5L202.5 16.5V36.5Z"
        strokeLinejoin="round"
      />
      <path className="fill-background" d="M185.5 36.5V24.5H195.5V36.5" />
    </svg>
    <span className="absolute flex size-10 items-center justify-center rounded-lg border bg-background shadow-sm/5">
      {online ? <WifiIcon className="size-4.5" /> : <WifiOffIcon className="size-4.5" />}
    </span>
  </div>
);

const Fact = ({ name, value }: { name: string; value: string }) => (
  <div className="flex h-9 items-center justify-between border-t text-sm">
    <dt className="text-muted-foreground">{name}</dt>
    <dd className="font-medium tabular-nums">{value}</dd>
  </div>
);

export function Empty7() {
  const [online, setOnline] = useState(false);
  const [trying, setTrying] = useState(false);
  const { title, note, lastSync, waiting, action } = views[online ? 'online' : 'offline'];

  const tryAgain = () => {
    setTrying(true);
    window.setTimeout(() => {
      setTrying(false);
      setOnline(true);
    }, tryMs);
  };

  return (
    <Card className="w-full max-w-82 p-1.75 [--card-ring:--spacing(1.75)]">
      <div className="flex h-9 items-center justify-between px-4 font-medium text-muted-foreground text-xs">
        <p className="tabular-nums">10:06</p>
        <p>Scanner 4</p>
      </div>
      <Empty className="min-h-46 px-2 py-5 md:py-5">
        <EmptyHeader aria-live="polite" className="max-w-58">
          <EmptyMedia>
            <ScannerLink online={online} />
          </EmptyMedia>
          <EmptyTitle className="font-semibold text-base">{title}</EmptyTitle>
          <EmptyDescription>{note}</EmptyDescription>
        </EmptyHeader>
      </Empty>
      <div className="flex flex-col gap-2 px-4 pb-4">
        <dl>
          <Fact name="Last sync" value={lastSync} />
          <Fact name="Waiting here" value={waiting} />
        </dl>
        <Button loading={trying} onClick={online ? undefined : tryAgain} variant="outline">
          {action}
        </Button>
      </div>
    </Card>
  );
}
