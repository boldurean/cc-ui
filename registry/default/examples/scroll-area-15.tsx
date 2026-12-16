'use client';

import { ArrowUpIcon } from 'lucide-react';
import { useEffect, useRef, useState, type FormEvent } from 'react';
import { Avatar, AvatarFallback } from '@/registry/default/ui/avatar';
import { Button } from '@/registry/default/ui/button';
import { Field, FieldLabel } from '@/registry/default/ui/field';
import { Frame, FrameHeader, FramePanel, FrameTitle } from '@/registry/default/ui/frame';
import { Input } from '@/registry/default/ui/input';
import { ScrollArea } from '@/registry/default/ui/scroll-area';

const anton = {
  name: 'Anton Klymko',
  initials: 'AK',
  color: 'bg-citron-400/12 text-citron-700 dark:bg-citron-300/16 dark:text-citron-300',
};
const michael = {
  name: 'Michael Lever',
  initials: 'ML',
  color: 'bg-iris-500/12 text-iris-700 dark:bg-iris-400/16 dark:text-iris-300',
};

const talk = [
  { from: anton, at: '10:12', text: 'Rack A7 is ready. Only the SSDs are missing.' },
  { from: michael, at: '10:20', text: 'I will ask Northlink where they are.' },
  { from: anton, at: '10:21', text: 'Thank you. The rest of the rack is wired and tested.' },
  { from: michael, at: '10:34', text: 'The box left their warehouse this morning.' },
  { from: anton, at: '10:47', text: 'When do the SSDs for rack A7 come? I need all 8.' },
  { from: michael, at: '10:52', text: 'They come on Thursday, all 8 in one box.' },
  { from: anton, at: '10:58', text: 'Good, then I fit them on Friday at 9:00 in Hall 1.' },
];

const Message = ({ from, at, text }: (typeof talk)[number]) => (
  <li className="flex gap-2">
    <Avatar aria-hidden="true" className="[--avatar-size:--spacing(6)]">
      <AvatarFallback className={`text-[.625rem] ${from.color}`}>{from.initials}</AvatarFallback>
    </Avatar>
    <div className="min-w-0 flex-1">
      <p className="flex items-baseline gap-2 text-xs leading-4">
        <span className="font-medium">{from.name}</span>
        <span className="text-muted-foreground tabular-nums">{at}</span>
      </p>
      <p className="mt-0.5 text-sm leading-5">{text}</p>
    </div>
  </li>
);

const MyMessages = ({ sent }: { sent: { id: number; text: string }[] }) => (
  <div aria-live="polite" className="mt-4 flex flex-col items-end gap-1.5">
    {sent.map(({ id, text }) => (
      <p
        className="wrap-anywhere ms-8 rounded-xl bg-primary/8 px-3 py-1.5 text-sm leading-5 dark:bg-primary/24"
        key={id}
      >
        <span className="sr-only">You: </span>
        {text}
      </p>
    ))}
    <p className="text-muted-foreground text-xs leading-4">Just now</p>
  </div>
);

const Composer = ({ onSend }: { onSend: (text: string) => void }) => {
  const [draft, setDraft] = useState('See you there');
  const input = useRef<HTMLInputElement>(null);
  const text = draft.trim();

  const send = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (text === '') return;
    onSend(text);
    setDraft('');
    input.current?.focus();
  };

  return (
    <form className="flex items-end gap-2 border-t p-2 pt-3" onSubmit={send}>
      <Field className="min-w-0 flex-1">
        <FieldLabel className="px-1">Message</FieldLabel>
        <Input
          autoComplete="off"
          onValueChange={setDraft}
          placeholder="e.g. The hall is open"
          ref={input}
          value={draft}
        />
      </Field>
      <Button aria-label="Send" disabled={text === ''} size="icon" type="submit">
        <ArrowUpIcon aria-hidden="true" />
      </Button>
    </form>
  );
};

export function ScrollArea15() {
  const messages = useRef<HTMLDivElement>(null);
  const [sent, setSent] = useState([{ id: 1, text: 'Friday it is, the hall is open' }]);

  // Opens at the end, and goes there again with every message people send.
  useEffect(() => {
    const viewport = messages.current?.closest('[data-slot=scroll-area-viewport]');
    viewport?.scrollTo({
      top: viewport.scrollHeight,
      behavior: sent.length === 1 ? 'instant' : 'auto',
    });
  }, [sent.length]);

  return (
    <Frame className="w-full max-w-82">
      <FrameHeader className="h-12 flex-row items-center justify-between gap-3 px-4 py-0">
        <FrameTitle>Late SSDs</FrameTitle>
        <p className="text-muted-foreground text-sm">Ticket 2041</p>
      </FrameHeader>
      <FramePanel className="p-0">
        <ScrollArea
          className="h-67 rounded-t-[calc(var(--radius-xl)-1px)] motion-safe:**:data-[slot=scroll-area-viewport]:scroll-smooth"
          scrollFade
        >
          <div className="p-4" ref={messages}>
            <ul aria-label="Messages" className="flex flex-col gap-4">
              {talk.map((message) => (
                <Message key={message.at} {...message} />
              ))}
            </ul>
            <MyMessages sent={sent} />
          </div>
        </ScrollArea>
        <Composer
          onSend={(text) => setSent((before) => [...before, { id: before.length + 1, text }])}
        />
      </FramePanel>
    </Frame>
  );
}
