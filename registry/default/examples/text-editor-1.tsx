'use client';

import { Button } from '@/registry/default/ui/button';
import {
  TextEditor,
  TextEditorFooter,
  TextEditorLine,
  TextEditorLink,
  TextEditorTool,
  TextEditorTools,
  TextEditorWords,
  useTextEditor,
  useWritten,
} from '@/registry/default/ui/text-editor';

const first = {
  type: 'doc',
  content: [
    {
      type: 'paragraph',
      content: [
        { type: 'text', text: 'Hello Anthony, I found it. The switch on floor 2 is ' },
        { type: 'text', text: 'broken', marks: [{ type: 'bold' }] },
        { type: 'text', text: ', the cable is fine.' },
      ],
    },
    {
      type: 'orderedList',
      content: [
        {
          type: 'listItem',
          content: [
            { type: 'paragraph', content: [{ type: 'text', text: 'Restarted it at 13:40' }] },
          ],
        },
        {
          type: 'listItem',
          content: [
            {
              type: 'paragraph',
              content: [{ type: 'text', text: 'Down again after six minutes' }],
            },
          ],
        },
      ],
    },
    { type: 'paragraph', content: [{ type: 'text', text: 'I will bring a new one at 15:30.' }] },
  ],
};

export function TextEditor1() {
  const answer = useTextEditor({
    label: 'Answer',
    placeholder: 'Write an answer',
    content: first,
  });
  const { isEmpty } = useWritten(answer);

  return (
    <TextEditor className="max-w-xl" state={answer}>
      <TextEditorTools>
        <TextEditorTool tool="bold" />
        <TextEditorTool tool="italic" />
        <TextEditorTool className="@max-xs:hidden" tool="strike" />
        <TextEditorLine />
        <TextEditorTool tool="list" />
        <TextEditorTool tool="numbers" />
        <TextEditorTool className="@max-xs:hidden" tool="quote" />
        <TextEditorLine />
        <TextEditorLink />
      </TextEditorTools>
      <TextEditorWords />
      <TextEditorFooter className="justify-end">
        <Button disabled={isEmpty}>Send answer</Button>
      </TextEditorFooter>
    </TextEditor>
  );
}
