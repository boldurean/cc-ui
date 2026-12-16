'use client';

import { MessageSquareIcon } from 'lucide-react';
import { useState } from 'react';
import { Avatar, AvatarFallback } from '@/registry/default/ui/avatar';
import { Button } from '@/registry/default/ui/button';
import { Field, FieldLabel } from '@/registry/default/ui/field';
import { Form } from '@/registry/default/ui/form';
import { FramePanel } from '@/registry/default/ui/frame';
import { Input } from '@/registry/default/ui/input';
import { Popover, PopoverPopup, PopoverTitle, PopoverTrigger } from '@/registry/default/ui/popover';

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
} as const;

type Comment = { id: string; from: keyof typeof people; time: string; text: string };
type Line = { id: string; name: string; pieces: number; comments: Comment[] };

const firstLines: Line[] = [
  { id: 'power', name: 'Power cable set', pieces: 12, comments: [] },
  {
    id: 'ssd',
    name: 'SSD, 960 GB',
    pieces: 4,
    comments: [
      { id: 'ssd-1', from: 'michael', time: '9:12', text: 'Can we get six? Two broke last night.' },
      {
        id: 'ssd-2',
        from: 'vasilii',
        time: '9:20',
        text: 'That would empty our shelf. Four now, two more on Friday.',
      },
    ],
  },
];

const withReply = (line: Line, text: string): Line => ({
  ...line,
  comments: [
    ...line.comments,
    { id: `${line.id}-${line.comments.length + 1}`, from: 'vasilii', time: 'Now', text },
  ],
});

const CommentItem = ({ comment: { from, time, text } }: { comment: Comment }) => {
  const { name, initials, color } = people[from];

  return (
    <li className="flex gap-2.5">
      <Avatar aria-hidden="true" className="[--avatar-size:--spacing(7)]">
        <AvatarFallback className={`text-[.625rem] ${color}`}>{initials}</AvatarFallback>
      </Avatar>
      <div className="min-w-0 flex-1 text-sm leading-5">
        <p className="flex items-center justify-between gap-2 font-medium">
          {name}
          <span className="font-normal text-muted-foreground text-xs">{time}</span>
        </p>
        <p className="wrap-break-word mt-0.5 text-muted-foreground">{text}</p>
      </div>
    </li>
  );
};

type ReplyFormProps = {
  draft: string;
  onDraftChange: (draft: string) => void;
  onSend: (text: string) => void;
};

const ReplyForm = ({ draft, onDraftChange, onSend }: ReplyFormProps) => (
  <Form
    className="flex items-end gap-2 border-t p-4"
    onSubmit={(event) => {
      event.preventDefault();
      if (draft.trim() === '') return;
      onSend(draft.trim());
      onDraftChange('');
    }}
  >
    <Field className="min-w-0 flex-1">
      <FieldLabel>Your reply</FieldLabel>
      <Input
        onChange={(event) => onDraftChange(event.target.value)}
        placeholder="e.g. Two more on Friday"
        value={draft}
      />
    </Field>
    <Button type="submit" variant="outline">
      Send
    </Button>
  </Form>
);

const LineRow = ({ line, onSend }: { line: Line; onSend: (text: string) => void }) => {
  const count = line.comments.length;
  // Lives outside the popup, so a half-written reply is still there after a stray press.
  const [draft, setDraft] = useState('');

  return (
    <li className="flex h-11 items-center gap-3 border-t ps-4 pe-2 text-sm first:border-t-0">
      <p className="flex-1 font-medium">{line.name}</p>
      <p className="tabular-nums">
        {line.pieces} <span className="sr-only">pieces</span>
      </p>
      <Popover>
        <PopoverTrigger
          aria-label={`${line.name}, ${count} ${count === 1 ? 'comment' : 'comments'}`}
          // A new payload makes the open popover measure itself again, so it grows with a reply.
          payload={count}
          render={<Button className="w-12" size="sm" variant="ghost" />}
        >
          <MessageSquareIcon aria-hidden="true" />
          {count > 0 && count}
        </PopoverTrigger>
        <PopoverPopup
          align="end"
          className="w-82 max-w-(--available-width) *:data-[slot=popover-viewport]:py-0 *:data-[slot=popover-viewport]:[--viewport-inline-padding:0px]"
        >
          <PopoverTitle className="sr-only">Comments on {line.name}</PopoverTitle>
          <ul aria-live="polite" className="flex flex-col gap-4 p-4">
            {line.comments.map((comment) => (
              <CommentItem comment={comment} key={comment.id} />
            ))}
            {count === 0 && <li className="text-muted-foreground text-sm">No comments yet</li>}
          </ul>
          <ReplyForm draft={draft} onDraftChange={setDraft} onSend={onSend} />
        </PopoverPopup>
      </Popover>
    </li>
  );
};

export function Popover13() {
  const [lines, setLines] = useState(firstLines);
  const reply = (id: string, text: string) =>
    setLines(lines.map((line) => (line.id === id ? withReply(line, text) : line)));

  return (
    <FramePanel className="w-full max-w-82 p-0">
      <ul aria-label="Order lines">
        {lines.map((line) => (
          <LineRow key={line.id} line={line} onSend={(text) => reply(line.id, text)} />
        ))}
      </ul>
    </FramePanel>
  );
}
