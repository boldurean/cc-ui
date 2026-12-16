'use client';

import { CheckIcon, FileTextIcon } from 'lucide-react';
import { useEffect, useRef, useState } from 'react';
import { Button } from '@/registry/default/ui/button';
import {
  Dialog,
  DialogClose,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogPanel,
  DialogPopup,
  DialogTitle,
  DialogTrigger,
} from '@/registry/default/ui/dialog';
import {
  Progress,
  ProgressIndicator,
  ProgressLabel,
  ProgressTrack,
  ProgressValue,
} from '@/registry/default/ui/progress';
import { Spinner } from '@/registry/default/ui/spinner';

const stepTime = 900;
const step = 3;

const states = {
  running: {
    label: 'Exporting orders',
    leave: 'Stop',
    trigger: (percent: number) => `Exporting, ${percent}%`,
  },
  ready: { label: 'Ready to download', leave: 'Not now', trigger: () => 'Export is ready' },
};

type State = keyof typeof states;

const ExportFile = () => (
  <div className="flex items-center gap-3 rounded-lg bg-muted p-3">
    <span className="flex size-9 shrink-0 items-center justify-center rounded-md border bg-background">
      <FileTextIcon aria-hidden="true" className="size-4 text-muted-foreground" />
    </span>
    <div className="min-w-0 flex-1">
      <p className="wrap-anywhere font-medium text-sm leading-5">open-orders-dublin.csv</p>
      <p className="text-muted-foreground text-xs leading-4">214 rows, 15 December 2026</p>
    </div>
  </div>
);

const ExportProgress = ({ percent, state }: { percent: number; state: State }) => (
  <Progress locale="en" value={percent}>
    <div className="flex items-center gap-2 text-sm leading-5">
      <span aria-hidden="true" className="flex size-4 items-center justify-center">
        {state === 'ready' ? (
          <CheckIcon className="size-4 text-success-foreground" />
        ) : (
          <Spinner className="text-muted-foreground" />
        )}
      </span>
      <ProgressLabel aria-live="polite" className="flex-1 font-normal">
        {states[state].label}
      </ProgressLabel>
      <ProgressValue className="font-medium" />
    </div>
    <ProgressTrack>
      <ProgressIndicator className="rounded-full" />
    </ProgressTrack>
  </Progress>
);

// The export runs here and not in the popup, so it goes on while the dialog is closed. The last
// number stays when it ends, or the bar would slide back while the dialog fades.
const useExport = () => {
  const [percent, setPercent] = useState(0);
  const [active, setActive] = useState(false);
  const state: State = percent === 100 ? 'ready' : 'running';
  const moving = active && state === 'running';

  useEffect(() => {
    if (!moving) return undefined;
    const timer = setInterval(() => setPercent((now) => Math.min(100, now + step)), stepTime);
    return () => clearInterval(timer);
  }, [moving]);

  const start = () => {
    if (active) return;
    setPercent(0);
    setActive(true);
  };

  return { percent, state, active, start, end: () => setActive(false) };
};

export function Dialog27() {
  const popupRef = useRef<HTMLDivElement>(null);
  const { percent, state, active, start, end } = useExport();
  const { leave, trigger } = states[state];

  return (
    <Dialog>
      <DialogTrigger
        onClick={start}
        render={<Button className="min-w-36 tabular-nums" variant="outline" />}
      >
        {active ? trigger(percent) : 'Export orders…'}
      </DialogTrigger>
      {/* The focus starts on the popup, so a quick Enter can't stop the export. */}
      <DialogPopup className="sm:max-w-96" initialFocus={popupRef} ref={popupRef}>
        <DialogHeader className="pe-12">
          <DialogTitle>Export open orders</DialogTitle>
          <DialogDescription>You can close this. The export goes on.</DialogDescription>
        </DialogHeader>
        <DialogPanel className="flex flex-col gap-5">
          <ExportFile />
          <ExportProgress percent={percent} state={state} />
        </DialogPanel>
        <DialogFooter>
          <DialogClose
            onClick={state === 'ready' ? undefined : end}
            render={<Button variant="ghost" />}
          >
            {leave}
          </DialogClose>
          <DialogClose disabled={state !== 'ready'} onClick={end} render={<Button />}>
            Download
          </DialogClose>
        </DialogFooter>
      </DialogPopup>
    </Dialog>
  );
}
