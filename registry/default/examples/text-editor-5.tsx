'use client';

import { useState } from 'react';
import type { RichTextNode } from '@/registry/default/lib/rich-text';
import { Avatar, AvatarFallback } from '@/registry/default/ui/avatar';
import { Button } from '@/registry/default/ui/button';
import { RichText } from '@/registry/default/ui/rich-text';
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

const people = {
  AQ: {
    name: 'Anthony Quane',
    color: 'bg-azure-500/12 text-azure-700 dark:bg-azure-400/16 dark:text-azure-300',
  },
  TC: {
    name: 'Tim Collins',
    color: 'bg-jade-500/12 text-jade-700 dark:bg-jade-400/16 dark:text-jade-300',
  },
};

type Message = { id: string; who: keyof typeof people; time: string; text: RichTextNode };

const line = (text: string) => ({ type: 'paragraph', content: [{ type: 'text', text }] });
const step = (text: string) => ({ type: 'listItem', content: [line(text)] });

const question: Message = {
  id: 'question',
  who: 'AQ',
  time: '13:46',
  text: {
    type: 'doc',
    content: [line('The network on floor 2 is down again. Is it the cable or the switch?')],
  },
};

const answer = {
  type: 'doc',
  content: [
    line('It is the switch, the cable is fine.'),
    {
      type: 'orderedList',
      content: [step('Restarted it at 13:40'), step('Down again after six minutes')],
    },
    line('I will bring a new one at 15:30.'),
  ],
};

const MessageRow = ({ who, time, text }: Message) => (
  <li className="flex gap-3">
    <Avatar aria-hidden="true">
      <AvatarFallback className={people[who].color}>{who}</AvatarFallback>
    </Avatar>
    <div className="min-w-0 flex-1">
      <p className="flex items-baseline gap-2 text-sm">
        <span className="font-medium">{people[who].name}</span>
        <span className="text-muted-foreground text-xs tabular-nums">{time}</span>
      </p>
      <RichText className="mt-0.5" content={text} />
    </div>
  </li>
);

export function TextEditor5() {
  const [messages, setMessages] = useState([question]);
  const writing = useTextEditor({
    label: 'Answer',
    placeholder: 'Write an answer',
    content: answer,
  });
  const { isEmpty } = useWritten(writing);

  const send = () => {
    const { editor } = writing;
    if (!editor) return;
    const text = editor.getJSON();
    setMessages([...messages, { id: `sent-${messages.length}`, who: 'TC', time: '14:05', text }]);
    editor.chain().clearContent().focus().run();
  };

  return (
    <div className="flex w-full max-w-2xl flex-col gap-5">
      <ul aria-label="Ticket: No network on floor 2" className="flex flex-col gap-5">
        {messages.map((message) => (
          <MessageRow key={message.id} {...message} />
        ))}
      </ul>
      <TextEditor state={writing}>
        <TextEditorTools>
          <TextEditorTool tool="bold" />
          <TextEditorTool tool="italic" />
          <TextEditorLine />
          <TextEditorTool tool="list" />
          <TextEditorTool tool="numbers" />
          <TextEditorLine />
          <TextEditorLink />
        </TextEditorTools>
        <TextEditorWords />
        <TextEditorFooter className="justify-end">
          <Button disabled={isEmpty} onClick={send}>
            Send answer
          </Button>
        </TextEditorFooter>
      </TextEditor>
    </div>
  );
}
