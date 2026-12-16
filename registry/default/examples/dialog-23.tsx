'use client';

import { type FormEvent, useState } from 'react';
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
import { Field, FieldError, FieldLabel } from '@/registry/default/ui/field';
import { Fieldset, FieldsetLegend } from '@/registry/default/ui/fieldset';
import { Form } from '@/registry/default/ui/form';
import { Input } from '@/registry/default/ui/input';
import { Label } from '@/registry/default/ui/label';
import { Radio, RadioGroup } from '@/registry/default/ui/radio-group';
import {
  Select,
  SelectItem,
  SelectPopup,
  SelectTrigger,
  SelectValue,
} from '@/registry/default/ui/select';
import { Textarea } from '@/registry/default/ui/textarea';

const sites = ['Bristol', 'Cork', 'Dublin', 'Leeds'];

const urgencies = {
  low: { name: 'Low', note: 'In a week' },
  normal: { name: 'Normal', note: 'In two days' },
  high: { name: 'High', note: 'Today' },
};

const emptyTicket = { problem: '', site: 'Dublin', place: '', urgency: 'normal', details: '' };

const startedTicket = {
  problem: 'Fan alarm on SR-220',
  site: 'Dublin',
  place: 'Hall 1, rack B4',
  urgency: 'high',
  details:
    'The fan at the back is loud, and the light on the front is amber. The server still runs, so there is time to swap the fan today.',
};

type Ticket = typeof emptyTicket;
type PartProps = { ticket: Ticket; onChange: (changes: Partial<Ticket>) => void };

const Where = ({ ticket: { site, place }, onChange }: PartProps) => (
  <div className="flex gap-3 max-sm:flex-col max-sm:gap-4">
    <Field className="min-w-0 flex-1">
      <FieldLabel>Site</FieldLabel>
      <Select onValueChange={(next) => onChange({ site: next ?? site })} value={site}>
        <SelectTrigger className="min-w-0">
          <SelectValue />
        </SelectTrigger>
        <SelectPopup>
          {sites.map((name) => (
            <SelectItem key={name} value={name}>
              {name}
            </SelectItem>
          ))}
        </SelectPopup>
      </Select>
    </Field>
    <Field className="min-w-0 flex-1" name="place">
      <FieldLabel>Place</FieldLabel>
      <Input
        onChange={(event) => onChange({ place: event.target.value })}
        placeholder="e.g. Hall 1, rack B4"
        required
        value={place}
      />
      <FieldError>Write the hall and the rack</FieldError>
    </Field>
  </div>
);

// On a phone the answers stand under each other, with the note at the end of the row.
const Urgency = ({ ticket: { urgency }, onChange }: PartProps) => (
  <Fieldset className="flex min-w-0 flex-col gap-2">
    <FieldsetLegend className="font-medium text-base/4.5 sm:text-sm/4">How urgent</FieldsetLegend>
    <RadioGroup
      className="grid gap-2 sm:grid-cols-3"
      onValueChange={(value) => onChange({ urgency: String(value) })}
      value={urgency}
    >
      {Object.entries(urgencies).map(([id, { name, note }]) => (
        <Label
          className="items-start rounded-lg border border-input px-3 py-2 has-data-checked:border-primary has-data-checked:bg-primary/4 max-sm:items-center max-sm:py-2.5 dark:has-data-checked:bg-primary/16"
          key={id}
        >
          <Radio className="sm:mt-0.5" value={id} />
          <span className="flex flex-1 flex-col max-sm:flex-row max-sm:items-center max-sm:justify-between">
            <span className="leading-5">{name}</span>
            <span className="font-normal text-muted-foreground text-xs leading-4">{note}</span>
          </span>
        </Label>
      ))}
    </RadioGroup>
  </Fieldset>
);

const TicketFields = ({ ticket, onChange }: PartProps) => (
  <>
    <Field name="problem">
      <FieldLabel>What is wrong</FieldLabel>
      <Input
        onChange={(event) => onChange({ problem: event.target.value })}
        placeholder="e.g. No link on port 12"
        required
        value={ticket.problem}
      />
      <FieldError>Say what is wrong in a few words</FieldError>
    </Field>
    <Where onChange={onChange} ticket={ticket} />
    <Urgency onChange={onChange} ticket={ticket} />
    <Field>
      <FieldLabel className="w-full justify-between">
        More details
        <span className="font-normal text-muted-foreground text-xs">Optional</span>
      </FieldLabel>
      <Textarea
        onChange={(event) => onChange({ details: event.target.value })}
        placeholder="e.g. It started after the power cut"
        value={ticket.details}
      />
    </Field>
  </>
);

export function Dialog23() {
  const [open, setOpen] = useState(false);
  // The draft lives outside the popup, so a press beside the dialog loses nothing.
  const [ticket, setTicket] = useState(startedTicket);
  // A ticket that was created or canceled makes room for a new one the next time it opens.
  const [finished, setFinished] = useState(false);

  const handleOpenChange = (next: boolean) => {
    setOpen(next);
    if (!next || !finished) return;
    setTicket(emptyTicket);
    setFinished(false);
  };
  const create = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setOpen(false);
    setFinished(true);
  };

  return (
    <Dialog onOpenChange={handleOpenChange} open={open}>
      <DialogTrigger render={<Button variant="outline" />}>Raise a ticket…</DialogTrigger>
      <DialogPopup className="sm:max-w-115" showCloseButton={false}>
        <DialogHeader>
          <DialogTitle>Raise a ticket</DialogTitle>
          <DialogDescription>The service desk looks at it within 30 minutes.</DialogDescription>
        </DialogHeader>
        <Form className="contents" onSubmit={create}>
          <DialogPanel className="flex flex-col gap-4">
            <TicketFields
              onChange={(changes) => setTicket({ ...ticket, ...changes })}
              ticket={ticket}
            />
          </DialogPanel>
          <DialogFooter>
            <DialogClose onClick={() => setFinished(true)} render={<Button variant="ghost" />}>
              Cancel
            </DialogClose>
            <Button type="submit">Create ticket</Button>
          </DialogFooter>
        </Form>
      </DialogPopup>
    </Dialog>
  );
}
