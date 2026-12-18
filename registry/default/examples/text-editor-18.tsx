'use client';

import { SendHorizontalIcon } from 'lucide-react';
import { Button } from '@/registry/default/ui/button';
import {
  TextEditor,
  TextEditorLink,
  TextEditorMore,
  TextEditorTool,
  TextEditorTools,
  TextEditorWords,
  useTextEditor,
  useWritten,
} from '@/registry/default/ui/text-editor';

const start = {
  type: 'doc',
  content: [
    {
      type: 'paragraph',
      content: [{ type: 'text', text: 'I am at gate 2. Who has the key for Hall 1?' }],
    },
  ],
};

export function TextEditor18() {
  const message = useTextEditor({
    label: 'Message',
    placeholder: 'Write to Dublin',
    content: start,
  });
  const { isEmpty } = useWritten(message);

  return (
    <TextEditor className="max-w-82" state={message}>
      <TextEditorWords className="[--words-height:--spacing(18)]" />
      <div className="flex items-center justify-between gap-2 p-1 pt-2">
        <TextEditorTools className="min-h-0 p-0">
          <TextEditorTool tool="bold" />
          <TextEditorTool tool="list" />
          <TextEditorLink />
          <TextEditorMore tools={['italic', 'strike', 'numbers', 'quote', 'undo']} />
        </TextEditorTools>
        <Button
          aria-label="Send"
          disabled={isEmpty}
          onClick={() => message.editor?.commands.clearContent()}
          size="icon"
        >
          <SendHorizontalIcon aria-hidden="true" />
        </Button>
      </div>
    </TextEditor>
  );
}
