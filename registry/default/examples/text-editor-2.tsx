'use client';

import { Button } from '@/registry/default/ui/button';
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

export function TextEditor2() {
  const comment = useTextEditor({ label: 'Comment', placeholder: 'Write a comment' });
  const { isEmpty } = useWritten(comment);

  return (
    <TextEditor className="max-w-md" state={comment}>
      <TextEditorTools>
        <TextEditorTool tool="bold" />
        <TextEditorTool tool="italic" />
        <TextEditorTool tool="list" />
        <TextEditorLink />
      </TextEditorTools>
      <TextEditorWords className="[--words-height:--spacing(18)]" />
      <TextEditorFooter className="justify-end">
        <Button disabled={isEmpty} onClick={() => comment.editor?.commands.clearContent()}>
          Comment
        </Button>
      </TextEditorFooter>
    </TextEditor>
  );
}
