'use client';

import { CheckIcon, ChevronRightIcon, CopyIcon, TriangleAlertIcon } from 'lucide-react';
import { useState } from 'react';
import { useCopy } from '@/registry/default/hooks/use-copy';
import { Button } from '@/registry/default/ui/button';
import {
  Collapsible,
  CollapsiblePanel,
  CollapsibleTrigger,
} from '@/registry/default/ui/collapsible';
import { Spinner } from '@/registry/default/ui/spinner';

const events = [
  { time: '2:00', what: 'Backup started', ink: '' },
  { time: '2:14', what: 'No answer from SR-220', ink: 'text-destructive-foreground' },
  { time: '2:15', what: 'Tried three more times', ink: '' },
  { time: '2:20', what: 'Gave up', ink: '' },
];

const states = {
  failed: {
    title: 'The backup did not finish',
    text: 'A server in rack B4 stopped answering. Your last good copy is from Monday.',
    action: 'Start again',
    next: 'Tonight at 2:00',
  },
  running: {
    title: 'The backup is running again',
    text: 'It goes on from 312 GB. Until it is done, your last good copy is from Monday.',
    action: 'Stop',
    next: 'Running now',
  },
};

type State = keyof typeof states;

const report = events.map(({ time, what }) => `${time} ${what}`).join('\n');

const copyWords = { copied: 'Copied', failed: 'Not copied', idle: 'Copy' };

const CopyButton = () => {
  const { copy, state } = useCopy();
  return (
    <Button
      icon={state === 'copied' ? <CheckIcon aria-hidden="true" /> : <CopyIcon aria-hidden="true" />}
      onClick={() => copy(report)}
      size="sm"
      variant="ghost"
    >
      <span aria-live="polite">{copyWords[state]}</span>
    </Button>
  );
};

const Events = () => (
  <ol className="flex flex-col gap-2.5 rounded-lg bg-muted/72 px-3.5 py-3.5 text-sm leading-5">
    {events.map(({ time, what, ink }) => (
      <li className="flex gap-3" key={time}>
        <span className="w-8 shrink-0 text-muted-foreground tabular-nums">{time}</span>
        <span className={ink}>{what}</span>
      </li>
    ))}
  </ol>
);

const Details = ({ next }: { next: string }) => {
  const facts = [
    { name: 'Copied so far', value: '312 of 480 GB' },
    { name: 'Error code', value: 'E-408' },
    { name: 'Next try', value: next },
  ];

  return (
    <Collapsible className="border-t" defaultOpen>
      <div className="flex items-center gap-2 pe-1.5">
        <CollapsibleTrigger className="group flex h-12 flex-1 cursor-pointer items-center gap-2 rounded-2xl ps-3 font-medium text-sm outline-none focus-visible:ring-2 focus-visible:ring-ring">
          <ChevronRightIcon
            aria-hidden="true"
            className="size-4 text-muted-foreground transition-transform duration-200 group-data-panel-open:rotate-90 motion-reduce:transition-none"
          />
          What happened
        </CollapsibleTrigger>
        <CopyButton />
      </div>
      <CollapsiblePanel>
        <div className="flex flex-col gap-1.5 px-4 pb-2.5">
          <Events />
          <dl className="text-sm leading-5">
            {facts.map(({ name, value }) => (
              <div className="flex justify-between gap-4 border-t py-2 first:border-t-0" key={name}>
                <dt className="text-muted-foreground">{name}</dt>
                <dd className="text-end tabular-nums">{value}</dd>
              </div>
            ))}
          </dl>
        </div>
      </CollapsiblePanel>
    </Collapsible>
  );
};

const StateIcon = ({ state }: { state: State }) => {
  if (state === 'running')
    return (
      <span className="flex size-10 items-center justify-center rounded-lg bg-muted">
        <Spinner />
      </span>
    );

  return (
    <span className="flex size-10 items-center justify-center rounded-lg bg-destructive/8 text-destructive-foreground dark:bg-destructive/16">
      <TriangleAlertIcon aria-hidden="true" className="size-5" />
    </span>
  );
};

export function Collapsible5() {
  const [state, setState] = useState<State>('failed');
  const { title, text, action, next } = states[state];

  return (
    <div className="w-full max-w-82 rounded-2xl border bg-background shadow-xs/5">
      <div className="flex flex-col gap-4 p-4 pt-4.5">
        <StateIcon state={state} />
        <div aria-live="polite" className="flex flex-col gap-1">
          <p className="font-semibold text-base leading-6">{title}</p>
          <p className="text-muted-foreground text-sm leading-5">{text}</p>
        </div>
        <div className="flex flex-wrap gap-2">
          <Button
            onClick={() => setState(state === 'failed' ? 'running' : 'failed')}
            variant="outline"
          >
            {action}
          </Button>
          <Button variant="ghost">Open a ticket</Button>
        </div>
      </div>
      <Details next={next} />
    </div>
  );
}
