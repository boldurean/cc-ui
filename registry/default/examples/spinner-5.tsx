'use client';

import { ArrowRightIcon } from 'lucide-react';
import { useEffect, useState } from 'react';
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
} from '@/registry/default/ui/dialog';

const sites = [
  { name: 'Dublin', before: 340, after: 300 },
  { name: 'Cork', before: 40, after: 80 },
];
const answerTime = 1800;

type Step = 'still' | 'asking' | 'moving' | 'moved';

const SiteList = () => (
  <dl className="divide-y rounded-xl border text-sm tabular-nums">
    {sites.map(({ name, before, after }) => (
      <div className="flex h-11 items-center justify-between px-4" key={name}>
        <dt>{name}</dt>
        <dd className="flex items-center gap-2">
          <span className="text-muted-foreground">{before}</span>
          <ArrowRightIcon aria-hidden="true" className="size-3.5 text-muted-foreground" />
          <span className="sr-only">becomes</span>
          <span className="w-8 text-end font-semibold">{after}</span>
        </dd>
      </div>
    ))}
  </dl>
);

type MoveDialogProps = { step: Step; onStep: (step: Step) => void };

const MoveDialog = ({ step, onStep }: MoveDialogProps) => (
  <Dialog onOpenChange={() => onStep('still')} open={step === 'asking' || step === 'moving'}>
    <DialogPopup className="sm:max-w-82" showCloseButton={false}>
      <DialogHeader>
        <DialogTitle>Move 40 patch cables?</DialogTitle>
        <DialogDescription>
          They leave Dublin with Tim tomorrow and reach Cork by 11:00.
        </DialogDescription>
      </DialogHeader>
      <DialogPanel>
        <SiteList />
      </DialogPanel>
      <DialogFooter className="sm:*:flex-1">
        <DialogClose render={<Button variant="outline" />}>Cancel</DialogClose>
        <Button focusableWhenDisabled loading={step === 'moving'} onClick={() => onStep('moving')}>
          Move
        </Button>
      </DialogFooter>
    </DialogPopup>
  </Dialog>
);

export function Spinner5() {
  const [step, setStep] = useState<Step>('still');
  const moved = step === 'moved';

  // Cancel changes the step, and that stops the timer too.
  useEffect(() => {
    if (step !== 'moving') return undefined;
    const answer = window.setTimeout(() => setStep('moved'), answerTime);
    return () => window.clearTimeout(answer);
  }, [step]);

  return (
    <div className="flex w-full max-w-82 items-center justify-between gap-4 rounded-2xl border bg-background py-3 ps-4 pe-3">
      <div className="min-w-0">
        <p className="font-medium text-sm leading-5">Patch cable, 3 m</p>
        <p aria-live="polite" className="text-muted-foreground text-xs leading-4">
          {sites
            .map(({ name, before, after }) => `${moved ? after : before} in ${name}`)
            .join(', ')}
        </p>
      </div>
      <Button
        aria-haspopup={moved ? undefined : 'dialog'}
        onClick={() => setStep(moved ? 'still' : 'asking')}
        variant="outline"
      >
        {moved ? 'Undo' : 'Move 40…'}
      </Button>
      <MoveDialog onStep={setStep} step={step} />
    </div>
  );
}
