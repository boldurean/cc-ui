'use client';

import {
  ClockIcon,
  CopyIcon,
  type LucideIcon,
  PencilIcon,
  Trash2Icon,
  Undo2Icon,
  UserPlusIcon,
} from 'lucide-react';
import { type FocusEvent, type KeyboardEvent, useState } from 'react';
import { Avatar, AvatarFallback } from '@/registry/default/ui/avatar';
import { Button } from '@/registry/default/ui/button';
import {
  Frame,
  FrameFooter,
  FrameHeader,
  FramePanel,
  FrameTitle,
} from '@/registry/default/ui/frame';
import { Kbd } from '@/registry/default/ui/kbd';
import { Toggle } from '@/registry/default/ui/toggle';

type Action = { letter: string; word: string; name: string; answer: string; Icon: LucideIcon };

const title = 'Firewall does not answer';

const remove: Action = {
  letter: 'D',
  word: 'Delete',
  name: 'Delete the ticket',
  answer: 'deleted',
  Icon: Trash2Icon,
};

const bringBack: Action = { ...remove, word: 'Undo', name: 'Undo the delete', Icon: Undo2Icon };

const actions: Action[] = [
  {
    letter: 'R',
    word: 'Reply',
    name: 'Reply to Michael',
    answer: 'reply started',
    Icon: PencilIcon,
  },
  { letter: 'A', word: 'Assign', name: 'Assign to me', answer: 'yours now', Icon: UserPlusIcon },
  {
    letter: 'L',
    word: 'Later',
    name: 'Remind me in an hour',
    answer: 'back at 10:20',
    Icon: ClockIcon,
  },
  { letter: 'C', word: 'Copy', name: 'Copy the title', answer: 'title copied', Icon: CopyIcon },
  remove,
];

const hints = {
  hidden: 'Hold to see the keys',
  held: 'Let go and the keys hide',
  pinned: 'Press again to hide',
};

type Shown = keyof typeof hints;

// A deleted ticket does nothing until it is brought back.
const nextDone = (done: string | null, letter: string) => {
  if (done !== remove.letter) return letter;
  return letter === remove.letter ? null : done;
};

const Sender = ({ done }: { done: string | null }) => {
  const answer = actions.find(({ letter }) => letter === done)?.answer;

  return (
    <div className="flex items-center gap-2.5">
      <Avatar aria-hidden="true" className="[--avatar-size:--spacing(7)]">
        <AvatarFallback className="bg-iris-500/12 text-[.625rem] text-iris-700 dark:bg-iris-400/16 dark:text-iris-300">
          ML
        </AvatarFallback>
      </Avatar>
      <div className="min-w-0">
        <p
          className={`truncate font-medium text-sm leading-5 ${done === remove.letter ? 'text-muted-foreground line-through' : ''}`}
        >
          {title}
        </p>
        <p aria-live="polite" className="truncate text-muted-foreground text-xs leading-4">
          Michael Lever{answer === undefined ? ', 09:20' : ` · ${answer}`}
        </p>
      </div>
    </div>
  );
};

type ToolProps = { action: Action; disabled: boolean; onRun: () => void };

// The word and the key share one place, so nothing moves when they change over.
const Tool = ({ action: { letter, word, name, Icon }, disabled, onRun }: ToolProps) => (
  <li className="flex flex-col items-center gap-1.5">
    <Button
      aria-keyshortcuts={`Alt+${letter}`}
      aria-label={name}
      disabled={disabled}
      focusableWhenDisabled
      onClick={onRun}
      size="icon"
      variant="outline"
    >
      <Icon aria-hidden="true" />
    </Button>
    <span
      aria-hidden="true"
      className="grid h-5 place-items-center *:col-start-1 *:row-start-1 *:transition-opacity"
    >
      <span className="text-muted-foreground text-xs in-data-[keys=shown]:opacity-0">{word}</span>
      <Kbd className="not-in-data-[keys=shown]:opacity-0">{letter}</Kbd>
    </span>
  </li>
);

type HoldProps = { shown: Shown; onChange: (shown: Shown) => void };

const Hold = ({ shown, onChange }: HoldProps) => (
  <FrameFooter className="px-2 pt-2 pb-1">
    <Toggle
      className="w-full justify-start font-normal text-muted-foreground text-sm data-pressed:bg-transparent data-pressed:text-muted-foreground"
      onPressedChange={(pressed) => onChange(pressed ? 'pinned' : 'hidden')}
      pressed={shown !== 'hidden'}
    >
      <Kbd className="border bg-background">⌥</Kbd>
      {hints[shown]}
    </Toggle>
  </FrameFooter>
);

export function Kbd5() {
  const [shown, setShown] = useState<Shown>('hidden');
  const [done, setDone] = useState<string | null>(null);
  const deleted = done === remove.letter;

  const run = (letter: string) => {
    if (letter === 'C' && !deleted) void navigator.clipboard.writeText(title);
    setDone(nextDone(done, letter));
  };
  const handleKeyDown = (event: KeyboardEvent) => {
    if (event.key === 'Alt') {
      event.preventDefault();
      setShown('held');
      return;
    }
    // The key is read by its place, because Option and C types a letter of its own.
    const action = actions.find(({ letter }) => event.code === `Key${letter}`);
    if (!event.altKey || action === undefined) return;
    event.preventDefault();
    run(action.letter);
  };
  const letGo = () => setShown((current) => (current === 'held' ? 'hidden' : current));
  const handleKeyUp = ({ key }: KeyboardEvent) => {
    if (key === 'Alt') letGo();
  };
  const handleBlur = ({ currentTarget, relatedTarget }: FocusEvent) => {
    if (!currentTarget.contains(relatedTarget)) letGo();
  };

  return (
    <Frame
      className="w-full max-w-82 outline-none"
      data-keys={shown === 'hidden' ? 'hidden' : 'shown'}
      onBlur={handleBlur}
      onKeyDown={handleKeyDown}
      onKeyUp={handleKeyUp}
      tabIndex={-1}
    >
      <FrameHeader className="h-12 flex-row items-center justify-between px-4 py-0">
        <FrameTitle>Ticket</FrameTitle>
        <p className="text-muted-foreground text-sm">Cork</p>
      </FrameHeader>
      <FramePanel className="p-0">
        <div className="flex flex-col gap-3 p-4">
          <Sender done={done} />
          <p className="text-muted-foreground text-sm">
            Quiet since 09:05. The server room has power and 21 °C.
          </p>
        </div>
        <ul className="flex justify-between border-t px-4 py-3">
          {actions.map((action) => (
            <Tool
              action={deleted && action === remove ? bringBack : action}
              disabled={deleted && action !== remove}
              key={action.letter}
              onRun={() => run(action.letter)}
            />
          ))}
        </ul>
      </FramePanel>
      <Hold onChange={setShown} shown={shown} />
    </Frame>
  );
}
