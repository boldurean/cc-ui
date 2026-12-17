'use client';

import { useState } from 'react';
import type { RichTextNode } from '@/registry/default/lib/rich-text';
import {
  TextEditor,
  TextEditorFooter,
  TextEditorLink,
  TextEditorTool,
  TextEditorTools,
  TextEditorWords,
  useTextEditor,
} from '@/registry/default/ui/text-editor';

const line = (text: string) => ({ type: 'paragraph', content: [{ type: 'text', text }] });
const task = (text: string, checked: boolean) => ({
  type: 'taskItem',
  attrs: { checked },
  content: [line(text)],
});

const steps: RichTextNode = {
  type: 'doc',
  content: [
    line('For the switch on floor 2:'),
    {
      type: 'taskList',
      content: [
        task('Write down the ports', true),
        task('Switch off the power', true),
        task('Mount the new switch', false),
        task('Plug the cables back in', false),
      ],
    },
  ],
};

const tasksIn = ({ type, attrs, content = [] }: RichTextNode): boolean[] => [
  ...(type === 'taskItem' ? [attrs?.checked === true] : []),
  ...content.flatMap(tasksIn),
];

const doneWords = (tasks: boolean[]) =>
  tasks.length === 0
    ? 'Nothing to do yet'
    : `${tasks.filter((isDone) => isDone).length} of ${tasks.length} done`;

export function TextEditor15() {
  const [written, setWritten] = useState(steps);
  const text = useTextEditor({
    label: 'Things to do',
    content: steps,
    onUpdate: ({ editor }) => setWritten(editor.getJSON()),
  });

  return (
    <TextEditor className="max-w-md" state={text}>
      <TextEditorTools>
        <TextEditorTool tool="tasks" />
        <TextEditorTool tool="bold" />
        <TextEditorTool tool="italic" />
        <TextEditorLink />
      </TextEditorTools>
      <TextEditorWords />
      <TextEditorFooter>
        <p aria-live="polite" className="text-muted-foreground text-sm tabular-nums">
          {doneWords(tasksIn(written))}
        </p>
      </TextEditorFooter>
    </TextEditor>
  );
}
