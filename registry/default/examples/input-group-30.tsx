'use client';

import { CameraIcon, PaperclipIcon } from 'lucide-react';
import { useId, useRef, useState } from 'react';
import { Avatar, AvatarFallback } from '@/registry/default/ui/avatar';
import { Button } from '@/registry/default/ui/button';
import { Frame, FrameHeader, FramePanel, FrameTitle } from '@/registry/default/ui/frame';
import { InputGroup, InputGroupAddon, InputGroupTextarea } from '@/registry/default/ui/input-group';
import {
  Tooltip,
  TooltipPopup,
  TooltipProvider,
  TooltipTrigger,
} from '@/registry/default/ui/tooltip';

const limit = 200;

const people = {
  michael: {
    name: 'Michael Lever',
    initials: 'ML',
    color: 'bg-iris-500/12 text-iris-700 dark:bg-iris-400/16 dark:text-iris-300',
  },
  vasilii: {
    name: 'Vasilii Boldurean',
    initials: 'VB',
    color: 'bg-cobalt-500/12 text-cobalt-700 dark:bg-cobalt-400/16 dark:text-cobalt-300',
  },
};

type Note = { id: number; from: keyof typeof people; time: string; text: string };

const firstNotes: Note[] = [
  {
    id: 1,
    from: 'michael',
    time: '09:12',
    text: 'The alarm says slot 4. Can someone swap the SSD?',
  },
];

const draft =
  'New SSD is in slot 4, the pool is rebuilding and should be done by 16:00. The old disk lies in the safe on floor 2. It still has to be wiped before it goes back to Northlink on Friday.';

const tools = [
  { name: 'Attach a file', Icon: PaperclipIcon },
  { name: 'Take a photo', Icon: CameraIcon },
];

const NoteRow = ({ note }: { note: Note }) => {
  const { name, initials, color } = people[note.from];

  return (
    <li className="flex gap-3 border-t p-4 first:border-t-0">
      <Avatar aria-hidden="true">
        <AvatarFallback className={color}>{initials}</AvatarFallback>
      </Avatar>
      <div className="min-w-0 flex-1">
        <div className="flex items-baseline justify-between gap-4">
          <p className="font-medium text-sm leading-5">{name}</p>
          <p className="text-muted-foreground text-xs tabular-nums">{note.time}</p>
        </div>
        <p className="wrap-anywhere text-muted-foreground text-sm">{note.text}</p>
      </div>
    </li>
  );
};

const Tools = () => (
  <TooltipProvider>
    <div className="-ms-1.5 flex gap-1">
      {tools.map(({ name, Icon }) => (
        <Tooltip key={name}>
          <TooltipTrigger
            render={
              <Button aria-label={name} size="icon-sm" variant="ghost">
                <Icon aria-hidden="true" />
              </Button>
            }
          />
          <TooltipPopup>{name}</TooltipPopup>
        </Tooltip>
      ))}
    </div>
  </TooltipProvider>
);

const Count = ({ id, count }: { id: string; count: number }) => {
  const close = limit - count <= 20;

  return (
    <p
      className={`ms-auto text-xs tabular-nums ${close ? 'text-warning-foreground' : 'text-muted-foreground'}`}
      id={id}
    >
      {count} / {limit}
      {/* Said once near the limit, not after every letter. */}
      <span aria-live="polite" className="sr-only">
        {close && ` Almost at ${limit} characters`}
      </span>
    </p>
  );
};

type ComposerProps = { title: string; onPost: (text: string) => void };

const Composer = ({ title, onPost }: ComposerProps) => {
  const count = useId();
  const field = useRef<HTMLTextAreaElement>(null);
  const [text, setText] = useState(draft);
  // A canceled note stays at hand until the next one, so a slip costs nothing.
  const [canceled, setCanceled] = useState('');
  const canUndo = text === '' && canceled !== '';

  const change = (next: string, kept: string) => {
    setText(next);
    setCanceled(kept);
    field.current?.focus();
  };
  const post = () => {
    onPost(text.trim());
    change('', '');
  };

  return (
    <InputGroup>
      <InputGroupTextarea
        aria-describedby={count}
        aria-labelledby={title}
        maxLength={limit}
        onChange={(event) => setText(event.target.value)}
        placeholder="e.g. The new SSD is in slot 4"
        ref={field}
        value={text}
      />
      <InputGroupAddon align="block-end" className="pt-0 pb-1.5">
        <Tools />
        <Count count={text.length} id={count} />
        <Button
          className="@max-sm:hidden min-w-17"
          onClick={() => (canUndo ? change(canceled, '') : change('', text))}
          size="sm"
          variant="ghost"
        >
          {canUndo ? 'Undo' : 'Cancel'}
        </Button>
        <Button className="-me-1.5" disabled={text.trim() === ''} onClick={post} size="sm">
          Post
        </Button>
      </InputGroupAddon>
    </InputGroup>
  );
};

export function InputGroup30() {
  const title = useId();
  const [notes, setNotes] = useState(firstNotes);

  const post = (text: string) =>
    setNotes([...notes, { id: notes.length + 1, from: 'vasilii', time: 'Now', text }]);

  return (
    <Frame className="@container w-full max-w-md">
      <FrameHeader className="h-12 flex-row items-center justify-between gap-4 px-4 py-0">
        <FrameTitle id={title}>Broken SSD in rack B4</FrameTitle>
        <p className="text-muted-foreground text-sm">Hall 1</p>
      </FrameHeader>
      <FramePanel className="overflow-hidden p-0">
        <ul aria-label="Notes" aria-live="polite">
          {notes.map((note) => (
            <NoteRow key={note.id} note={note} />
          ))}
        </ul>
      </FramePanel>
      <FramePanel className="p-3">
        <Composer onPost={post} title={title} />
      </FramePanel>
    </Frame>
  );
}
