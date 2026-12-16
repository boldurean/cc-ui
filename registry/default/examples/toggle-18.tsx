'use client';

import { useState } from 'react';
import { Avatar, AvatarFallback } from '@/registry/default/ui/avatar';
import { Frame, FrameHeader, FramePanel, FrameTitle } from '@/registry/default/ui/frame';
import { ScrollArea } from '@/registry/default/ui/scroll-area';
import { Toggle } from '@/registry/default/ui/toggle';

const thread = [
  {
    time: '10:12',
    author: 'Michael Lever',
    initials: 'ML',
    color: 'bg-iris-500/12 text-iris-700 dark:bg-iris-400/16 dark:text-iris-300',
    text: 'All port lights in Hall 2 are dark. Is somebody close to the core switch?',
    notesAfter: [
      { time: '10:13', text: 'Ticket 4831 opened' },
      { time: '10:14', text: '24 ports down in Hall 2' },
      { time: '10:20', text: 'Anton Klymko joined' },
      { time: '10:26', text: 'No answer from the core switch' },
    ],
  },
  {
    time: '10:31',
    author: 'Anton Klymko',
    initials: 'AK',
    color: 'bg-citron-400/12 text-citron-700 dark:bg-citron-300/16 dark:text-citron-300',
    text: 'I am right next to it. One cable came loose, it goes back in now.',
    notesAfter: [
      { time: '10:33', text: 'The core switch answers' },
      { time: '10:36', text: '24 ports up in Hall 2' },
    ],
  },
  {
    time: '10:40',
    author: 'Vasilii Boldurean',
    initials: 'VB',
    color: 'bg-cobalt-500/12 text-cobalt-700 dark:bg-cobalt-400/16 dark:text-cobalt-300',
    text: 'All green again. Thank you both.',
    notesAfter: [],
  },
];

type Message = (typeof thread)[number];
type Notes = Message['notesAfter'];

const MessageRow = ({ author, initials, color, time, text }: Message) => (
  <div className="flex gap-3">
    <Avatar aria-hidden="true" className="[--avatar-size:--spacing(7)]">
      <AvatarFallback className={color}>{initials}</AvatarFallback>
    </Avatar>
    <div className="flex-1 text-sm leading-5">
      <p className="flex items-center justify-between gap-2">
        <span className="font-semibold">{author}</span>
        <span className="text-muted-foreground text-xs tabular-nums">{time}</span>
      </p>
      <p className="mt-0.5">{text}</p>
    </div>
  </div>
);

const HiddenNotes = ({ count }: { count: number }) => (
  <p className="my-7.5 flex items-center gap-2.5 text-muted-foreground text-xs leading-4 before:h-px before:flex-1 before:bg-border after:h-px after:flex-1 after:bg-border">
    {count} automatic notes hidden
  </p>
);

const NoteList = ({ notes }: { notes: Notes }) => (
  <ul className="my-4 ms-10 grid gap-1.5 text-muted-foreground text-xs leading-4">
    {notes.map(({ time, text }) => (
      <li className="flex justify-between gap-2" key={time}>
        {text}
        <span className="tabular-nums">{time}</span>
      </li>
    ))}
  </ul>
);

export function Toggle18() {
  const [peopleOnly, setPeopleOnly] = useState(true);

  return (
    <Frame className="w-full max-w-md">
      <FrameHeader className="h-12 flex-row items-center justify-between gap-2 py-0 ps-4 pe-2">
        <FrameTitle>No network in Hall 2</FrameTitle>
        <Toggle onPressedChange={setPeopleOnly} pressed={peopleOnly} size="sm" variant="outline">
          People only
        </Toggle>
      </FrameHeader>
      {/* The height stays, so the toggle keeps its place while notes come and go. */}
      <FramePanel className="h-92 overflow-hidden p-0">
        <ScrollArea scrollFade>
          <ul className="p-5">
            {thread.map((message) => (
              <li key={message.time}>
                <MessageRow {...message} />
                {message.notesAfter.length > 0 &&
                  (peopleOnly ? (
                    <HiddenNotes count={message.notesAfter.length} />
                  ) : (
                    <NoteList notes={message.notesAfter} />
                  ))}
              </li>
            ))}
          </ul>
        </ScrollArea>
      </FramePanel>
    </Frame>
  );
}
