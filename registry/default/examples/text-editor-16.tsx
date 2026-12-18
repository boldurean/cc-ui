'use client';

import { type FormEvent, useState } from 'react';
import { Button } from '@/registry/default/ui/button';
import { Field, FieldLabel } from '@/registry/default/ui/field';
import { Input } from '@/registry/default/ui/input';
import {
  TextEditor,
  TextEditorLink,
  TextEditorTool,
  TextEditorTools,
  TextEditorWords,
  useTextEditor,
  useWritten,
} from '@/registry/default/ui/text-editor';

export function TextEditor16() {
  const [isWrong, setIsWrong] = useState(false);
  const [isSent, setIsSent] = useState(false);
  const what = useTextEditor({ label: 'What happened', placeholder: 'What did you see?' });
  const { isEmpty } = useWritten(what);
  const showProblem = isWrong && isEmpty;

  const send = (event: FormEvent) => {
    event.preventDefault();
    setIsWrong(isEmpty);
    setIsSent(!isEmpty);
    if (isEmpty) what.editor?.commands.focus();
  };

  return (
    <form className="flex w-full max-w-md flex-col gap-5" onSubmit={send}>
      <Field>
        <FieldLabel>Title</FieldLabel>
        <Input defaultValue="Printer in Hall 2 is slow" />
      </Field>
      <div className="flex flex-col gap-2">
        <p className="font-medium text-sm">What happened</p>
        <TextEditor state={what}>
          <TextEditorTools>
            <TextEditorTool tool="bold" />
            <TextEditorTool tool="list" />
            <TextEditorTool tool="numbers" />
            <TextEditorLink />
          </TextEditorTools>
          <TextEditorWords
            className={
              showProblem
                ? 'border-destructive/36 [--words-height:--spacing(22)]'
                : '[--words-height:--spacing(22)]'
            }
          />
        </TextEditor>
        {showProblem && (
          <p className="text-destructive-foreground text-xs" role="alert">
            Write a few words, so we know where to look
          </p>
        )}
      </div>
      <div className="flex items-center justify-end gap-3">
        <p aria-live="polite" className="text-muted-foreground text-sm">
          {isSent && 'Thank you, we have it'}
        </p>
        <Button type="submit">Open a ticket</Button>
      </div>
    </form>
  );
}
