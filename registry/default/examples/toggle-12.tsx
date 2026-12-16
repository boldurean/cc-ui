'use client';

import { PinIcon } from 'lucide-react';
import { useState } from 'react';
import { Avatar, AvatarFallback } from '@/registry/default/ui/avatar';
import { Frame, FrameHeader, FramePanel, FrameTitle } from '@/registry/default/ui/frame';
import { Toggle } from '@/registry/default/ui/toggle';

const notes = [
  {
    id: 'key',
    author: 'Tim Collins',
    initials: 'TC',
    color: 'bg-jade-500/12 text-jade-700 dark:bg-jade-400/16 dark:text-jade-300',
    time: 'Today, 9:40',
    text: 'The key for this rack is with the front desk, not in the box.',
  },
  {
    id: 'cable',
    author: 'Michael Lever',
    initials: 'ML',
    color: 'bg-iris-500/12 text-iris-700 dark:bg-iris-400/16 dark:text-iris-300',
    time: 'Yesterday, 16:05',
    text: 'I changed the cable on port 12. The old one is in the bin.',
  },
];

type NoteProps = {
  note: (typeof notes)[number];
  pinned: boolean;
  onPin: (pinned: boolean) => void;
};

const Note = ({ note, pinned, onPin }: NoteProps) => (
  <li
    className={`border-t p-4 transition-colors first:border-t-0 ${pinned ? 'bg-ember-400/8' : ''}`}
  >
    <div className="flex items-center gap-3">
      <Avatar aria-hidden="true">
        <AvatarFallback className={note.color}>{note.initials}</AvatarFallback>
      </Avatar>
      <div className="min-w-0 flex-1">
        <p className="font-medium text-sm leading-5">{note.author}</p>
        <p className="text-muted-foreground text-xs leading-4">
          {pinned && <span className="font-medium text-foreground">Pinned, </span>}
          {pinned ? note.time.toLowerCase() : note.time}
        </p>
      </div>
      <Toggle
        aria-label={`Pinned: note from ${note.author}`}
        onPressedChange={onPin}
        pressed={pinned}
      >
        <PinIcon aria-hidden="true" className={pinned ? 'fill-current' : 'text-muted-foreground'} />
      </Toggle>
    </div>
    <p className="mt-3 text-sm">{note.text}</p>
  </li>
);

export function Toggle12() {
  const [pinned, setPinned] = useState(['key']);

  return (
    <Frame className="w-full max-w-82">
      <FrameHeader className="h-12 flex-row items-center justify-between px-4 py-0">
        <FrameTitle>Notes on rack B4</FrameTitle>
        <p aria-live="polite" className="text-muted-foreground text-sm tabular-nums">
          {pinned.length === 0 ? 'None pinned' : `${pinned.length} pinned`}
        </p>
      </FrameHeader>
      <FramePanel className="overflow-hidden p-0">
        <ul>
          {notes.map((note) => (
            <Note
              key={note.id}
              note={note}
              onPin={(add) =>
                setPinned(add ? [...pinned, note.id] : pinned.filter((id) => id !== note.id))
              }
              pinned={pinned.includes(note.id)}
            />
          ))}
        </ul>
      </FramePanel>
    </Frame>
  );
}
