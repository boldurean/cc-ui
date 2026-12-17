'use client';

import { useState } from 'react';
import type { RichTextNode } from '@/registry/default/lib/rich-text';
import { Avatar, AvatarFallback } from '@/registry/default/ui/avatar';
import { Button } from '@/registry/default/ui/button';
import { RichText } from '@/registry/default/ui/rich-text';
import {
  TextEditor,
  TextEditorFooter,
  TextEditorLink,
  TextEditorTool,
  TextEditorTools,
  TextEditorWords,
  useTextEditor,
  useWritten,
} from '@/registry/default/ui/text-editor';

const words = (text: string, look?: string) => ({
  type: 'text',
  text,
  marks: look === undefined ? [] : [{ type: look }],
});
const text = (...content: ReturnType<typeof words>[]): RichTextNode => ({
  type: 'doc',
  content: [{ type: 'paragraph', content }],
});

const firstComments = [
  {
    id: 'plan',
    initials: 'FC',
    name: 'Fergal Coffey',
    color: 'bg-ember-400/12 text-ember-700 dark:bg-ember-300/16 dark:text-ember-300',
    isMine: false,
    text: text(words('Hartmann can send the switches on '), words('Friday', 'bold'), words('.')),
  },
  {
    id: 'mine',
    initials: 'VB',
    name: 'Vasilii Boldurean',
    color: 'bg-cobalt-500/12 text-cobalt-700 dark:bg-cobalt-400/16 dark:text-cobalt-300',
    isMine: true,
    text: text(words('Friday is fine. We need four for Dublin and two for Cork.')),
  },
];

type Comment = (typeof firstComments)[number];
type EditProps = { comment: Comment; onDone: (text?: RichTextNode) => void };

const EditComment = ({ comment, onDone }: EditProps) => {
  const writing = useTextEditor({
    label: 'Your comment',
    content: comment.text,
    autofocus: 'end',
  });
  const { isEmpty } = useWritten(writing);

  return (
    <TextEditor className="mt-1.5" state={writing}>
      <TextEditorTools>
        <TextEditorTool tool="bold" />
        <TextEditorTool tool="italic" />
        <TextEditorTool tool="list" />
        <TextEditorLink />
      </TextEditorTools>
      <TextEditorWords className="[--words-height:--spacing(14)]" />
      <TextEditorFooter className="justify-end">
        <Button onClick={() => onDone()} variant="ghost">
          Cancel
        </Button>
        <Button disabled={isEmpty} onClick={() => onDone(writing.editor?.getJSON())}>
          Save
        </Button>
      </TextEditorFooter>
    </TextEditor>
  );
};

type RowProps = { comment: Comment; isOpen: boolean; onEdit: () => void } & Pick<
  EditProps,
  'onDone'
>;

const CommentRow = ({ comment, isOpen, onEdit, onDone }: RowProps) => (
  <li className="flex gap-3">
    <Avatar aria-hidden="true">
      <AvatarFallback className={comment.color}>{comment.initials}</AvatarFallback>
    </Avatar>
    <div className="min-w-0 flex-1">
      <div className="flex h-5 items-center justify-between gap-2">
        <p className="font-medium text-sm">{comment.name}</p>
        {comment.isMine && !isOpen && (
          <Button onClick={onEdit} size="sm" variant="ghost">
            Edit
          </Button>
        )}
      </div>
      {isOpen ? (
        <EditComment comment={comment} onDone={onDone} />
      ) : (
        <RichText className="mt-0.5" content={comment.text} />
      )}
    </div>
  </li>
);

export function TextEditor19() {
  const [comments, setComments] = useState(firstComments);
  const [openId, setOpenId] = useState<string | null>(null);

  const finish = (next?: RichTextNode) => {
    if (next)
      setComments(
        comments.map((comment) => (comment.id === openId ? { ...comment, text: next } : comment))
      );
    setOpenId(null);
  };

  return (
    <ul aria-label="Comments on PO-48215" className="flex w-full max-w-2xl flex-col gap-5">
      {comments.map((comment) => (
        <CommentRow
          comment={comment}
          isOpen={comment.id === openId}
          key={comment.id}
          onDone={finish}
          onEdit={() => setOpenId(comment.id)}
        />
      ))}
    </ul>
  );
}
