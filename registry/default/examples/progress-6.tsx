'use client';

import { CheckIcon, CircleIcon, PauseIcon } from 'lucide-react';
import { useState } from 'react';
import { Button } from '@/registry/default/ui/button';
import {
  Frame,
  FrameFooter,
  FrameHeader,
  FramePanel,
  FrameTitle,
} from '@/registry/default/ui/frame';
import {
  Progress,
  ProgressIndicator,
  ProgressLabel,
  ProgressTrack,
  ProgressValue,
} from '@/registry/default/ui/progress';
import { Spinner } from '@/registry/default/ui/spinner';

const done = [
  { name: 'Read the file', result: '1,284 rows' },
  { name: 'Check the part numbers', result: '6 rows left out' },
];

const rows = 1278;
const matched = 812;
const counted = `${matched} of ${rows.toLocaleString('en')} rows`;

const DoneStep = ({ name, result }: (typeof done)[number]) => (
  <li className="flex items-center gap-3 border-t px-4 py-3.5 text-sm leading-5 first:border-t-0">
    <CheckIcon aria-hidden="true" className="size-4 shrink-0 text-muted-foreground" />
    <p className="min-w-0 flex-1">
      <span className="sr-only">Done: </span>
      {name}
    </p>
    <p className="shrink-0 text-muted-foreground tabular-nums">{result}</p>
  </li>
);

const MatchStep = ({ stopped }: { stopped: boolean }) => (
  <li className="flex gap-3 border-t px-4 py-3">
    <span className="flex h-5 w-4 shrink-0 items-center justify-center">
      {stopped ? (
        <PauseIcon aria-hidden="true" className="size-4 text-muted-foreground" />
      ) : (
        <Spinner aria-label="Running" />
      )}
    </span>
    <Progress aria-valuetext={counted} locale="en" max={rows} value={matched}>
      <div className="flex justify-between gap-2 leading-5">
        <ProgressLabel className="font-semibold">Match with what we have</ProgressLabel>
        <ProgressValue className="font-semibold" />
      </div>
      <ProgressTrack>
        <ProgressIndicator
          className={`rounded-full ${stopped ? 'bg-muted-foreground/72' : 'bg-primary'}`}
        />
      </ProgressTrack>
      <p className="text-muted-foreground text-xs leading-4 tabular-nums">
        {stopped ? `Stopped at ${counted}` : counted}
      </p>
    </Progress>
  </li>
);

export function Progress6() {
  const [stopped, setStopped] = useState(false);

  return (
    <Frame className="w-full max-w-md">
      <FrameHeader className="h-12 flex-row items-center justify-between px-4 py-0">
        <FrameTitle>Stock list for Dublin</FrameTitle>
        <p className="text-muted-foreground text-sm">Step 3 of 4</p>
      </FrameHeader>
      <FramePanel className="overflow-hidden p-0">
        <ol>
          {done.map((step) => (
            <DoneStep key={step.name} {...step} />
          ))}
          <MatchStep stopped={stopped} />
          <li className="flex items-center gap-3 border-t px-4 py-3.5 text-muted-foreground text-sm leading-5">
            <CircleIcon aria-hidden="true" className="size-4 shrink-0 opacity-40" />
            <p className="min-w-0 flex-1">Save the new numbers</p>
            <p>Next</p>
          </li>
        </ol>
      </FramePanel>
      <FrameFooter className="flex items-center justify-between gap-4 ps-4 pe-1 pt-2 pb-1">
        <p aria-live="polite" className="text-muted-foreground text-sm">
          {stopped ? 'Nothing is saved yet' : 'You can close this page'}
        </p>
        <Button onClick={() => setStopped(!stopped)} variant="outline">
          {stopped ? 'Go on' : 'Stop import'}
        </Button>
      </FrameFooter>
    </Frame>
  );
}
