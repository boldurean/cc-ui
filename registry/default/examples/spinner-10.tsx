'use client';

import { type ReactNode, useEffect, useId, useRef, useState } from 'react';
import { Avatar, AvatarFallback } from '@/registry/default/ui/avatar';
import { Button } from '@/registry/default/ui/button';
import { Frame, FrameHeader, FramePanel, FrameTitle } from '@/registry/default/ui/frame';
import { Label } from '@/registry/default/ui/label';
import { Textarea } from '@/registry/default/ui/textarea';

const people = {
  anthony: {
    initials: 'AQ',
    color: 'bg-azure-500/12 text-azure-700 dark:bg-azure-400/16 dark:text-azure-300',
  },
  vasilii: {
    initials: 'VB',
    color: 'bg-cobalt-500/12 text-cobalt-700 dark:bg-cobalt-400/16 dark:text-cobalt-300',
  },
};

const steps = {
  draft: { note: 'Goes to Anthony and Tim', action: 'Send reply' },
  sending: { note: 'Goes to Anthony and Tim', action: 'Send reply' },
  sent: { note: 'Anthony and Tim have it', action: 'Edit reply' },
} as const;

type Step = keyof typeof steps;

const answerTime = 3500;

// Outside of a draft the field loses its edge and reads as a message. The text stays in its place.
// A sent reply is text in the talk, so it gives up the gray ground of a field that is read only.
const flat = 'has-[[readonly]]:bg-transparent dark:has-[[readonly]]:bg-transparent';
const fieldLooks = {
  draft: '',
  sending: `${flat} [&_textarea]:text-muted-foreground`,
  sent: flat,
};

type MessageProps = { from: keyof typeof people; className: string; children: ReactNode };

const Message = ({ from, className, children }: MessageProps) => (
  <li className={`flex gap-3 p-4 ${className}`}>
    <Avatar aria-hidden="true" className="[--avatar-size:--spacing(7)]">
      <AvatarFallback className={`text-[.625rem] ${people[from].color}`}>
        {people[from].initials}
      </AvatarFallback>
    </Avatar>
    <div className="min-w-0 flex-1 text-sm leading-5">{children}</div>
  </li>
);

const Time = ({ children }: { children: ReactNode }) => (
  <span className="text-muted-foreground text-xs tabular-nums">{children}</span>
);

const Reply = () => {
  const [step, setStep] = useState<Step>('sending');
  const [missing, setMissing] = useState(false);
  const [text, setText] = useState(
    'Tim is driving to Cork now and gets there at 15:30. A new switch is in the van, in case a restart does not help.'
  );
  const field = useRef<HTMLTextAreaElement>(null);
  const id = useId();
  const { note, action } = steps[step];

  useEffect(() => {
    if (step !== 'sending') return undefined;
    const answer = window.setTimeout(() => setStep('sent'), answerTime);
    return () => window.clearTimeout(answer);
  }, [step]);

  const press = () => {
    const ready = step === 'draft' && text.trim() !== '';
    setMissing(step === 'draft' && !ready);
    setStep(ready ? 'sending' : 'draft');
    if (!ready) field.current?.focus();
  };

  return (
    <>
      <div className="flex items-baseline justify-between gap-2">
        <Label className="text-sm leading-5" htmlFor={id}>
          Vasilii Boldurean<span className="sr-only">, your reply</span>
        </Label>
        {step === 'sent' && <Time>14:08</Time>}
      </div>
      <Textarea
        className={`-mx-3 w-[calc(100%+--spacing(6))] ${fieldLooks[step]}`}
        id={id}
        onChange={({ currentTarget }) => {
          setText(currentTarget.value);
          setMissing(false);
        }}
        readOnly={step !== 'draft'}
        ref={field}
        value={text}
      />
      <div className="mt-3 flex items-center gap-3 @max-xs:-ms-10">
        <p aria-live="polite" className="min-w-0 flex-1 text-muted-foreground text-xs leading-4">
          {missing ? 'Write a reply first' : note}
        </p>
        <Button
          focusableWhenDisabled
          loading={step === 'sending'}
          onClick={press}
          variant={step === 'sent' ? 'outline' : 'default'}
        >
          {action}
        </Button>
      </div>
    </>
  );
};

export function Spinner10() {
  return (
    <Frame className="@container w-full max-w-md">
      <FrameHeader className="h-12 flex-row items-center justify-between gap-3 px-4 py-0">
        <FrameTitle>12 ports with no link, Cork</FrameTitle>
        <p className="shrink-0 text-muted-foreground text-sm">Ticket 4827</p>
      </FrameHeader>
      <FramePanel className="overflow-hidden p-0">
        <ul>
          <Message className="pb-6" from="anthony">
            <p className="flex items-baseline justify-between gap-2 font-medium">
              Anthony Quane <Time>13:52</Time>
            </p>
            <p>Ports 1 to 12 have no link since 13:40. Can someone look at the rack today?</p>
          </Message>
          <Message className="border-t bg-muted/40" from="vasilii">
            <Reply />
          </Message>
        </ul>
      </FramePanel>
    </Frame>
  );
}
