'use client';

import { type FormEvent, useEffect, useId, useRef, useState } from 'react';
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
import { ScrollArea } from '@/registry/default/ui/scroll-area';
import { Skeleton } from '@/registry/default/ui/skeleton';

const people = {
  michael: {
    name: 'Michael Lever',
    initials: 'ML',
    color: 'bg-iris-500/12 text-iris-700 dark:bg-iris-400/16 dark:text-iris-300',
  },
  tim: {
    name: 'Tim Collins',
    initials: 'TC',
    color: 'bg-jade-500/12 text-jade-700 dark:bg-jade-400/16 dark:text-jade-300',
  },
  anton: {
    name: 'Anton Klymko',
    initials: 'AK',
    color: 'bg-citron-400/12 text-citron-700 dark:bg-citron-300/16 dark:text-citron-300',
  },
  vasilii: {
    name: 'Vasilii Boldurean',
    initials: 'VB',
    color: 'bg-cobalt-500/12 text-cobalt-700 dark:bg-cobalt-400/16 dark:text-cobalt-300',
  },
};

type Note = { id: string; from: keyof typeof people; time: string; text: string };
type Step = 'held' | 'asking' | 'here';

const firstNote: Note = {
  id: 'note-1',
  from: 'michael',
  time: '13:40',
  text: 'The fan in Hall 2 is loud. The room is at 24 °C, so it can wait.',
};

const laterNotes: Note[] = [
  {
    id: 'note-2',
    from: 'tim',
    time: '13:52',
    text: 'There is a spare fan in the van. I can be in Hall 2 at 15:30 today.',
  },
  {
    id: 'note-3',
    from: 'anton',
    time: '14:05',
    text: 'Thanks, Tim. Two fans in this row are from the same year. I put a spare for the other one on the order list.',
  },
];

// One bar for each line of the note. On a small phone the words need one line more.
const extraLine = '@2xs:hidden';
const bars = [
  {
    id: 'note-2',
    name: 'w-16',
    lines: [
      { id: 'one', width: 'w-58', show: '' },
      { id: 'two', width: 'w-35', show: '' },
      { id: 'three', width: 'w-18', show: extraLine },
    ],
  },
  {
    id: 'note-3',
    name: 'w-20',
    lines: [
      { id: 'one', width: 'w-55', show: '' },
      { id: 'two', width: 'w-59', show: '' },
      { id: 'three', width: 'w-39', show: '' },
      { id: 'four', width: 'w-38', show: extraLine },
    ],
  },
];

const answerTime = 1400;

const NoteRow = ({ from, time, text }: Note) => (
  <li className="flex gap-3">
    <Avatar aria-hidden="true" className="[--avatar-size:--spacing(7)]">
      <AvatarFallback className={`text-[.625rem] ${people[from].color}`}>
        {people[from].initials}
      </AvatarFallback>
    </Avatar>
    <div className="min-w-0 flex-1 text-sm leading-5">
      <p className="flex items-center justify-between gap-2 font-medium">
        {people[from].name}
        <span className="font-normal text-muted-foreground text-xs tabular-nums leading-5">
          {time}
        </span>
      </p>
      <p className="wrap-anywhere">{text}</p>
    </div>
  </li>
);

const NoteSkeleton = ({ name, lines }: (typeof bars)[number]) => (
  <li className="flex gap-3">
    <Skeleton className="size-7 shrink-0 rounded-full" />
    <div className="min-w-0 flex-1">
      <div className="flex h-5 items-center">
        <Skeleton className={`h-2.5 rounded-full ${name}`} />
      </div>
      {lines.map(({ id, width, show }) => (
        <div className={`flex h-5 items-center ${show}`} key={id}>
          <Skeleton className={`h-2 max-w-full rounded-full ${width}`} />
        </div>
      ))}
    </div>
  </li>
);

const NoteForm = ({ onSend }: { onSend: (text: string) => void }) => {
  const [text, setText] = useState('');
  const id = useId();

  const send = (event: FormEvent) => {
    event.preventDefault();
    if (text.trim() === '') return;
    onSend(text.trim());
    setText('');
  };

  return (
    <form className="flex flex-col gap-2" onSubmit={send}>
      <Label className="px-3" htmlFor={id}>
        Your note
      </Label>
      <div className="flex gap-2">
        <Input
          autoComplete="off"
          id={id}
          onChange={({ currentTarget }) => setText(currentTarget.value)}
          placeholder="e.g. The new fan is in"
          value={text}
        />
        <Button disabled={text.trim() === ''} focusableWhenDisabled type="submit" variant="outline">
          Send
        </Button>
      </div>
    </form>
  );
};

export function Skeleton11() {
  // The bars stay until the first press, so there is time to look at them.
  const [step, setStep] = useState<Step>('held');
  const [sent, setSent] = useState<Note[]>([]);
  const list = useRef<HTMLUListElement>(null);
  const loaded = step === 'here';

  useEffect(() => {
    if (step !== 'asking') return undefined;
    const answer = window.setTimeout(() => setStep('here'), answerTime);
    return () => window.clearTimeout(answer);
  }, [step]);

  // A new note comes into view at the end of the list.
  useEffect(() => {
    if (sent.length === 0) return;
    const viewport = list.current?.closest('[data-slot=scroll-area-viewport]');
    viewport?.scrollTo({ top: viewport.scrollHeight });
  }, [sent.length]);

  const send = (text: string) =>
    setSent([...sent, { id: `note-${sent.length + 4}`, from: 'vasilii', time: '14:08', text }]);

  return (
    <div className="flex w-full max-w-82 flex-col items-center gap-4">
      <Frame className="@container w-full">
        <FrameHeader className="h-12 flex-row items-center justify-between px-4 py-0">
          <FrameTitle>Ticket 4812</FrameTitle>
          <p className="text-muted-foreground text-sm tabular-nums">{3 + sent.length} notes</p>
        </FrameHeader>
        <FramePanel className="p-0">
          <ScrollArea
            className="h-80 @max-2xs:h-90 rounded-[calc(var(--radius-xl)-1px)]"
            scrollFade
          >
            <ul
              aria-busy={!loaded}
              aria-label="Notes"
              className="flex flex-col gap-8 p-4"
              ref={list}
            >
              <NoteRow {...firstNote} />
              {loaded
                ? laterNotes.map((note) => <NoteRow key={note.id} {...note} />)
                : bars.map((note) => <NoteSkeleton key={note.id} {...note} />)}
              {sent.map((note) => (
                <NoteRow key={note.id} {...note} />
              ))}
            </ul>
          </ScrollArea>
        </FramePanel>
        <FrameFooter className="px-0 pt-3 pb-0">
          <NoteForm onSend={send} />
        </FrameFooter>
      </Frame>
      <Button
        onClick={() => setStep(step === 'held' ? 'here' : 'asking')}
        size="sm"
        variant="outline"
      >
        {step === 'held' ? 'Show it loaded' : 'Load it again'}
      </Button>
      <output className="sr-only">{loaded ? 'All notes are here' : 'Getting two notes'}</output>
    </div>
  );
}
