'use client';

import { CalendarIcon, LinkIcon, XIcon } from 'lucide-react';
import { cn } from 'cn';
import { useId, useState } from 'react';
import { useCopy } from '@/registry/default/hooks/use-copy';
import { Button } from '@/registry/default/ui/button';
import { Calendar } from '@/registry/default/ui/calendar';
import { Card, CardAction, CardFooter, CardHeader, CardTitle } from '@/registry/default/ui/card';
import { Field, FieldLabel } from '@/registry/default/ui/field';
import { Input } from '@/registry/default/ui/input';
import { InputGroup, InputGroupAddon, InputGroupInput } from '@/registry/default/ui/input-group';
import { Label } from '@/registry/default/ui/label';
import { Popover, PopoverPopup, PopoverTrigger } from '@/registry/default/ui/popover';
import {
  Select,
  SelectItem,
  SelectPopup,
  SelectTrigger,
  selectTriggerVariants,
  SelectValue,
} from '@/registry/default/ui/select';
import { Tabs, TabsList, TabsPanel, TabsTab } from '@/registry/default/ui/tabs';

const link = 'parts.example.com/PO-48213';

const today = new Date(2026, 11, 15);
const dayFormat = new Intl.DateTimeFormat('en-GB', { day: 'numeric', month: 'long' });

const readers = ['Everyone in Dublin', 'Everyone in Cork', 'Only people I name'];
const printers = ['Front desk, Dublin', 'Dock 2, Dublin', 'Front desk, Cork'];
const contents = ['Order and prices', 'Order only', 'Packing list'];
const copies = ['1 copy', '2 copies', '3 copies'];

type PickFieldProps = { label: string; options: string[] };

const PickField = ({ label, options }: PickFieldProps) => (
  <Field className="min-w-0">
    <FieldLabel>{label}</FieldLabel>
    <Select defaultValue={options.at(0)}>
      <SelectTrigger className="min-w-0">
        <SelectValue />
      </SelectTrigger>
      <SelectPopup>
        {options.map((option) => (
          <SelectItem key={option} value={option}>
            {option}
          </SelectItem>
        ))}
      </SelectPopup>
    </Select>
  </Field>
);

const DayField = () => {
  const id = useId();
  const [open, setOpen] = useState(false);
  const [day, setDay] = useState(new Date(2026, 11, 22));
  const pick = (next: Date) => {
    setDay(next);
    setOpen(false);
  };

  return (
    <div className="flex min-w-0 flex-col items-start gap-2">
      <Label htmlFor={id} id={`${id}-label`}>
        Works until
      </Label>
      <Popover onOpenChange={setOpen} open={open}>
        <PopoverTrigger
          aria-labelledby={`${id}-label ${id}`}
          className={cn(selectTriggerVariants(), 'min-w-0')}
          id={id}
        >
          {dayFormat.format(day)}
          <CalendarIcon aria-hidden="true" />
        </PopoverTrigger>
        <PopoverPopup align="end">
          <Calendar
            autoFocus
            defaultMonth={day}
            disabled={{ before: today }}
            mode="single"
            onSelect={pick}
            required
            selected={day}
            today={today}
            weekStartsOn={1}
          />
        </PopoverPopup>
      </Popover>
    </div>
  );
};

const pairClassName =
  'grid grid-cols-[minmax(0,1.6fr)_minmax(0,1fr)] gap-x-3 gap-y-5 @max-sm:grid-cols-1';

const EmailFields = () => (
  <>
    <Field>
      <FieldLabel>To</FieldLabel>
      <Input defaultValue="tim@example.com" type="email" />
    </Field>
    <Field>
      <FieldLabel>Note</FieldLabel>
      <Input defaultValue="The truck comes today at 14:00" />
    </Field>
  </>
);

const LinkFields = () => (
  <>
    <Field>
      <FieldLabel>Link</FieldLabel>
      <InputGroup>
        <InputGroupAddon>
          <LinkIcon aria-hidden="true" />
        </InputGroupAddon>
        <InputGroupInput className="*:text-ellipsis" readOnly value={link} />
      </InputGroup>
    </Field>
    <div className={pairClassName}>
      <PickField label="Who can open it" options={readers} />
      <DayField />
    </div>
  </>
);

const PaperFields = () => (
  <>
    <PickField label="Printer" options={printers} />
    <div className={pairClassName}>
      <PickField label="What to print" options={contents} />
      <PickField label="How many" options={copies} />
    </div>
  </>
);

const copyWords = { copied: 'Link copied', failed: 'Link not copied', idle: 'Copy link' };

const CopyButton = () => {
  const { copy, state } = useCopy();
  return (
    <Button onClick={() => copy(link)}>
      <span aria-live="polite">{copyWords[state]}</span>
    </Button>
  );
};

const SendButton = () => <Button>Send</Button>;
const PrintButton = () => <Button>Print</Button>;

const ways = [
  { Action: SendButton, Fields: EmailFields, label: 'Email', value: 'email' },
  { Action: CopyButton, Fields: LinkFields, label: 'Link', value: 'link' },
  { Action: PrintButton, Fields: PaperFields, label: 'Paper', value: 'paper' },
];

export function Tabs23() {
  const [way, setWay] = useState('link');

  return (
    <Card className="@container w-full max-w-md">
      <CardHeader className="p-6 pb-4 @max-sm:px-5">
        <CardTitle className="text-xl leading-6" id="share-order">
          Share PO-48213
        </CardTitle>
        <CardAction className="-me-2">
          <Button aria-label="Close" size="icon" variant="ghost">
            <XIcon aria-hidden="true" />
          </Button>
        </CardAction>
      </CardHeader>
      <Tabs
        className="gap-4.5 px-6 pb-6 @max-sm:px-5"
        onValueChange={(next) => setWay(String(next))}
        value={way}
      >
        <TabsList aria-labelledby="share-order" className="min-w-full">
          {ways.map(({ label, value }) => (
            <TabsTab key={value} value={value}>
              {label}
            </TabsTab>
          ))}
        </TabsList>
        {ways.map(({ Fields, value }) => (
          <TabsPanel className="flex flex-col gap-5" keepMounted key={value} value={value}>
            <Fields />
          </TabsPanel>
        ))}
      </Tabs>
      <CardFooter className="justify-end">
        <Button variant="outline">Cancel</Button>
        {ways
          .filter(({ value }) => value === way)
          .map(({ Action, value }) => (
            <Action key={value} />
          ))}
      </CardFooter>
    </Card>
  );
}
