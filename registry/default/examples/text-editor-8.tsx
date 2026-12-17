'use client';

import { Button } from '@/registry/default/ui/button';
import { Menu, MenuItem, MenuPopup, MenuTrigger } from '@/registry/default/ui/menu';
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

const line = (text: string) => ({ type: 'paragraph', content: [{ type: 'text', text }] });
const step = (text: string) => ({ type: 'listItem', content: [line(text)] });

// Answers the service desk writes every week. They go in where the caret is, and stay open to change.
const answers = [
  {
    name: 'Restart first',
    text: [
      line('Please try this first:'),
      {
        type: 'orderedList',
        content: [
          step('Hold the power button for ten seconds'),
          step('Wait for a minute, then press it again'),
        ],
      },
      line('Does it start now?'),
    ],
  },
  {
    name: 'A new one is on its way',
    text: [line('We ordered a new one for you. It should be on your desk on Friday.')],
  },
  {
    name: 'Can you send a photo?',
    text: [line('Can you send me a photo of the screen, with the message on it?')],
  },
];

export function TextEditor8() {
  const answer = useTextEditor({ label: 'Answer', placeholder: 'Write, or start from an answer' });
  const { isEmpty } = useWritten(answer);

  return (
    <TextEditor className="max-w-md" state={answer}>
      <TextEditorTools>
        <TextEditorTool tool="bold" />
        <TextEditorTool tool="list" />
        <TextEditorTool tool="numbers" />
        <TextEditorLink />
      </TextEditorTools>
      <TextEditorWords className="[--words-height:--spacing(42)]" />
      <TextEditorFooter className="ps-1">
        <Menu>
          <MenuTrigger render={<Button variant="ghost" />}>Ready answers</MenuTrigger>
          <MenuPopup align="start" finalFocus={false}>
            {answers.map(({ name, text }) => (
              <MenuItem
                key={name}
                onClick={() => answer.editor?.chain().focus().insertContent(text).run()}
              >
                {name}
              </MenuItem>
            ))}
          </MenuPopup>
        </Menu>
        <Button className="ms-auto" disabled={isEmpty}>
          Send answer
        </Button>
      </TextEditorFooter>
    </TextEditor>
  );
}
