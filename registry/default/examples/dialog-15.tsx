'use client';

import { type ReactNode, useState } from 'react';
import {
  Accordion,
  AccordionItem,
  AccordionPanel,
  AccordionTrigger,
} from '@/registry/default/ui/accordion';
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
import { Label } from '@/registry/default/ui/label';
import { Radio, RadioGroup } from '@/registry/default/ui/radio-group';

type Option = { id: string; name: string; note: string; price: string };
type Choice = { id: string; title: string; first: string; options: readonly Option[] };

const choices: readonly Choice[] = [
  {
    id: 'carrier',
    title: 'Carrier',
    first: 'truck',
    options: [
      { id: 'truck', name: 'Our own truck', note: 'In two working days', price: 'Free' },
      { id: 'courier', name: 'Express courier', note: 'Tomorrow before noon', price: '€38.00' },
      { id: 'pickup', name: 'We pick it up', note: 'Any time from today, 14:00', price: 'Free' },
    ],
  },
  {
    id: 'packing',
    title: 'Packing',
    first: 'pallet',
    options: [
      { id: 'pallet', name: 'One pallet', note: 'Up to 800 kg', price: 'Free' },
      { id: 'boxes', name: 'Separate boxes', note: 'Easier to carry upstairs', price: '€12.00' },
    ],
  },
  {
    id: 'insurance',
    title: 'Insurance',
    first: 'basic',
    options: [
      { id: 'basic', name: 'Up to €5,000', note: 'Covers loss and damage', price: 'Free' },
      { id: 'full', name: 'Full value', note: 'Covers late delivery too', price: '€24.00' },
    ],
  },
];

const Row = ({ option, children }: { option: Option; children: ReactNode }) => (
  <Label className="w-full items-start gap-2 text-foreground">
    {children}
    <span className="flex flex-1 flex-col gap-1">
      {option.name}
      <span className="font-normal text-muted-foreground text-xs">{option.note}</span>
    </span>
    <span className="font-normal text-muted-foreground">{option.price}</span>
  </Label>
);

// A closed section still shows its answer, so people check the whole list without opening it.
const Section = ({ id, title, first, options }: Choice) => {
  const [picked, setPicked] = useState(first);
  const answer = options.find((option) => option.id === picked)?.name;

  return (
    <AccordionItem className="last:border-b-0" value={id}>
      <AccordionTrigger className="group gap-2.5">
        <span className="flex-1">{title}</span>
        <span className="font-normal text-muted-foreground group-data-panel-open:hidden">
          {answer}
        </span>
      </AccordionTrigger>
      <AccordionPanel>
        <RadioGroup
          aria-label={title}
          className="gap-3.5"
          onValueChange={(value) => setPicked(String(value))}
          value={picked}
        >
          {options.map((option) => (
            <Row key={option.id} option={option}>
              <Radio value={option.id} />
            </Row>
          ))}
        </RadioGroup>
      </AccordionPanel>
    </AccordionItem>
  );
};

export const Dialog15 = () => (
  <Dialog>
    <DialogTrigger render={<Button variant="outline" />}>Choose shipping options…</DialogTrigger>
    <DialogPopup className="sm:max-w-110" showCloseButton={false}>
      <DialogHeader>
        <DialogTitle>Choose shipping options</DialogTitle>
        <DialogDescription>They apply to this order only.</DialogDescription>
      </DialogHeader>
      <DialogPanel className="pb-2">
        <Accordion defaultValue={['carrier']}>
          {choices.map((choice) => (
            <Section key={choice.id} {...choice} />
          ))}
        </Accordion>
      </DialogPanel>
      <DialogFooter>
        <DialogClose render={<Button variant="ghost" />}>Cancel</DialogClose>
        <DialogClose render={<Button />}>Save options</DialogClose>
      </DialogFooter>
    </DialogPopup>
  </Dialog>
);
