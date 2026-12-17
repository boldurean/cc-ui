'use client';

import { useState } from 'react';
import { Button } from '@/registry/default/ui/button';
import { RadioGroupPrimitive, RadioPrimitive } from '@/registry/default/ui/radio-group';
import { SegmentedControl, SegmentedControlItem } from '@/registry/default/ui/segmented-control';
import {
  TextEditor,
  TextEditorFooter,
  TextEditorTool,
  TextEditorTools,
  TextEditorWords,
  useTextEditor,
  useWritten,
} from '@/registry/default/ui/text-editor';

const readers = {
  answer: { name: 'Answer', who: 'Anthony Quane gets it by email', action: 'Send answer' },
  note: { name: 'Note', who: 'Only your team can read this', action: 'Save note' },
};

type Reader = keyof typeof readers;

const start = {
  type: 'doc',
  content: [
    {
      type: 'paragraph',
      content: [
        {
          type: 'text',
          text: 'The same switch broke in March. If it happens again, we should change the whole series.',
        },
      ],
    },
  ],
};

export function TextEditor7() {
  const [reader, setReader] = useState<Reader>('note');
  const text = useTextEditor({ label: 'Answer or note', content: start });
  const { isEmpty } = useWritten(text);

  return (
    <TextEditor className="max-w-md" state={text}>
      <div className="flex items-center gap-2 p-1 pb-2">
        <SegmentedControl
          aria-label="Who reads it"
          render={
            <RadioGroupPrimitive
              onValueChange={(value) => setReader(value as Reader)}
              value={reader}
            />
          }
          size="sm"
        >
          {Object.entries(readers).map(([value, { name }]) => (
            <SegmentedControlItem key={value} render={<RadioPrimitive.Root value={value} />}>
              {name}
            </SegmentedControlItem>
          ))}
        </SegmentedControl>
        <TextEditorTools className="min-h-0 p-0">
          <TextEditorTool tool="bold" />
          <TextEditorTool tool="italic" />
          <TextEditorTool className="@max-xs:hidden" tool="list" />
        </TextEditorTools>
      </div>
      <TextEditorWords />
      <TextEditorFooter>
        <p aria-live="polite" className="text-muted-foreground text-sm">
          {readers[reader].who}
        </p>
        <Button className="ms-auto" disabled={isEmpty}>
          {readers[reader].action}
        </Button>
      </TextEditorFooter>
    </TextEditor>
  );
}
