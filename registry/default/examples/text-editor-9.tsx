'use client';

import { useState } from 'react';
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

// What the browser kept since yesterday.
const draft = {
  type: 'doc',
  content: [
    {
      type: 'paragraph',
      content: [
        {
          type: 'text',
          text: 'Hello Michael, the laptop needs a new battery. I ordered one, it comes on',
        },
      ],
    },
  ],
};

export function TextEditor9() {
  const [isOld, setIsOld] = useState(true);
  const answer = useTextEditor({
    label: 'Answer',
    placeholder: 'Write an answer',
    content: draft,
    onUpdate: () => setIsOld(false),
  });
  const { isEmpty } = useWritten(answer);

  return (
    <TextEditor className="max-w-md" state={answer}>
      <TextEditorTools>
        <TextEditorTool tool="bold" />
        <TextEditorTool tool="italic" />
        <TextEditorTool tool="list" />
        <TextEditorLink />
      </TextEditorTools>
      <TextEditorWords />
      <TextEditorFooter>
        {isOld && (
          <p className="flex items-center text-muted-foreground text-sm">
            From yesterday
            <Button
              onClick={() => answer.editor?.chain().clearContent(true).focus().run()}
              variant="ghost"
            >
              Start over
            </Button>
          </p>
        )}
        <Button className="ms-auto" disabled={isEmpty}>
          Send answer
        </Button>
      </TextEditorFooter>
    </TextEditor>
  );
}
