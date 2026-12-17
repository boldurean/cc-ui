'use client';

import {
  TextEditor,
  TextEditorKind,
  TextEditorLine,
  TextEditorLink,
  TextEditorMore,
  TextEditorTool,
  TextEditorTools,
  TextEditorWords,
  useTextEditor,
} from '@/registry/default/ui/text-editor';

const line = (text: string) => ({ type: 'paragraph', content: [{ type: 'text', text }] });

const guide = {
  type: 'doc',
  content: [
    {
      type: 'heading',
      attrs: { level: 2 },
      content: [{ type: 'text', text: 'How to swap an office switch' }],
    },
    line('Write down which cable sits in which port, or take a photo. Then switch off the power.'),
    { type: 'blockquote', content: [line('Tell the people on this floor an hour before.')] },
  ],
};

const rest = ['strike', 'code', 'numbers', 'tasks', 'quote'] as const;

export function TextEditor3() {
  const text = useTextEditor({ label: 'Guide', content: guide });

  return (
    <TextEditor className="max-w-2xl" state={text}>
      <TextEditorTools>
        <TextEditorKind />
        <TextEditorLine />
        <TextEditorTool tool="bold" />
        <TextEditorTool tool="italic" />
        <TextEditorTool className="@max-lg:hidden" tool="strike" />
        <TextEditorTool className="@max-lg:hidden" tool="code" />
        <TextEditorLine />
        <TextEditorTool tool="list" />
        <TextEditorTool className="@max-lg:hidden" tool="numbers" />
        <TextEditorTool className="@max-lg:hidden" tool="tasks" />
        <TextEditorTool className="@max-lg:hidden" tool="quote" />
        <TextEditorLink />
        <TextEditorMore className="@lg:hidden" tools={rest} />
        <TextEditorLine className="ms-auto @max-sm:hidden" />
        <TextEditorTool className="@max-sm:hidden" tool="undo" />
        <TextEditorTool className="@max-sm:hidden" tool="redo" />
      </TextEditorTools>
      <TextEditorWords />
    </TextEditor>
  );
}
