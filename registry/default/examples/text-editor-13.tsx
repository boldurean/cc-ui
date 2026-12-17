'use client';

import { useState } from 'react';
import type { RichTextNode } from '@/registry/default/lib/rich-text';
import { Button } from '@/registry/default/ui/button';
import { Frame, FrameHeader, FramePanel, FrameTitle } from '@/registry/default/ui/frame';
import { RichText } from '@/registry/default/ui/rich-text';
import {
  TextEditor,
  TextEditorFooter,
  TextEditorTool,
  TextEditorTools,
  TextEditorWords,
  useTextEditor,
} from '@/registry/default/ui/text-editor';

const item = (text: string) => ({
  type: 'listItem',
  content: [{ type: 'paragraph', content: [{ type: 'text', text }] }],
});

const firstNote: RichTextNode = {
  type: 'doc',
  content: [
    {
      type: 'bulletList',
      content: [
        item('Ask for a parking space at gate 2'),
        item('Take your card for the server room'),
        item('Call Anton Klymko when you are there'),
      ],
    },
  ],
};

type ReadingProps = { note: RichTextNode; onEdit: () => void };

const Reading = ({ note, onEdit }: ReadingProps) => (
  <Frame>
    <FrameHeader className="h-11 flex-row items-center justify-between py-0 ps-4 pe-1">
      <FrameTitle>Before a visit</FrameTitle>
      <Button onClick={onEdit} variant="outline">
        Edit
      </Button>
    </FrameHeader>
    <FramePanel className="px-4 py-3.5">
      <RichText content={note} />
    </FramePanel>
  </Frame>
);

type WritingProps = {
  note: RichTextNode;
  onSave: (note: RichTextNode) => void;
  onCancel: () => void;
};

// The editor starts only when somebody writes, so a page full of notes stays light.
const Writing = ({ note, onSave, onCancel }: WritingProps) => {
  const text = useTextEditor({ label: 'Before a visit', content: note, autofocus: 'end' });
  const save = () => onSave(text.editor?.getJSON() ?? note);

  return (
    <TextEditor state={text}>
      <TextEditorTools>
        <TextEditorTool tool="bold" />
        <TextEditorTool tool="italic" />
        <TextEditorTool tool="list" />
        <TextEditorTool tool="numbers" />
      </TextEditorTools>
      <TextEditorWords className="[--words-height:auto]" />
      <TextEditorFooter className="justify-end">
        <Button onClick={onCancel} variant="ghost">
          Cancel
        </Button>
        <Button onClick={save}>Save</Button>
      </TextEditorFooter>
    </TextEditor>
  );
};

export function TextEditor13() {
  const [note, setNote] = useState(firstNote);
  const [isWriting, setIsWriting] = useState(false);
  const save = (next: RichTextNode) => {
    setNote(next);
    setIsWriting(false);
  };

  return (
    <div className="w-full max-w-md">
      {isWriting ? (
        <Writing note={note} onCancel={() => setIsWriting(false)} onSave={save} />
      ) : (
        <Reading note={note} onEdit={() => setIsWriting(true)} />
      )}
    </div>
  );
}
