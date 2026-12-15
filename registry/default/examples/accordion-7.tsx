'use client';

import { CheckIcon } from 'lucide-react';
import { type ReactNode, useState } from 'react';
import {
  Accordion,
  AccordionItem,
  AccordionPanel,
  AccordionTrigger,
} from '@/registry/default/ui/accordion';
import { Button } from '@/registry/default/ui/button';
import { Frame, FrameHeader, FramePanel, FrameTitle } from '@/registry/default/ui/frame';
import { Input } from '@/registry/default/ui/input';

const steps = [
  { id: 'address', title: 'Name and address' },
  { id: 'rooms', title: 'Rooms and racks' },
  { id: 'hours', title: 'Delivery hours' },
  { id: 'stock', title: 'First stock list' },
] as const;

type StepId = (typeof steps)[number]['id'];
type MarkState = 'done' | 'now' | 'later';

const marks = {
  done: 'border-primary bg-primary text-primary-foreground',
  now: 'border-primary text-primary',
  later: 'border-input text-muted-foreground',
};

const StepMark = ({ number, state }: { number: number; state: MarkState }) => (
  <span
    className={`flex size-5 shrink-0 items-center justify-center rounded-full border-[1.5px] font-semibold text-[.6875rem] leading-none transition-colors ${marks[state]}`}
  >
    {state === 'done' ? (
      <>
        <CheckIcon aria-hidden="true" className="size-3 stroke-3" />
        <span className="sr-only">Done</span>
      </>
    ) : (
      number
    )}
  </span>
);

const Facts = ({ facts }: { facts: readonly (readonly [string, string])[] }) => (
  <dl className="flex flex-col gap-1.5">
    {facts.map(([name, value]) => (
      <div className="flex gap-3" key={name}>
        <dt className="w-16 shrink-0">{name}</dt>
        <dd className="text-foreground">{value}</dd>
      </div>
    ))}
  </dl>
);

const HoursForm = ({ onSave }: { onSave: () => void }) => {
  const [from, setFrom] = useState('7:00');
  const [until, setUntil] = useState('16:00');

  return (
    <div className="flex flex-col gap-3">
      <p>When can trucks come to the gate?</p>
      <div className="flex flex-wrap items-center gap-2.5">
        <Input
          aria-label="First truck"
          className="w-19"
          onChange={(event) => setFrom(event.target.value)}
          value={from}
        />
        to
        <Input
          aria-label="Last truck"
          className="w-19"
          onChange={(event) => setUntil(event.target.value)}
          value={until}
        />
        <Button
          className="ms-auto"
          disabled={from.trim() === '' || until.trim() === ''}
          onClick={onSave}
        >
          Save hours
        </Button>
      </div>
    </div>
  );
};

const lists = {
  copy: { button: 'Copy from Cork', answer: 'Dublin starts with the list from Cork.' },
  empty: { button: 'Start empty', answer: 'Dublin starts with an empty list.' },
};

type List = keyof typeof lists;

const StockChoice = ({ onSave }: { onSave: () => void }) => {
  const [picked, setPicked] = useState<List | null>(null);
  const pick = (list: List) => {
    setPicked(list);
    onSave();
  };

  return (
    <div className="flex flex-col gap-3">
      <p>{picked === null ? 'What does Dublin start with?' : lists[picked].answer}</p>
      <div className="flex flex-wrap gap-2">
        <Button onClick={() => pick('copy')} variant="outline">
          {lists.copy.button}
        </Button>
        <Button onClick={() => pick('empty')} variant="outline">
          {lists.empty.button}
        </Button>
      </div>
    </div>
  );
};

const address = [
  ['Name', 'Dublin'],
  ['Street', '12 Canal Road'],
  ['Gate', 'Ring the bell'],
] as const;

const rooms = [
  ['Hall 1', 'Racks A1 to B6'],
  ['Hall 2', 'Racks C1 to C4'],
] as const;

export function Accordion7() {
  const [done, setDone] = useState<StepId[]>(['address', 'rooms']);
  const [open, setOpen] = useState<StepId[]>(['hours']);
  const next = steps.find(({ id }) => !done.includes(id))?.id;
  const finish = (id: StepId, opens: StepId[]) => {
    setDone([...done.filter((other) => other !== id), id]);
    setOpen(opens.filter((other) => !done.includes(other)));
  };
  const contents: Record<StepId, ReactNode> = {
    address: <Facts facts={address} />,
    rooms: <Facts facts={rooms} />,
    hours: <HoursForm onSave={() => finish('hours', ['stock'])} />,
    stock: <StockChoice onSave={() => finish('stock', ['hours'])} />,
  };

  const markOf = (id: StepId): MarkState => {
    if (done.includes(id)) return 'done';

    return id === next ? 'now' : 'later';
  };

  return (
    <Frame className="@container w-full max-w-md">
      <FrameHeader className="h-12 flex-row items-center justify-between px-4 py-0">
        <FrameTitle>Set up Dublin</FrameTitle>
        <p aria-live="polite" className="text-muted-foreground text-sm tabular-nums">
          {done.length} of {steps.length} done
        </p>
      </FrameHeader>
      <FramePanel className="p-0">
        <Accordion onValueChange={setOpen} value={open}>
          {steps.map(({ id, title }, position) => (
            <AccordionItem key={id} value={id}>
              <AccordionTrigger className="*:data-[slot=accordion-indicator]:-rotate-90 gap-3 rounded-xl px-4 data-panel-open:*:data-[slot=accordion-indicator]:rotate-0">
                <StepMark number={position + 1} state={markOf(id)} />
                <span className="flex-1">{title}</span>
              </AccordionTrigger>
              <AccordionPanel className="ps-12 pe-4 pb-4.5 @max-sm:ps-4" keepMounted>
                {contents[id]}
              </AccordionPanel>
            </AccordionItem>
          ))}
        </Accordion>
      </FramePanel>
    </Frame>
  );
}
