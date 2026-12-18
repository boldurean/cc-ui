'use client';

import { useEffect, useState } from 'react';
import { Button } from '@/registry/default/ui/button';
import { Loader } from '@/registry/default/ui/loader';
import {
  TextEditor,
  TextEditorFooter,
  TextEditorKind,
  TextEditorLine,
  TextEditorLink,
  TextEditorMore,
  TextEditorTool,
  TextEditorTools,
  TextEditorWords,
  useTextEditor,
} from '@/registry/default/ui/text-editor';

const line = (text: string) => ({ type: 'paragraph', content: [{ type: 'text', text }] });
const heading = (level: number, text: string) => ({
  type: 'heading',
  attrs: { level },
  content: [{ type: 'text', text }],
});
const step = (text: string) => ({ type: 'listItem', content: [line(text)] });

const guide = {
  type: 'doc',
  content: [
    heading(2, 'How to swap an office switch'),
    line('It takes about half an hour. The floor has no network in that time.'),
    heading(3, 'Before you start'),
    {
      type: 'bulletList',
      content: [
        step('Tell the people on the floor an hour before'),
        step('Write down which cable sits in which port'),
      ],
    },
    heading(3, 'The swap'),
    {
      type: 'orderedList',
      content: [
        step('Switch off the power and pull the cables'),
        step('Mount the new switch'),
        step('Plug the cables back into the same ports'),
      ],
    },
  ],
};

const saveTime = 1200;

// Saves a moment after the last word, so not every letter goes to the server.
const useSaved = () => {
  const [changes, setChanges] = useState(0);
  const [saved, setSaved] = useState(0);

  useEffect(() => {
    const timer = setTimeout(() => setSaved(changes), saveTime);
    return () => clearTimeout(timer);
  }, [changes]);

  return { isSaving: changes !== saved, change: () => setChanges((count) => count + 1) };
};

export function TextEditor10() {
  const { isSaving, change } = useSaved();
  const text = useTextEditor({ label: 'Guide', content: guide, onUpdate: change });

  return (
    <TextEditor className="max-w-2xl" state={text}>
      <TextEditorTools>
        <TextEditorKind />
        <TextEditorLine />
        <TextEditorTool tool="bold" />
        <TextEditorTool className="@max-md:hidden" tool="italic" />
        <TextEditorLine className="@max-md:hidden" />
        <TextEditorTool className="@max-md:hidden" tool="list" />
        <TextEditorTool className="@max-md:hidden" tool="numbers" />
        <TextEditorTool className="@max-md:hidden" tool="quote" />
        <TextEditorLink />
        <TextEditorMore
          className="@md:hidden"
          tools={['italic', 'list', 'numbers', 'quote', 'undo', 'redo']}
        />
        <TextEditorLine className="ms-auto @max-md:hidden" />
        <TextEditorTool className="@max-md:hidden" tool="undo" />
        <TextEditorTool className="@max-md:hidden" tool="redo" />
      </TextEditorTools>
      <TextEditorWords />
      <TextEditorFooter className="justify-between">
        <div aria-live="polite" className="text-muted-foreground text-sm">
          {isSaving ? (
            <Loader className="flex-row gap-2" label="Saving" showLabel size="compact" />
          ) : (
            'Saved'
          )}
        </div>
        <Button disabled={isSaving}>Publish</Button>
      </TextEditorFooter>
    </TextEditor>
  );
}
