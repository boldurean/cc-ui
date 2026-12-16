'use client';

import { ArrowUpIcon, MessageCircleIcon } from 'lucide-react';
import { type FormEvent, useRef, useState } from 'react';
import { Button } from '@/registry/default/ui/button';
import { Field, FieldLabel } from '@/registry/default/ui/field';
import { Form } from '@/registry/default/ui/form';
import { Input } from '@/registry/default/ui/input';
import {
  Sheet,
  SheetDescription,
  SheetFooter,
  SheetHeader,
  SheetPanel,
  SheetPopup,
  SheetTitle,
  SheetTrigger,
} from '@/registry/default/ui/sheet';

type Message = { id: string; from: string; at: string; text: string };

const you = 'You';

const talk: Message[] = [
  {
    id: 'ask',
    from: 'Fergal Coffey',
    at: '13:02',
    text: 'Dublin builds the rack tomorrow. Can the rail kits come sooner?',
  },
  { id: 'packed', from: you, at: '13:10', text: 'Hartmann packs them tonight' },
  {
    id: 'lift',
    from: 'Tim Collins',
    at: '13:24',
    text: 'I pass their warehouse at 7:30 tomorrow. I can take them along.',
  },
  { id: 'told', from: you, at: '13:26', text: 'Perfect, they know you are coming' },
  { id: 'thanks', from: 'Fergal Coffey', at: '13:31', text: 'You two saved my week' },
];

// Runs once per message, when it appears, so typing never moves the talk.
const showLatest = (row: HTMLLIElement | null) => {
  row?.scrollIntoView({ block: 'nearest' });
};

const Bubble = ({ from, at, text }: Message) => (
  <li
    className={`flex max-w-4/5 scroll-mb-6 flex-col gap-1 ${from === you ? 'items-end self-end' : 'items-start self-start'}`}
    ref={showLatest}
  >
    <p className="text-muted-foreground text-xs">
      {from}, {at}
    </p>
    <p
      className={`wrap-anywhere rounded-xl px-3 py-2 text-sm ${from === you ? 'bg-primary/8 dark:bg-primary/24' : 'bg-muted'}`}
    >
      {text}
    </p>
  </li>
);

type ComposerProps = {
  draft: string;
  onDraftChange: (draft: string) => void;
  onSend: (text: string) => void;
};

const Composer = ({ draft, onDraftChange, onSend }: ComposerProps) => {
  const input = useRef<HTMLInputElement>(null);
  const text = draft.trim();

  const send = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (text === '') return;
    onSend(text);
    onDraftChange('');
    input.current?.focus();
  };

  return (
    <Form onSubmit={send}>
      <SheetFooter className="flex-row items-end">
        <Field className="min-w-0 flex-1">
          <FieldLabel>Message</FieldLabel>
          <Input
            autoComplete="off"
            onValueChange={onDraftChange}
            placeholder="e.g. The rack is ready"
            ref={input}
            value={draft}
          />
        </Field>
        <Button aria-label="Send" disabled={text === ''} size="icon" type="submit">
          <ArrowUpIcon aria-hidden="true" />
        </Button>
      </SheetFooter>
    </Form>
  );
};

export function Sheet10() {
  const [messages, setMessages] = useState(talk);
  // Lives outside the popup, so a half-written message is still there after the sheet closes.
  const [draft, setDraft] = useState('Dublin is ready from 9:00');
  const send = (text: string) =>
    setMessages((sent) => [
      ...sent,
      { id: `sent-${sent.length}`, from: you, at: 'just now', text },
    ]);

  return (
    <Sheet>
      <SheetTrigger render={<Button variant="outline" />}>
        <MessageCircleIcon aria-hidden="true" />
        Comments
        <span className="text-muted-foreground tabular-nums">{messages.length}</span>
      </SheetTrigger>
      <SheetPopup>
        <SheetHeader>
          <SheetTitle>PO-48207</SheetTitle>
          <div className="flex justify-between gap-4 text-sm">
            <SheetDescription>80 rail kits, 1U, to Dublin</SheetDescription>
            <p className="text-muted-foreground tabular-nums">€1,000</p>
          </div>
        </SheetHeader>
        <SheetPanel>
          <ul aria-label="Comments" aria-live="polite" className="flex flex-col gap-4">
            {messages.map((message) => (
              <Bubble key={message.id} {...message} />
            ))}
          </ul>
        </SheetPanel>
        <Composer draft={draft} onDraftChange={setDraft} onSend={send} />
      </SheetPopup>
    </Sheet>
  );
}
