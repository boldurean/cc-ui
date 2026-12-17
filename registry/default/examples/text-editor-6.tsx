'use client';

import { Avatar, AvatarFallback } from '@/registry/default/ui/avatar';
import { Button } from '@/registry/default/ui/button';
import {
  TextEditor,
  TextEditorFooter,
  TextEditorTool,
  TextEditorTools,
  TextEditorWords,
  useTextEditor,
} from '@/registry/default/ui/text-editor';
import { TextEditorMentions, useMentions } from '@/registry/default/ui/text-editor-mentions';

const people = [
  {
    id: 'anton',
    name: 'Anton Klymko',
    initials: 'AK',
    role: 'Field engineer',
    color: 'bg-citron-400/12 text-citron-700 dark:bg-citron-300/16 dark:text-citron-300',
  },
  {
    id: 'anthony',
    name: 'Anthony Quane',
    initials: 'AQ',
    role: 'Service desk',
    color: 'bg-azure-500/12 text-azure-700 dark:bg-azure-400/16 dark:text-azure-300',
  },
  {
    id: 'tim',
    name: 'Tim Collins',
    initials: 'TC',
    role: 'Field engineer',
    color: 'bg-jade-500/12 text-jade-700 dark:bg-jade-400/16 dark:text-jade-300',
  },
  {
    id: 'michael',
    name: 'Michael Lever',
    initials: 'ML',
    role: 'Service desk',
    color: 'bg-iris-500/12 text-iris-700 dark:bg-iris-400/16 dark:text-iris-300',
  },
];

type Colleague = (typeof people)[number];

const start = {
  type: 'doc',
  content: [
    {
      type: 'paragraph',
      content: [
        { type: 'mention', attrs: { id: 'anton', label: 'Anton Klymko' } },
        { type: 'text', text: ' the new switch is here. Who can mount it with you? ' },
      ],
    },
  ],
};

const person = ({ name, initials, role, color }: Colleague) => (
  <>
    <Avatar aria-hidden="true" className="[--avatar-size:--spacing(7)]">
      <AvatarFallback className={`text-[.625rem] ${color}`}>{initials}</AvatarFallback>
    </Avatar>
    <span className="py-0.5">
      <span className="block font-medium leading-4.5">{name}</span>
      <span className="block text-muted-foreground text-xs leading-4">{role}</span>
    </span>
  </>
);

export function TextEditor6() {
  const mentions = useMentions(people);
  const comment = useTextEditor({
    label: 'Comment',
    placeholder: 'Write a comment, @ names somebody',
    content: start,
    extensions: [mentions.extension],
  });
  const ask = () => comment.editor?.chain().focus('end').insertContent('@').run();

  return (
    <TextEditor className="max-w-md" state={comment}>
      <TextEditorTools>
        <TextEditorTool tool="bold" />
        <TextEditorTool tool="italic" />
        <TextEditorTool tool="list" />
      </TextEditorTools>
      <TextEditorWords />
      <TextEditorMentions mentions={mentions}>{person}</TextEditorMentions>
      <TextEditorFooter className="ps-1">
        <Button onClick={ask} variant="ghost">
          Name somebody
        </Button>
        <Button className="ms-auto">Comment</Button>
      </TextEditorFooter>
    </TextEditor>
  );
}
