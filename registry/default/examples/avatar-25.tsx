'use client';

import { type FormEvent, useEffect, useId, useRef, useState } from 'react';
import { Avatar, AvatarFallback } from '@/registry/default/ui/avatar';
import { Button } from '@/registry/default/ui/button';
import { Frame, FrameHeader, FramePanel, FrameTitle } from '@/registry/default/ui/frame';
import { Input } from '@/registry/default/ui/input';
import { Label } from '@/registry/default/ui/label';
import { ScrollArea } from '@/registry/default/ui/scroll-area';

const people = {
  michael: {
    name: 'Michael Lever',
    initials: 'ML',
    tone: 'bg-iris-500/12 text-iris-700 dark:bg-iris-400/16 dark:text-iris-300',
  },
  tim: {
    name: 'Tim Collins',
    initials: 'TC',
    tone: 'bg-jade-500/12 text-jade-700 dark:bg-jade-400/16 dark:text-jade-300',
  },
  fergal: {
    name: 'Fergal Coffey',
    initials: 'FC',
    tone: 'bg-ember-400/12 text-ember-700 dark:bg-ember-300/16 dark:text-ember-300',
  },
  vasilii: {
    name: 'Vasilii Boldurean',
    initials: 'VB',
    tone: 'bg-cobalt-500/12 text-cobalt-700 dark:bg-cobalt-400/16 dark:text-cobalt-300',
  },
};

type Writer = keyof typeof people;
type Note = { id: string; from: Writer; time: string; lines: string[] };

const firstNotes: Note[] = [
  {
    id: 'note-1',
    from: 'michael',
    time: '08:52',
    lines: ['Disk 4 in rack B3 shows a red light.'],
  },
  {
    id: 'note-2',
    from: 'tim',
    time: '09:10',
    lines: ['I have a spare SD-018 in the car.', 'The new disk is in, and the light is green.'],
  },
  {
    id: 'note-3',
    from: 'fergal',
    time: '09:34',
    lines: ['18 are left in stock, so I do not order yet.'],
  },
];

const Face = ({ from }: { from: Writer }) => (
  <Avatar aria-hidden="true">
    <AvatarFallback className={people[from].tone}>{people[from].initials}</AvatarFallback>
  </Avatar>
);

const NoteRow = ({ from, lines, time }: Note) => (
  <li className="flex gap-3">
    <Face from={from} />
    <div className="flex min-w-0 flex-1 flex-col gap-1 text-sm leading-5">
      <p className="flex items-baseline gap-2 font-semibold">
        {people[from].name}
        <span className="font-normal text-muted-foreground text-xs tabular-nums">{time}</span>
      </p>
      {lines.map((line) => (
        <p className="wrap-anywhere" key={line}>
          {line}
        </p>
      ))}
    </div>
  </li>
);

const NoteForm = ({ onSend }: { onSend: (text: string) => void }) => {
  const [text, setText] = useState('Thank you, Tim');
  const id = useId();

  const send = (event: FormEvent) => {
    event.preventDefault();
    if (text.trim() === '') return;
    onSend(text.trim());
    setText('');
  };

  return (
    <form className="flex items-end gap-3 border-t px-4 pt-2.5 pb-3" onSubmit={send}>
      <span className="flex h-9 items-center sm:h-8 @max-xs:hidden">
        <Face from="vasilii" />
      </span>
      <div className="flex min-w-0 flex-1 flex-col gap-2">
        <Label htmlFor={id}>Your note</Label>
        <Input
          autoComplete="off"
          id={id}
          onChange={({ currentTarget }) => setText(currentTarget.value)}
          placeholder="e.g. Thank you, Tim"
          value={text}
        />
      </div>
      <Button disabled={text.trim() === ''} focusableWhenDisabled type="submit">
        Send
      </Button>
    </form>
  );
};

export function Avatar25() {
  const [sent, setSent] = useState<Note[]>([]);
  const list = useRef<HTMLUListElement>(null);

  // A new note comes into view at the end of the list.
  useEffect(() => {
    if (sent.length === 0) return;
    const viewport = list.current?.closest('[data-slot=scroll-area-viewport]');
    viewport?.scrollTo({ top: viewport.scrollHeight });
  }, [sent.length]);

  const send = (text: string) =>
    setSent([
      ...sent,
      { id: `sent-${sent.length}`, from: 'vasilii', time: '09:41', lines: [text] },
    ]);

  return (
    <Frame className="@container w-full max-w-md">
      <FrameHeader className="h-12 flex-row items-center gap-2 px-4 py-0 text-muted-foreground text-sm">
        <FrameTitle className="text-foreground">Swap a disk</FrameTitle>
        <p className="flex-1">Ticket 5131</p>
        <p className="@max-xs:hidden">Dublin, Hall 1</p>
      </FrameHeader>
      <FramePanel className="overflow-hidden p-0">
        <ScrollArea className="h-65 @max-xs:h-84" scrollFade>
          <ul aria-label="Notes" aria-live="polite" className="flex flex-col gap-8 p-4" ref={list}>
            {[...firstNotes, ...sent].map((note) => (
              <NoteRow key={note.id} {...note} />
            ))}
          </ul>
        </ScrollArea>
        <NoteForm onSend={send} />
      </FramePanel>
    </Frame>
  );
}
