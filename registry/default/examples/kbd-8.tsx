'use client';

import { type KeyboardEvent, useState } from 'react';
import { Button } from '@/registry/default/ui/button';
import {
  Card,
  CardAction,
  CardDescription,
  CardFooter,
  CardHeader,
  CardPanel,
  CardTitle,
} from '@/registry/default/ui/card';
import { Field, FieldLabel } from '@/registry/default/ui/field';
import { Kbd, KbdGroup } from '@/registry/default/ui/kbd';
import { Textarea } from '@/registry/default/ui/textarea';

const parts = [
  { name: 'Rail kit, 2U', count: 12, price: 5 },
  { name: 'Patch cable, 3 m', count: 40, price: 4 },
];

const total = parts.reduce((sum, { count, price }) => sum + count * price, 0);
const euros = (amount: number) => `€${amount.toLocaleString('en')}`;

const notes = {
  open: 'Not saved yet',
  saved: 'Draft saved',
  sent: 'Sent to Hartmann',
};

type State = keyof typeof notes;

const Parts = () => (
  <ul className="flex flex-col gap-2 text-sm tabular-nums">
    {parts.map(({ name, count, price }) => (
      <li className="flex items-center gap-3" key={name}>
        <span className="min-w-0 flex-1">{name}</span>
        <span className="text-muted-foreground @max-xs:hidden">
          {count} × €{price.toFixed(2)}
        </span>
        <span className="w-12 text-right">{euros(count * price)}</span>
      </li>
    ))}
  </ul>
);

// A narrow card leaves the keys out. A phone has no use for them.
const Keys = ({ keys, look }: { keys: string[]; look?: string }) => (
  <KbdGroup className="-me-1 @max-[22rem]:hidden">
    {keys.map((key) => (
      <Kbd className={look} key={key}>
        {key}
      </Kbd>
    ))}
  </KbdGroup>
);

type ActionsProps = { onReopen: () => void; onSave: () => void; onSend: () => void; sent: boolean };

// Send stays in its place when it is off, so a second press can't take the order back.
const Actions = ({ onReopen, onSave, onSend, sent }: ActionsProps) => (
  <>
    <Button
      aria-keyshortcuts={sent ? undefined : 'Meta+S Control+S'}
      className="@max-[27rem]:flex-1"
      onClick={sent ? onReopen : onSave}
      variant="outline"
    >
      {sent ? 'Take it back' : 'Save draft'}
      {!sent && <Keys keys={['⌘', 'S']} />}
    </Button>
    <Button
      aria-keyshortcuts="Meta+Enter Control+Enter"
      className="@max-[27rem]:flex-1"
      disabled={sent}
      focusableWhenDisabled
      onClick={onSend}
    >
      Send order
      <Keys keys={['⌘', 'Enter']} look="bg-primary-foreground/16 text-primary-foreground" />
    </Button>
  </>
);

export function Kbd8() {
  const [state, setState] = useState<State>('open');
  const [note, setNote] = useState('Please send both in one box');
  const sent = state === 'sent';

  const save = () => setState(sent ? 'sent' : 'saved');
  const send = () => setState('sent');
  const runs: Record<string, (() => void) | undefined> = { s: save, enter: send };
  const handleKeyDown = (event: KeyboardEvent) => {
    const run = runs[event.key.toLowerCase()];
    if (!(event.metaKey || event.ctrlKey) || run === undefined) return;
    event.preventDefault();
    run();
  };
  const handleNote = (words: string) => {
    setNote(words);
    setState('open');
  };

  return (
    <Card
      className="@container w-full max-w-md outline-none"
      onKeyDown={handleKeyDown}
      tabIndex={-1}
    >
      <CardHeader>
        <CardTitle>Order to Hartmann</CardTitle>
        <CardAction className="font-semibold text-sm tabular-nums">{euros(total)}</CardAction>
      </CardHeader>
      <CardPanel className="flex flex-col gap-4">
        <Parts />
        <Field>
          <FieldLabel>Note to Hartmann</FieldLabel>
          <Textarea
            onChange={(event) => handleNote(event.target.value)}
            readOnly={sent}
            value={note}
          />
        </Field>
      </CardPanel>
      <CardFooter className="@max-[27rem]:flex-wrap">
        <CardDescription aria-live="polite" className="@max-[27rem]:basis-full @max-[27rem]:pt-1">
          {notes[state]}
        </CardDescription>
        <Actions onReopen={() => setState('open')} onSave={save} onSend={send} sent={sent} />
      </CardFooter>
    </Card>
  );
}
