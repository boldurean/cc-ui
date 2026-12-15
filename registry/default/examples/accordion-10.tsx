'use client';

import { LockIcon } from 'lucide-react';
import { useState } from 'react';
import {
  Accordion,
  AccordionItem,
  AccordionPanel,
  AccordionTrigger,
} from '@/registry/default/ui/accordion';
import { Button } from '@/registry/default/ui/button';
import { Checkbox } from '@/registry/default/ui/checkbox';
import { Label } from '@/registry/default/ui/label';

type Step = { id: string; title: string; wait: string; tasks: string[] };

const steps: Step[] = [
  {
    id: 'check',
    title: 'Check the boxes',
    wait: '',
    tasks: ['All 12 boxes are here', 'Every label says PC-204', 'No box is wet or torn'],
  },
  {
    id: 'shelf',
    title: 'Put them on the shelf',
    wait: 'Opens when all three are checked',
    tasks: ['6 boxes on shelf C1', '6 boxes on shelf C2'],
  },
  { id: 'pay', title: 'Pay Hartmann', wait: 'Opens when they are on the shelf', tasks: [] },
];

// A step is locked as long as one step before it has a task left.
const lockedSteps = (ticked: string[]) =>
  steps
    .filter((_, position) =>
      steps.slice(0, position).some(({ tasks }) => tasks.some((task) => !ticked.includes(task)))
    )
    .map(({ id }) => id);

type TasksProps = { tasks: string[]; ticked: string[]; onTick: (ticked: string[]) => void };

const Tasks = ({ tasks, ticked, onTick }: TasksProps) => (
  <ul className="flex flex-col">
    {tasks.map((task) => (
      <li key={task}>
        <Label className="flex cursor-pointer gap-2.5 py-2 font-normal">
          <Checkbox
            checked={ticked.includes(task)}
            onCheckedChange={(add) =>
              onTick(add ? [...ticked, task] : ticked.filter((other) => other !== task))
            }
          />
          {task}
        </Label>
      </li>
    ))}
  </ul>
);

const Payment = () => {
  const [paid, setPaid] = useState(false);

  return (
    <div className="flex items-center justify-between gap-4">
      <p aria-live="polite">{paid ? '€960 is on its way' : '240 cables at €4 each'}</p>
      <Button disabled={paid} onClick={() => setPaid(true)}>
        {paid ? 'Paid' : 'Pay €960'}
      </Button>
    </div>
  );
};

const LockedStep = ({ step }: { step: Step }) => (
  <AccordionItem
    className="rounded-xl border border-transparent bg-muted/72 last:border-b"
    disabled
  >
    <AccordionTrigger className="items-center px-4 py-2.5 *:data-[slot=accordion-indicator]:hidden">
      <span className="flex flex-col">
        {step.title}
        <span className="font-normal text-xs leading-4">{step.wait}</span>
      </span>
      <LockIcon aria-hidden="true" className="size-4 shrink-0" />
    </AccordionTrigger>
  </AccordionItem>
);

const OpenStep = ({ step, ticked, onTick }: Omit<TasksProps, 'tasks'> & { step: Step }) => {
  const { id, title, tasks } = step;
  const count = tasks.filter((task) => ticked.includes(task)).length;

  return (
    <AccordionItem className="rounded-xl border bg-background shadow-xs/5 last:border-b" value={id}>
      <AccordionTrigger className="*:data-[slot=accordion-indicator]:-rotate-90 rounded-xl px-4 py-3.5 data-panel-open:*:data-[slot=accordion-indicator]:rotate-0">
        {title}
        {tasks.length > 0 ? (
          <span className="ms-auto font-normal text-muted-foreground tabular-nums">
            {count} of {tasks.length}
          </span>
        ) : null}
      </AccordionTrigger>
      <AccordionPanel className={tasks.length > 0 ? 'px-4 pb-2.5' : 'px-4'} keepMounted>
        {tasks.length > 0 ? <Tasks onTick={onTick} tasks={tasks} ticked={ticked} /> : <Payment />}
      </AccordionPanel>
    </AccordionItem>
  );
};

export function Accordion10() {
  const [ticked, setTicked] = useState(steps.flatMap(({ tasks }) => tasks).slice(0, 2));
  const [closed, setClosed] = useState<string[]>([]);
  const locked = lockedSteps(ticked);
  const ready = steps.filter(({ id }) => !locked.includes(id)).map(({ id }) => id);

  return (
    <div className="flex w-full max-w-md flex-col gap-4">
      <div className="flex flex-col gap-1">
        <p className="font-semibold text-base leading-6">Receive PO-48213</p>
        <p className="text-muted-foreground text-sm leading-5">
          240 patch cables from Hartmann, 12 boxes
        </p>
      </div>
      {/* Only what people closed is kept, so a step opens by itself once it is no longer locked. */}
      <Accordion
        className="flex flex-col gap-2"
        multiple
        onValueChange={(open) => setClosed(ready.filter((id) => !open.includes(id)))}
        value={ready.filter((id) => !closed.includes(id))}
      >
        {steps.map((step) =>
          locked.includes(step.id) ? (
            <LockedStep key={step.id} step={step} />
          ) : (
            <OpenStep key={step.id} onTick={setTicked} step={step} ticked={ticked} />
          )
        )}
      </Accordion>
    </div>
  );
}
