'use client';

import { PaperclipIcon } from 'lucide-react';
import { useState } from 'react';
import { Avatar, AvatarFallback } from '@/registry/default/ui/avatar';
import { Button } from '@/registry/default/ui/button';
import { Field, FieldLabel } from '@/registry/default/ui/field';
import { Frame, FrameHeader, FramePanel, FrameTitle } from '@/registry/default/ui/frame';
import { InputGroup, InputGroupAddon, InputGroupTextarea } from '@/registry/default/ui/input-group';
import { Toggle } from '@/registry/default/ui/toggle';

const people = {
  ML: {
    name: 'Michael Lever',
    color: 'bg-iris-500/12 text-iris-700 dark:bg-iris-400/16 dark:text-iris-300',
  },
  FC: {
    name: 'Fergal Coffey',
    color: 'bg-ember-400/12 text-ember-700 dark:bg-ember-300/16 dark:text-ember-300',
  },
  VB: {
    name: 'Vasilii Boldurean',
    color: 'bg-cobalt-500/12 text-cobalt-700 dark:bg-cobalt-400/16 dark:text-cobalt-300',
  },
} as const;

type Comment = {
  id: string;
  from: keyof typeof people;
  time: string;
  text: string;
  file?: string;
};

const firstComments: Comment[] = [
  { id: 'c1', from: 'ML', time: '9:12', text: 'Will the SSDs be here on Thursday?' },
  { id: 'c2', from: 'FC', time: '9:40', text: 'Yes, Northlink says before noon.' },
];

const plan = 'floor-2.pdf';

const CommentRow = ({ from, time, text, file }: Omit<Comment, 'id'>) => (
  <li className="flex gap-3">
    <Avatar aria-hidden="true" className="[--avatar-size:--spacing(7)]">
      <AvatarFallback className={`text-[.625rem] ${people[from].color}`}>{from}</AvatarFallback>
    </Avatar>
    <div className="min-w-0 flex-1 text-sm">
      <p className="flex items-baseline gap-1.5 font-medium">
        {people[from].name}
        <span className="font-normal text-muted-foreground text-xs">{time}</span>
      </p>
      <p className="wrap-break-word mt-0.5 whitespace-pre-line text-muted-foreground">{text}</p>
      {file === undefined ? null : (
        <p className="mt-1 flex items-center gap-1.5 text-xs">
          <PaperclipIcon aria-hidden="true" className="size-3.5 text-muted-foreground" />
          {file}
        </p>
      )}
    </div>
  </li>
);

const CommentBox = ({ onSend }: { onSend: (text: string, file?: string) => void }) => {
  const [text, setText] = useState('Good. Then I can plan floor 2 for Friday.');
  const [attached, setAttached] = useState(false);
  const send = () => {
    onSend(text.trim(), attached ? plan : undefined);
    setText('');
    setAttached(false);
  };

  return (
    <Field>
      <FieldLabel>Your comment</FieldLabel>
      <InputGroup className="**:[textarea]:min-h-0 **:[textarea]:py-2 **:[textarea]:max-sm:min-h-0">
        <InputGroupTextarea
          onChange={(event) => setText(event.target.value)}
          placeholder="e.g. The plan fits"
          value={text}
        />
        <InputGroupAddon align="block-end" className="justify-between px-1.5 pb-1.5">
          <Toggle
            aria-label={`Attach ${plan}`}
            className="font-normal text-xs"
            onPressedChange={setAttached}
            pressed={attached}
            size="sm"
          >
            <PaperclipIcon aria-hidden="true" />
            {attached ? plan : null}
          </Toggle>
          <Button disabled={text.trim() === ''} onClick={send} size="sm">
            Send
          </Button>
        </InputGroupAddon>
      </InputGroup>
    </Field>
  );
};

export function Textarea9() {
  const [comments, setComments] = useState(firstComments);
  const add = (text: string, file?: string) =>
    setComments((before) => [
      ...before,
      { id: `c${before.length + 1}`, from: 'VB', time: 'Now', text, file },
    ]);

  return (
    <Frame className="w-full max-w-82">
      <FrameHeader className="h-12 flex-row items-center justify-between px-4 py-0">
        <FrameTitle>Order PO-48212</FrameTitle>
        <p className="text-muted-foreground text-sm">{comments.length} comments</p>
      </FrameHeader>
      <FramePanel className="flex flex-col gap-4 p-4">
        <ul aria-live="polite" className="flex flex-col gap-4">
          {comments.map(({ id, ...comment }) => (
            <CommentRow key={id} {...comment} />
          ))}
        </ul>
        <CommentBox onSend={add} />
      </FramePanel>
    </Frame>
  );
}
