'use client';

import { PauseIcon, PlayIcon, PrinterIcon } from 'lucide-react';
import { useEffect, useState } from 'react';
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

const total = 120;
const labelTime = 1600;

const actions = {
  printing: { name: 'Pause', icon: PauseIcon },
  paused: { name: 'Go on', icon: PlayIcon },
  done: { name: 'Print again', icon: PrinterIcon },
};

const timeLeft = (labels: number) => {
  const minutes = Math.ceil((labels * labelTime) / 60000);
  return minutes === 1 ? 'About a minute left' : `About ${minutes} minutes left`;
};

const stateOf = (printed: number, paused: boolean) => {
  if (printed === total) return 'done';
  return paused ? 'paused' : 'printing';
};

const ShelfLabel = () => (
  <div className="flex h-26 w-46 shrink-0 flex-col justify-between rounded-md border border-input bg-background px-3 py-2.5">
    <p className="flex justify-between font-semibold text-[.8125rem] leading-4">
      <span>Patch cable, 3 m</span>
      <span>B4</span>
    </p>
    <svg
      aria-hidden="true"
      className="h-7.5 w-full fill-none stroke-foreground"
      preserveAspectRatio="none"
      viewBox="0 0 158 30"
    >
      <path
        d="M1 0v30M6 0v30M16 0v30M22 0v30M33 0v30M38 0v30M50 0v30M60 0v30M65 0v30M76 0v30M87 0v30M92 0v30M103 0v30M109 0v30M120 0v30M130 0v30M135 0v30M146 0v30M157 0v30"
        strokeWidth="2"
      />
      <path
        d="M11 0v30M28 0v30M44.5 0v30M55.5 0v30M71 0v30M81.5 0v30M98 0v30M114.5 0v30M125 0v30M140.5 0v30M152 0v30"
        strokeWidth="4"
      />
    </svg>
    <p className="text-muted-foreground text-xs leading-4">PC-204</p>
  </div>
);

const Roll = () => (
  <div className="flex h-39.5 items-center justify-center gap-2.5 overflow-hidden rounded-lg border bg-muted/72">
    <div className="h-26 w-46 shrink-0 rounded-md border bg-background" />
    <ShelfLabel />
    <div className="h-26 w-46 shrink-0 rounded-md border bg-background" />
  </div>
);

export function Progress9() {
  const [run, setRun] = useState(1);
  const [printed, setPrinted] = useState(84);
  const [paused, setPaused] = useState(false);
  const state = stateOf(printed, paused);
  const { name, icon: Icon } = actions[state];
  const notes = {
    printing: timeLeft(total - printed),
    paused: 'Paused',
    done: 'All labels are ready',
  };

  useEffect(() => {
    if (state !== 'printing') return undefined;
    const timer = setInterval(() => setPrinted((count) => Math.min(total, count + 1)), labelTime);
    return () => clearInterval(timer);
  }, [state]);

  const printAgain = () => {
    setRun(run + 1);
    setPrinted(0);
  };

  return (
    <Frame className="w-full max-w-md">
      <FrameHeader className="h-12 flex-row items-center justify-between px-4 py-0">
        <FrameTitle>Shelf labels</FrameTitle>
        <p className="text-muted-foreground text-sm">Printer by the gate</p>
      </FrameHeader>
      <FramePanel className="flex flex-col gap-3.5 p-4">
        <Roll />
        {/* A new run gets a new bar, so the full one never slides back. */}
        <Progress key={run} locale="en" max={total} value={printed}>
          <div className="flex items-baseline justify-between gap-2">
            <ProgressLabel className="tabular-nums">
              {printed} of {total} printed
            </ProgressLabel>
            <ProgressValue className="text-muted-foreground" />
          </div>
          <ProgressTrack className="h-2">
            <ProgressIndicator
              className={`rounded-full ${paused ? 'bg-muted-foreground/72' : 'bg-primary'}`}
            />
          </ProgressTrack>
        </Progress>
      </FramePanel>
      <FrameFooter className="flex items-center justify-between gap-4 ps-4 pe-1 pt-2 pb-1">
        <p aria-live="polite" className="text-muted-foreground text-sm">
          {notes[state]}
        </p>
        <Button
          icon={<Icon aria-hidden="true" className="size-3.5" />}
          onClick={() => (state === 'done' ? printAgain() : setPaused(!paused))}
          variant="outline"
        >
          {name}
        </Button>
      </FrameFooter>
    </Frame>
  );
}
