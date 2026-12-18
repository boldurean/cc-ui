'use client';

import { Button } from '@/registry/default/ui/button';
import {
  TextEditor,
  TextEditorFooter,
  TextEditorLimit,
  TextEditorLink,
  TextEditorTool,
  TextEditorTools,
  TextEditorWords,
  useTextEditor,
  useWritten,
} from '@/registry/default/ui/text-editor';

const max = 160;

const message = {
  type: 'doc',
  content: [
    {
      type: 'paragraph',
      content: [
        { type: 'text', text: 'Wi-Fi in Hall 2 is off today from ' },
        { type: 'text', text: '18:00 to 19:00', marks: [{ type: 'bold' }] },
        {
          type: 'text',
          text: ', because we put in a new access point. Please save your work before six. Phones and printers work as always.',
        },
      ],
    },
  ],
};

export function TextEditor11() {
  const text = useTextEditor({ label: 'Message to everybody', content: message });
  const { isEmpty, length } = useWritten(text);

  return (
    <TextEditor className="max-w-md" state={text}>
      <TextEditorTools>
        <TextEditorTool tool="bold" />
        <TextEditorTool tool="italic" />
        <TextEditorLink />
      </TextEditorTools>
      <TextEditorWords />
      <TextEditorFooter>
        <TextEditorLimit max={max} />
        <Button disabled={isEmpty || length > max}>Tell everybody</Button>
      </TextEditorFooter>
    </TextEditor>
  );
}
