'use client';

import { useEffect, useState } from 'react';
import { Alert, AlertAction, AlertTitle } from '@/registry/default/ui/alert';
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

const answer = {
  type: 'doc',
  content: [
    {
      type: 'paragraph',
      content: [
        {
          type: 'text',
          text: 'Your new docking station is here. I will bring it to your desk before lunch.',
        },
      ],
    },
  ],
};

const answerTime = 1500;

type Step = 'writing' | 'sending' | 'failed' | 'sent';

// The first try fails here, to show that the words stay.
const useSending = () => {
  const [step, setStep] = useState<Step>('writing');
  const [tries, setTries] = useState(0);

  useEffect(() => {
    if (step !== 'sending') return undefined;
    const timer = setTimeout(() => setStep(tries === 1 ? 'failed' : 'sent'), answerTime);
    return () => clearTimeout(timer);
  }, [step, tries]);

  const send = () => {
    setTries(tries + 1);
    setStep('sending');
  };

  return { step, send };
};

export function TextEditor14() {
  const { step, send } = useSending();
  const text = useTextEditor({
    label: 'Answer',
    content: answer,
    editable: step === 'writing' || step === 'failed',
  });
  const { isEmpty } = useWritten(text);

  return (
    <div className="flex w-full max-w-md flex-col gap-3">
      {step === 'failed' && (
        <Alert variant="error">
          <AlertTitle>No connection. Your answer is still here.</AlertTitle>
          <AlertAction>
            <Button onClick={send} size="sm" variant="outline">
              Try again
            </Button>
          </AlertAction>
        </Alert>
      )}
      <TextEditor state={text}>
        <TextEditorTools>
          <TextEditorTool tool="bold" />
          <TextEditorTool tool="italic" />
          <TextEditorTool tool="list" />
          <TextEditorLink />
        </TextEditorTools>
        <TextEditorWords />
        <TextEditorFooter className="justify-end">
          <Button disabled={isEmpty || step === 'sent'} loading={step === 'sending'} onClick={send}>
            {step === 'sent' ? 'Sent' : 'Send answer'}
          </Button>
        </TextEditorFooter>
      </TextEditor>
    </div>
  );
}
