'use client';

import { type FormEvent, useId, useState } from 'react';
import { Avatar, AvatarFallback } from '@/registry/default/ui/avatar';
import { Button } from '@/registry/default/ui/button';
import {
  Frame,
  FrameFooter,
  FrameHeader,
  FramePanel,
  FrameTitle,
} from '@/registry/default/ui/frame';
import { Input } from '@/registry/default/ui/input';
import { Label } from '@/registry/default/ui/label';

const people = {
  fergal: {
    name: 'Fergal Coffey',
    initials: 'FC',
    color: 'bg-ember-400/12 text-ember-700 dark:bg-ember-300/16 dark:text-ember-300',
  },
  vasilii: {
    name: 'Vasilii Boldurean',
    initials: 'VB',
    color: 'bg-cobalt-500/12 text-cobalt-700 dark:bg-cobalt-400/16 dark:text-cobalt-300',
  },
  michael: {
    name: 'Michael Lever',
    initials: 'ML',
    color: 'bg-iris-500/12 text-iris-700 dark:bg-iris-400/16 dark:text-iris-300',
  },
};

type Note = { id: number; from: keyof typeof people; time: string; text: string };

const firstNotes: Note[] = [
  {
    id: 1,
    from: 'fergal',
    time: '9:12',
    text: 'The label on this rack says C3. Is that not the name of the rack next to it?',
  },
  { id: 2, from: 'vasilii', time: '9:20', text: 'Yes, good eye. A new one is in the printer.' },
  {
    id: 3,
    from: 'michael',
    time: '9:41',
    text: 'Dublin has a wrong one too. Can you print one more and send it over with Tim?',
  },
];

const NoteRow = ({ from, time, text }: Note) => {
  const { name, initials, color } = people[from];

  return (
    <li className="flex gap-3 border-t px-4 py-3 first:border-t-0">
      <Avatar aria-hidden="true" className="[--avatar-size:--spacing(7)]">
        <AvatarFallback className={`text-[.625rem] ${color}`}>{initials}</AvatarFallback>
      </Avatar>
      <div className="min-w-0 flex-1 text-sm">
        <p className="flex items-baseline justify-between gap-2 font-medium leading-5">
          {name}
          <span className="font-normal text-muted-foreground text-xs tabular-nums">{time}</span>
        </p>
        <p className="wrap-anywhere text-muted-foreground leading-5">{text}</p>
      </div>
    </li>
  );
};

export function Frame16() {
  const [notes, setNotes] = useState(firstNotes);
  const [draft, setDraft] = useState('');
  const id = useId();

  const send = (event: FormEvent) => {
    event.preventDefault();
    const text = draft.trim();
    if (text === '') return;
    setNotes([...notes, { id: notes.length + 1, from: 'vasilii', time: 'Now', text }]);
    setDraft('');
  };

  return (
    <Frame className="w-full max-w-md">
      <FrameHeader className="h-12 flex-row items-center justify-between px-4 py-0">
        <FrameTitle>Notes, rack C2</FrameTitle>
        <p className="text-muted-foreground text-sm">Today</p>
      </FrameHeader>
      <FramePanel className="p-0">
        <ul aria-live="polite">
          {notes.map((note) => (
            <NoteRow key={note.id} {...note} />
          ))}
        </ul>
      </FramePanel>
      <FrameFooter className="px-1 pt-2 pb-1">
        <form className="flex items-center gap-2 ps-3" onSubmit={send}>
          <Label className="me-1" htmlFor={id}>
            Reply
          </Label>
          <Input
            id={id}
            onChange={({ currentTarget }) => setDraft(currentTarget.value)}
            value={draft}
          />
          <Button type="submit" variant="outline">
            Send
          </Button>
        </form>
      </FrameFooter>
    </Frame>
  );
}
