'use client';

import { MailIcon } from 'lucide-react';
import { type FormEvent, useEffect, useRef, useState } from 'react';
import { Avatar, AvatarFallback } from '@/registry/default/ui/avatar';
import { Button } from '@/registry/default/ui/button';
import {
  Card,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from '@/registry/default/ui/card';
import {
  Combobox,
  ComboboxChip,
  ComboboxChips,
  ComboboxChipsInput,
  ComboboxCollection,
  ComboboxEmpty,
  ComboboxGroup,
  ComboboxGroupLabel,
  ComboboxItem,
  ComboboxList,
  ComboboxPopup,
} from '@/registry/default/ui/combobox';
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
import { Field, FieldDescription, FieldLabel } from '@/registry/default/ui/field';
import { Form } from '@/registry/default/ui/form';

type Face = { initials: string; color: string };
type Group = { value: string; items: string[] };

const faces: Partial<Record<string, Face>> = {
  'Anthony Quane': {
    initials: 'AQ',
    color: 'bg-azure-500/12 text-azure-700 dark:bg-azure-400/16 dark:text-azure-300',
  },
  'Anton Klymko': {
    initials: 'AK',
    color: 'bg-citron-400/12 text-citron-700 dark:bg-citron-300/16 dark:text-citron-300',
  },
  'Fergal Coffey': {
    initials: 'FC',
    color: 'bg-ember-400/12 text-ember-700 dark:bg-ember-300/16 dark:text-ember-300',
  },
  'Michael Lever': {
    initials: 'ML',
    color: 'bg-iris-500/12 text-iris-700 dark:bg-iris-400/16 dark:text-iris-300',
  },
  'Tim Collins': {
    initials: 'TC',
    color: 'bg-jade-500/12 text-jade-700 dark:bg-jade-400/16 dark:text-jade-300',
  },
  'Vasilii Boldurean': {
    initials: 'VB',
    color: 'bg-cobalt-500/12 text-cobalt-700 dark:bg-cobalt-400/16 dark:text-cobalt-300',
  },
};

const groups: Group[] = [
  { value: 'People', items: Object.keys(faces) },
  {
    value: 'Mailboxes',
    items: ['orders@example.com', 'service.desk@example.com', 'stock@example.com'],
  },
];

const countOf = (count: number, one: string, many: string) =>
  count === 0 ? [] : [`${count} ${count === 1 ? one : many}`];

const whoGetsIt = (names: string[]) => {
  const people = names.filter((name) => faces[name] !== undefined).length;
  const parts = [
    ...countOf(people, 'person', 'people'),
    ...countOf(names.length - people, 'mailbox', 'mailboxes'),
  ];
  return parts.length === 0 ? 'Nobody will get it yet' : `${parts.join(' and ')} will get it`;
};

const FaceOf = ({ face: { initials, color } }: { face: Face }) => (
  <Avatar aria-hidden="true" className="[--avatar-size:--spacing(5)]">
    <AvatarFallback className={`text-[.5rem] ${color}`}>{initials}</AvatarFallback>
  </Avatar>
);

const Choice = ({ name }: { name: string }) => {
  const face = faces[name];

  return (
    <span className="flex items-center gap-2">
      <span className="flex size-5 shrink-0 items-center justify-center">
        {face ? <FaceOf face={face} /> : <MailIcon aria-hidden="true" className="opacity-80" />}
      </span>
      <span className="truncate">{name}</span>
    </span>
  );
};

const Chip = ({ name }: { name: string }) => {
  const face = faces[name];

  return (
    <ComboboxChip aria-label={name} removeProps={{ 'aria-label': `Remove ${name}` }}>
      {face && (
        <span className="-ms-1.5 me-1.5 flex">
          <FaceOf face={face} />
        </span>
      )}
      {name}
    </ComboboxChip>
  );
};

// Three lines from the start, so a new chip moves nothing. With more, the box scrolls to it.
const Chips = ({ names }: { names: string[] }) => {
  const box = useRef<HTMLDivElement>(null);
  const newest = names.at(-1);

  useEffect(() => {
    if (newest !== undefined) box.current?.scrollTo({ top: box.current.scrollHeight });
  }, [newest]);

  return (
    <div
      className="flex h-23 w-full flex-wrap content-start gap-1 overflow-y-auto *:min-h-7 sm:h-20 sm:*:min-h-6"
      ref={box}
    >
      {names.map((name) => (
        <Chip key={name} name={name} />
      ))}
      <ComboboxChipsInput placeholder={names.length > 0 ? undefined : 'e.g. Fergal Coffey'} />
    </div>
  );
};

type SendToProps = { names: string[]; onChange: (names: string[]) => void };

const SendTo = ({ names, onChange }: SendToProps) => (
  <Field>
    <FieldLabel>Send to</FieldLabel>
    <Combobox autoHighlight items={groups} multiple onValueChange={onChange} value={names}>
      <ComboboxChips>
        <Chips names={names} />
      </ComboboxChips>
      <ComboboxPopup>
        <ComboboxEmpty>No people or mailboxes match</ComboboxEmpty>
        <ComboboxList>
          {({ value, items }: Group) => (
            <ComboboxGroup items={items} key={value}>
              <ComboboxGroupLabel>{value}</ComboboxGroupLabel>
              <ComboboxCollection>
                {(name: string) => (
                  <ComboboxItem key={name} value={name}>
                    <Choice name={name} />
                  </ComboboxItem>
                )}
              </ComboboxCollection>
            </ComboboxGroup>
          )}
        </ComboboxList>
      </ComboboxPopup>
    </Combobox>
    <FieldDescription aria-live="polite">{whoGetsIt(names)}</FieldDescription>
  </Field>
);

export function Combobox25() {
  const [open, setOpen] = useState(false);
  const [names, setNames] = useState(['Tim Collins', 'Anton Klymko', 'stock@example.com']);
  const [saved, setSaved] = useState(0);

  const save = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setSaved(names.length);
    setOpen(false);
  };

  return (
    <Card className="w-full max-w-82">
      <CardHeader>
        <CardTitle>Rail kit, 2U</CardTitle>
        <CardDescription>12 left in Dublin</CardDescription>
      </CardHeader>
      <CardFooter>
        <CardDescription aria-live="polite">
          {saved === 0 ? 'No alert yet' : `${saved} will get it`}
        </CardDescription>
        <Dialog onOpenChange={setOpen} open={open}>
          <DialogTrigger render={<Button variant="outline" />}>
            {saved === 0 ? 'Set alert…' : 'Edit alert…'}
          </DialogTrigger>
          <DialogPopup className="sm:max-w-96" showCloseButton={false}>
            <DialogHeader>
              <DialogTitle>Alert for low stock</DialogTitle>
              <DialogDescription>
                Rail kit, 2U. 12 left, the alert goes out at 10.
              </DialogDescription>
            </DialogHeader>
            <Form className="contents" onSubmit={save}>
              <DialogPanel>
                <SendTo names={names} onChange={setNames} />
              </DialogPanel>
              <DialogFooter>
                <DialogClose render={<Button variant="ghost" />}>Cancel</DialogClose>
                <Button disabled={names.length === 0} type="submit">
                  Save alert
                </Button>
              </DialogFooter>
            </Form>
          </DialogPopup>
        </Dialog>
      </CardFooter>
    </Card>
  );
}
