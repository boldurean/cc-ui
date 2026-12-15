'use client';

import { XIcon } from 'lucide-react';
import { useState } from 'react';
import { Button } from '@/registry/default/ui/button';
import {
  Progress,
  ProgressIndicator,
  ProgressLabel,
  ProgressTrack,
  ProgressValue,
} from '@/registry/default/ui/progress';

const menuLines = ['w-17', 'w-12', 'w-15'];
const textLines = ['w-full', 'w-11/12', 'w-19/20'];

const Line = ({ className }: { className: string }) => (
  <div className={`h-2 rounded-full ${className}`} />
);

// The page behind the toast is only a drawing, so screen readers skip it.
const PageDrawing = () => (
  <div aria-hidden="true" className="flex h-full flex-col">
    <div className="flex h-11 shrink-0 items-center gap-2.5 border-b px-4">
      <div className="size-4 rounded-sm bg-input" />
      <Line className="w-16 bg-foreground/6" />
      <div className="ms-auto size-5 rounded-full bg-foreground/6" />
    </div>
    <div className="flex flex-1">
      <div className="flex w-26 shrink-0 flex-col gap-4.5 border-e px-4 py-5">
        <Line className="w-14 bg-input" />
        {menuLines.map((width) => (
          <Line className={`bg-foreground/6 ${width}`} key={width} />
        ))}
      </div>
      <div className="flex flex-1 flex-col gap-4.5 px-4 py-5">
        <Line className="w-28 bg-input" />
        {textLines.map((width) => (
          <Line className={`bg-foreground/6 ${width}`} key={width} />
        ))}
      </div>
    </div>
  </div>
);

const CopyToast = ({ autoFocus, onHide }: { autoFocus: boolean; onHide: () => void }) => (
  <div className="absolute end-4 bottom-4 w-[calc(100%-2rem)] max-w-74 rounded-xl border bg-popover not-dark:bg-clip-padding px-4 py-3.5 text-popover-foreground shadow-lg/5">
    <Progress
      className="gap-2.5"
      getAriaValueText={(percent) => `${percent}, 118 of 340 files`}
      max={340}
      value={118}
    >
      <ProgressLabel className="pe-6">Copying the backup to Dublin</ProgressLabel>
      <ProgressTrack>
        <ProgressIndicator />
      </ProgressTrack>
      <div className="flex justify-between text-muted-foreground text-xs tabular-nums">
        <span>118 of 340 files</span>
        <ProgressValue className="text-xs" />
      </div>
    </Progress>
    <Button
      aria-label="Hide the progress"
      autoFocus={autoFocus}
      className="absolute end-2.5 top-2.5"
      onClick={onHide}
      size="icon-sm"
      variant="ghost"
    >
      <XIcon aria-hidden="true" />
    </Button>
  </div>
);

export function Progress12() {
  const [view, setView] = useState<'first' | 'small' | 'open'>('first');

  return (
    <div className="relative h-74.5 w-full max-w-md overflow-hidden rounded-2xl bg-muted">
      <PageDrawing />
      {view === 'small' ? (
        <Button
          autoFocus
          className="absolute end-4 bottom-4"
          onClick={() => setView('open')}
          size="sm"
          variant="outline"
        >
          Copying, 35%
        </Button>
      ) : (
        // The keyboard follows only after a press. The first paint never takes it.
        <CopyToast autoFocus={view === 'open'} onHide={() => setView('small')} />
      )}
    </div>
  );
}
