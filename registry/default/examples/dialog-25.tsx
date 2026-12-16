'use client';

import { cn } from 'cn';
import { type FormEvent, useState } from 'react';
import { Avatar, AvatarFallback } from '@/registry/default/ui/avatar';
import { Button } from '@/registry/default/ui/button';
import { Checkbox } from '@/registry/default/ui/checkbox';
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
import { Field, FieldDescription, FieldError, FieldLabel } from '@/registry/default/ui/field';
import { Form } from '@/registry/default/ui/form';
import { Label } from '@/registry/default/ui/label';
import {
  Select,
  SelectItem,
  SelectPopup,
  SelectTrigger,
  SelectValue,
} from '@/registry/default/ui/select';
import { Textarea } from '@/registry/default/ui/textarea';

const people = {
  TC: {
    name: 'Tim Collins',
    note: 'Field engineer, in Dublin until 17:00',
    color: 'bg-jade-500/12 text-jade-700 dark:bg-jade-400/16 dark:text-jade-300',
  },
  AK: {
    name: 'Anton Klymko',
    note: 'Field engineer, in Leeds until 16:00',
    color: 'bg-citron-400/12 text-citron-700 dark:bg-citron-300/16 dark:text-citron-300',
  },
  ML: {
    name: 'Michael Lever',
    note: 'Service desk, there until 18:00',
    color: 'bg-iris-500/12 text-iris-700 dark:bg-iris-400/16 dark:text-iris-300',
  },
  AQ: {
    name: 'Anthony Quane',
    note: 'Service desk, there until 17:00',
    color: 'bg-azure-500/12 text-azure-700 dark:bg-azure-400/16 dark:text-azure-300',
  },
};

type PersonId = keyof typeof people;
type Handover = { owner: PersonId; done: string; tell: boolean };
type PartProps = { handover: Handover; onChange: (changes: Partial<Handover>) => void };

const personIds = Object.keys(people) as PersonId[];

const firstHandover: Handover = {
  owner: 'TC',
  done: 'Replaced the patch cable, still no link. Port 12 on the old switch works.',
  tell: false,
};

const Person = ({ id }: { id: PersonId }) => (
  <span className="flex items-center gap-2">
    <Avatar aria-hidden="true" className="[--avatar-size:--spacing(5)]">
      <AvatarFallback className={cn('text-[.5rem]', people[id].color)}>{id}</AvatarFallback>
    </Avatar>
    <span className="truncate">{people[id].name}</span>
  </span>
);

const Owner = ({ handover: { owner }, onChange }: PartProps) => (
  <Field>
    <FieldLabel>New owner</FieldLabel>
    <Select onValueChange={(next) => onChange({ owner: next ?? owner })} value={owner}>
      <SelectTrigger className="ps-1.5">
        <SelectValue>{(id: PersonId) => <Person id={id} />}</SelectValue>
      </SelectTrigger>
      <SelectPopup>
        {personIds.map((id) => (
          <SelectItem key={id} value={id}>
            <Person id={id} />
          </SelectItem>
        ))}
      </SelectPopup>
    </Select>
    <FieldDescription aria-live="polite">{people[owner].note}</FieldDescription>
  </Field>
);

const HandoverFields = ({ handover, onChange }: PartProps) => (
  <>
    <Owner handover={handover} onChange={onChange} />
    <Field name="done">
      <FieldLabel>What was done so far</FieldLabel>
      <Textarea
        onChange={(event) => onChange({ done: event.target.value })}
        placeholder="e.g. Restarted the switch, no change"
        required
        value={handover.done}
      />
      <FieldError>Write what was done, so nobody does it twice</FieldError>
    </Field>
    <Label className="self-start font-normal">
      <Checkbox checked={handover.tell} onCheckedChange={(tell) => onChange({ tell })} />
      Tell me when it is closed
    </Label>
  </>
);

export function Dialog25() {
  const [open, setOpen] = useState(false);
  // The draft lives outside the popup, so a press beside the dialog loses nothing.
  const [handover, setHandover] = useState(firstHandover);
  // Cancel drops the draft. It goes when the dialog opens again, so nothing changes as it fades.
  const [dropped, setDropped] = useState(false);

  const handleOpenChange = (next: boolean) => {
    setOpen(next);
    if (!next || !dropped) return;
    setHandover(firstHandover);
    setDropped(false);
  };
  const handOver = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setOpen(false);
  };

  return (
    <Dialog onOpenChange={handleOpenChange} open={open}>
      <DialogTrigger render={<Button variant="outline" />}>Hand over…</DialogTrigger>
      <DialogPopup className="sm:max-w-96" showCloseButton={false}>
        <DialogHeader>
          <DialogTitle>Hand over INC-2041</DialogTitle>
          <DialogDescription>Switch down in Hall 2, Dublin</DialogDescription>
        </DialogHeader>
        <Form className="contents" onSubmit={handOver}>
          <DialogPanel className="flex flex-col gap-5">
            <HandoverFields
              handover={handover}
              onChange={(changes) => setHandover({ ...handover, ...changes })}
            />
          </DialogPanel>
          <DialogFooter>
            <DialogClose onClick={() => setDropped(true)} render={<Button variant="ghost" />}>
              Cancel
            </DialogClose>
            <Button type="submit">Hand over</Button>
          </DialogFooter>
        </Form>
      </DialogPopup>
    </Dialog>
  );
}
