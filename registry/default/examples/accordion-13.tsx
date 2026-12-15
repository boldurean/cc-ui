'use client';

import { CheckIcon } from 'lucide-react';
import { cn } from 'cn';
import { useState } from 'react';
import {
  Accordion,
  AccordionItem,
  AccordionPanel,
  AccordionTrigger,
} from '@/registry/default/ui/accordion';
import { buttonVariants } from '@/registry/default/ui/button';
import { RadioGroupPrimitive, RadioPrimitive } from '@/registry/default/ui/radio-group';

const questions = [
  {
    id: 'when',
    question: 'When does the truck come?',
    answer: 'Between 7:00 and 16:00. The driver calls the gate half an hour before.',
  },
  {
    id: 'broken',
    question: 'What if a box is broken?',
    answer:
      'Take a photo before you open it and write it on the driver’s paper. We send a new one the same week.',
  },
  {
    id: 'day',
    question: 'Can I change the day?',
    answer:
      'Yes, until 16:00 the day before. Open the order and pick a new day. The field engineer sees it at once.',
  },
  {
    id: 'rack',
    question: 'Who carries a rack upstairs?',
    answer:
      'Two people come with the truck. Write the floor into the order, and if the elevator is wide enough for a pallet.',
  },
  {
    id: 'old',
    question: 'Do you take old devices back?',
    answer: 'Yes. Put them on a pallet at the gate and the next truck takes them along.',
  },
];

type Help = 'yes' | 'no';
type HelpfulProps = { help: Help | null; onHelp: (help: Help) => void };

const thanks = { yes: 'Good to know', no: 'We will write it better' };

const Helpful = ({ help, onHelp }: HelpfulProps) => (
  <div className="flex flex-wrap items-center gap-x-3 gap-y-2 text-foreground">
    Did this help?
    <RadioGroupPrimitive
      aria-label="Did this help?"
      className="flex gap-2"
      onValueChange={(value) => onHelp(value as Help)}
      value={help}
    >
      {(['yes', 'no'] as const).map((value) => (
        <RadioPrimitive.Root
          className={cn(
            buttonVariants({ size: 'sm', variant: 'outline' }),
            'capitalize data-checked:border-primary data-checked:text-primary'
          )}
          key={value}
          value={value}
        >
          {help === value ? <CheckIcon aria-hidden="true" /> : null}
          {value}
        </RadioPrimitive.Root>
      ))}
    </RadioGroupPrimitive>
    <span aria-live="polite" className="text-muted-foreground">
      {help === null ? '' : thanks[help]}
    </span>
  </div>
);

export function Accordion13() {
  const [helped, setHelped] = useState<Record<string, Help>>({ day: 'yes' });

  return (
    <div className="w-full max-w-md rounded-2xl bg-muted/72 px-5 pt-5">
      <div className="flex flex-col gap-1 border-b pb-4">
        <p className="font-semibold text-xl leading-7">Deliveries</p>
        <p className="text-muted-foreground text-sm leading-5">What people ask us most</p>
      </div>
      <Accordion defaultValue={['day']}>
        {questions.map(({ id, question, answer }) => (
          <AccordionItem key={id} value={id}>
            <AccordionTrigger className="*:data-[slot=accordion-indicator]:-rotate-90 py-3.5 data-panel-open:*:data-[slot=accordion-indicator]:rotate-0">
              {question}
            </AccordionTrigger>
            <AccordionPanel className="flex flex-col gap-3 pb-4.5">
              <p className="pe-6">{answer}</p>
              <Helpful
                help={helped[id] ?? null}
                onHelp={(help) => setHelped({ ...helped, [id]: help })}
              />
            </AccordionPanel>
          </AccordionItem>
        ))}
      </Accordion>
    </div>
  );
}
