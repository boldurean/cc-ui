'use client';

import { Button } from '@/registry/default/ui/button';
import type { RichTextNode } from '@/registry/default/lib/rich-text';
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

export const Answer = ({ onSend }: { onSend: (text: RichTextNode) => void }) => {
  const answer = useTextEditor({ label: 'Answer', placeholder: 'Write an answer' });
  const { isEmpty } = useWritten(answer);
  const send = () => answer.editor && onSend(answer.editor.getJSON());

  return (
    <TextEditor state={answer}>
      <TextEditorTools>
        <TextEditorTool tool="bold" />
        <TextEditorTool tool="list" />
        <TextEditorLink />
      </TextEditorTools>
      <TextEditorWords />
      <TextEditorFooter className="justify-end">
        <Button disabled={isEmpty} onClick={send}>
          Send answer
        </Button>
      </TextEditorFooter>
    </TextEditor>
  );
};
