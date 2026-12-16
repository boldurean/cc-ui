'use client';

import { type FormEvent, type ReactNode, useRef, useState } from 'react';
import { flushSync } from 'react-dom';
import {
  Accordion,
  AccordionItem,
  AccordionPanel,
  AccordionTrigger,
} from '@/registry/default/ui/accordion';
import { Badge } from '@/registry/default/ui/badge';
import { Button } from '@/registry/default/ui/button';
import { Field, FieldError, FieldLabel } from '@/registry/default/ui/field';
import {
  Frame,
  FrameFooter,
  FrameHeader,
  FramePanel,
  FrameTitle,
} from '@/registry/default/ui/frame';
import { Label } from '@/registry/default/ui/label';
import {
  NumberField,
  NumberFieldGroup,
  NumberFieldInput,
} from '@/registry/default/ui/number-field';
import { Radio, RadioGroup } from '@/registry/default/ui/radio-group';
import {
  Select,
  SelectItem,
  SelectPopup,
  SelectTrigger,
  SelectValue,
} from '@/registry/default/ui/select';

type Item = { id: number; part: string; count: number | null };
type Status = 'open' | 'asked' | 'sent';

const places = ['Dublin, 8 Dock Road', 'Cork, 2 Mill Street'];
const contacts = ['Fergal Coffey', 'Michael Lever', 'Vasilii Boldurean'];
const parts = [
  'Core switch, 48 ports',
  'Firewall',
  'Rack server, 1U',
  'Rack server, 2U',
  'SSD, 960 GB',
];

const firstItems: Item[] = [
  { id: 1, part: 'Core switch, 48 ports', count: 2 },
  { id: 2, part: 'SSD, 960 GB', count: null },
];

const noteOf = (missing: number, status: Status) => {
  if (status === 'sent') return 'Sent to Northlink';
  if (missing === 0) return 'Ready to send';
  return `${missing} ${missing === 1 ? 'number' : 'numbers'} left to fill in`;
};

type SectionProps = { name: string; answer: string; missing?: number; children: ReactNode };

const Section = ({ name, answer, missing = 0, children }: SectionProps) => (
  <AccordionItem value={name}>
    <AccordionTrigger className="group items-center gap-2 rounded-xl px-4 py-3.5 *:data-[slot=accordion-indicator]:translate-y-0">
      {name}
      {missing > 0 ? (
        <Badge className="tabular-nums" variant="error">
          {missing}
          <span className="sr-only"> missing</span>
        </Badge>
      ) : null}
      <span className="flex-1 text-end font-normal text-muted-foreground group-data-panel-open:invisible">
        {answer}
      </span>
    </AccordionTrigger>
    <AccordionPanel className="px-4">{children}</AccordionPanel>
  </AccordionItem>
);

type ChoiceProps = {
  name: string;
  options: string[];
  picked: string;
  onPick: (option: string) => void;
};

const Choice = ({ name, options, picked, onPick }: ChoiceProps) => (
  <RadioGroup aria-label={name} onValueChange={(next) => onPick(String(next))} value={picked}>
    {options.map((option) => (
      <Label className="font-normal sm:leading-5" key={option}>
        <Radio value={option} />
        {option}
      </Label>
    ))}
  </RadioGroup>
);

type ItemFieldsProps = { item: Item; asked: boolean; onChange: (item: Item) => void };

// The line under the number is always there, so a message moves nothing.
const ItemFields = ({ item, asked, onChange }: ItemFieldsProps) => {
  const missing = asked && item.count === null;
  const row = <span className="sr-only"> {item.id}</span>;

  return (
    <div className="flex gap-3 @max-sm:flex-col">
      <Field className="min-w-0 flex-1 @max-sm:flex-none">
        <FieldLabel className="gap-0">Part{row}</FieldLabel>
        <Select
          onValueChange={(part) => onChange({ ...item, part: part ?? item.part })}
          value={item.part}
        >
          <SelectTrigger className="min-w-0">
            <SelectValue />
          </SelectTrigger>
          <SelectPopup>
            {parts.map((part) => (
              <SelectItem key={part} value={part}>
                {part}
              </SelectItem>
            ))}
          </SelectPopup>
        </Select>
      </Field>
      <Field className="w-24 shrink-0" invalid={missing}>
        <FieldLabel className="gap-0">How many{row}</FieldLabel>
        <NumberField
          locale="en"
          max={999}
          min={1}
          onValueChange={(count) => onChange({ ...item, count })}
          value={item.count}
        >
          <NumberFieldGroup>
            <NumberFieldInput
              className="text-right placeholder:text-muted-foreground/72"
              placeholder="e.g. 8"
            />
          </NumberFieldGroup>
        </NumberField>
        <div className="min-h-4">
          {missing ? <FieldError match>Add a number</FieldError> : null}
        </div>
      </Field>
    </div>
  );
};

type ItemListProps = { items: Item[]; asked: boolean; onChange: (items: Item[]) => void };

const ItemList = ({ items, asked, onChange }: ItemListProps) => (
  <div className="flex flex-col gap-1">
    {items.map((item) => (
      <ItemFields
        asked={asked}
        item={item}
        key={item.id}
        onChange={(next) => onChange(items.map((other) => (other.id === next.id ? next : other)))}
      />
    ))}
  </div>
);

export function Accordion18() {
  const form = useRef<HTMLFormElement>(null);
  const [open, setOpen] = useState(['Items']);
  const [status, setStatus] = useState<Status>('open');
  const [order, setOrder] = useState({
    place: 'Dublin, 8 Dock Road',
    items: firstItems,
    contact: 'Fergal Coffey',
  });
  const { place, items, contact } = order;
  const missing = items.filter(({ count }) => count === null).length;
  const asked = status === 'asked';

  const change = (changes: Partial<typeof order>) => {
    setOrder({ ...order, ...changes });
    setStatus(asked ? 'asked' : 'open');
  };
  const send = (event: FormEvent) => {
    event.preventDefault();
    if (missing === 0) return setStatus('sent');
    // The section has to be on the page before its empty field can take the focus.
    flushSync(() => {
      setStatus('asked');
      setOpen(['Items']);
    });
    form.current
      ?.querySelector<HTMLElement>('input[aria-invalid="true"]')
      ?.focus({ preventScroll: true });
  };

  return (
    <Frame className="@container w-full max-w-md">
      <FrameHeader className="h-12 flex-row items-center justify-between gap-4 px-4 py-0">
        <FrameTitle>New order</FrameTitle>
        <p className="text-muted-foreground text-sm">Northlink</p>
      </FrameHeader>
      <form noValidate onSubmit={send} ref={form}>
        <FramePanel className="p-0">
          <Accordion onValueChange={setOpen} value={open}>
            <Section answer={place} name="Delivery">
              <Choice
                name="Delivery"
                onPick={(next) => change({ place: next })}
                options={places}
                picked={place}
              />
            </Section>
            <Section answer={`${items.length} parts`} missing={asked ? missing : 0} name="Items">
              <ItemList asked={asked} items={items} onChange={(next) => change({ items: next })} />
            </Section>
            <Section answer={contact} name="Contact">
              <Choice
                name="Contact"
                onPick={(next) => change({ contact: next })}
                options={contacts}
                picked={contact}
              />
            </Section>
          </Accordion>
        </FramePanel>
        <FrameFooter className="flex items-center justify-between gap-4 ps-4 pe-1 pt-2 pb-1">
          <p aria-live="polite" className="text-muted-foreground text-sm tabular-nums">
            {noteOf(missing, status)}
          </p>
          <Button disabled={status === 'sent'} focusableWhenDisabled type="submit">
            Send order
          </Button>
        </FrameFooter>
      </form>
    </Frame>
  );
}
