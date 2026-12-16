'use client';

import { ArrowRightIcon, CheckIcon } from 'lucide-react';
import { useRef, useState } from 'react';
import { Button } from '@/registry/default/ui/button';
import {
  Dialog,
  DialogFooter,
  DialogHeader,
  DialogPanel,
  DialogPopup,
  DialogTitle,
  DialogTrigger,
} from '@/registry/default/ui/dialog';

const steps = [
  {
    name: 'Shut it down and unplug it',
    note: 'Tell the people who use it first.',
    time: '9:20',
  },
  {
    name: 'Carry it to Hall 2',
    note: 'It weighs 28 kg, so lift it with two people.',
    time: '9:35',
  },
  {
    name: 'Slide it into units 12 and 13',
    note: 'Then plug it in and check the light.',
    time: '9:50',
  },
];

type Step = (typeof steps)[number];
type State = 'done' | 'now' | 'next';

const stateOf = (index: number, done: number): State => {
  if (index < done) return 'done';
  return index === done ? 'now' : 'next';
};

const marks = {
  done: {
    look: 'border-primary bg-primary text-primary-foreground',
    sign: <CheckIcon aria-hidden="true" className="size-3" strokeWidth={3} />,
  },
  now: { look: 'border-primary', sign: <span className="size-2 rounded-full bg-primary" /> },
  next: { look: 'border-input', sign: null },
};

const Place = ({ name, children }: { name: string; children: string }) => (
  <div className="min-w-0 flex-1">
    <dt className="text-muted-foreground text-xs leading-4">{name}</dt>
    <dd className="font-medium text-sm leading-5">{children}</dd>
  </div>
);

const Route = () => (
  <dl className="flex items-center gap-4 rounded-lg bg-muted px-3.5 py-2.5">
    <Place name="From">Hall 1, rack B4</Place>
    <ArrowRightIcon aria-hidden="true" className="size-4 shrink-0 text-muted-foreground" />
    <Place name="To">Hall 2, rack C2</Place>
  </dl>
);

const times = {
  done: ({ time }: Step) => (
    <>
      <span className="sr-only">Done at </span>
      {time}
    </>
  ),
  now: () => <span className="font-medium text-foreground">Now</span>,
  next: () => <span className="sr-only">Not yet</span>,
};

// The line runs from one mark to the next, and it fills as soon as the step above it is done.
const StepRow = ({ step, state }: { step: Step; state: State }) => {
  const { look, sign } = marks[state];

  return (
    <li
      aria-current={state === 'now' ? 'step' : undefined}
      className="group relative flex gap-3 pb-5 text-sm last:pb-0"
    >
      <span
        aria-hidden="true"
        className={`absolute start-2.25 top-5 bottom-0 w-0.5 -translate-x-1/2 transition-colors group-last:hidden ${state === 'done' ? 'bg-primary' : 'bg-foreground/10'}`}
      />
      <span
        className={`mt-px flex size-4.5 shrink-0 items-center justify-center rounded-full border-[1.5px] transition-colors ${look}`}
      >
        {sign}
      </span>
      <div className="min-w-0 flex-1">
        <p className={`leading-5 ${state === 'now' ? 'font-medium' : 'text-muted-foreground'}`}>
          {step.name}
        </p>
        <p className="text-muted-foreground text-xs leading-4">{step.note}</p>
      </div>
      <p className="shrink-0 text-muted-foreground leading-5 tabular-nums">{times[state](step)}</p>
    </li>
  );
};

const nextWords = (done: number) => {
  if (done === steps.length) return 'Close';
  return done === steps.length - 1 ? 'Finish move' : 'Next step';
};

export function Dialog26() {
  const nextRef = useRef<HTMLButtonElement>(null);
  const [open, setOpen] = useState(false);
  // The count lives outside the popup, so people can look something up and go on where they were.
  const [done, setDone] = useState(1);
  const finished = done === steps.length;

  return (
    <Dialog onOpenChange={setOpen} open={open}>
      <DialogTrigger render={<Button variant="outline" />}>Move server…</DialogTrigger>
      <DialogPopup className="sm:max-w-96" initialFocus={nextRef}>
        <DialogHeader className="pe-12">
          <DialogTitle>Move SR-220 to Hall 2</DialogTitle>
        </DialogHeader>
        <DialogPanel className="flex flex-col gap-5">
          <Route />
          <ol aria-label="Steps">
            {steps.map((step, index) => (
              <StepRow key={step.name} state={stateOf(index, done)} step={step} />
            ))}
          </ol>
        </DialogPanel>
        <DialogFooter>
          <p
            aria-live="polite"
            className="text-muted-foreground text-sm tabular-nums max-sm:order-last max-sm:pt-1 max-sm:text-center sm:me-auto sm:self-center sm:ps-4"
          >
            {done} of {steps.length} done
          </p>
          <Button
            disabled={done === 0}
            focusableWhenDisabled
            onClick={() => setDone(done - 1)}
            variant="ghost"
          >
            Step back
          </Button>
          <Button
            className="sm:min-w-27"
            onClick={() => (finished ? setOpen(false) : setDone(done + 1))}
            ref={nextRef}
          >
            {nextWords(done)}
          </Button>
        </DialogFooter>
      </DialogPopup>
    </Dialog>
  );
}
