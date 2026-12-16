'use client';

import { BellIcon, MailIcon, MessageSquareIcon, TriangleAlertIcon } from 'lucide-react';
import { useRef, useState } from 'react';
import { Alert, AlertDescription, AlertTitle } from '@/registry/default/ui/alert';
import { Button } from '@/registry/default/ui/button';
import { Checkbox } from '@/registry/default/ui/checkbox';
import { CheckboxGroup } from '@/registry/default/ui/checkbox-group';
import {
  Frame,
  FrameFooter,
  FrameHeader,
  FramePanel,
  FrameTitle,
} from '@/registry/default/ui/frame';
import { Label } from '@/registry/default/ui/label';

const ways = [
  { id: 'email', name: 'Email', note: 'tim.collins@example.com', icon: MailIcon },
  { id: 'text', name: 'Text message', note: 'Number ends in 48', icon: MessageSquareIcon },
  { id: 'push', name: 'Push', note: 'On the work phone', icon: BellIcon },
];

const list = new Intl.ListFormat('en', { type: 'conjunction', style: 'long' });

type Step = 'picking' | 'missing' | 'sent';

const noteOf = (picked: string[], step: Step) => {
  if (step === 'missing') return 'Pick at least one way';
  if (picked.length === 0) return 'Nothing picked yet';
  const names = list.format(ways.map(({ id }) => id).filter((id) => picked.includes(id)));
  return step === 'sent' ? `Sent by ${names}` : `By ${names}`;
};

type WayRowProps = {
  way: (typeof ways)[number];
  missing: boolean;
  boxRef?: React.Ref<HTMLElement>;
};

const WayRow = ({ way: { id, name, note, icon: Icon }, missing, boxRef }: WayRowProps) => (
  <Label className="gap-3 border-t px-4 py-3 first:border-t-0">
    <Icon aria-hidden="true" className="size-4 shrink-0 text-muted-foreground" />
    <span className="flex min-w-0 flex-1 flex-col">
      <span className="text-sm leading-5">{name}</span>
      <span className="font-normal text-muted-foreground text-xs leading-4">{note}</span>
    </span>
    <Checkbox aria-invalid={missing || undefined} ref={boxRef} value={id} />
  </Label>
);

export function CheckboxGroup13() {
  const firstBox = useRef<HTMLElement>(null);
  const [picked, setPicked] = useState<string[]>([]);
  const [step, setStep] = useState<Step>('picking');
  const missing = step === 'missing';

  const tell = () => {
    if (picked.length > 0) return setStep('sent');
    setStep('missing');
    firstBox.current?.focus();
  };

  return (
    <div className="flex w-full max-w-82 flex-col gap-3">
      <Alert variant="warning">
        <TriangleAlertIcon aria-hidden="true" />
        <AlertTitle>Hall 1 is at 29 °C</AlertTitle>
        <AlertDescription>Safe is 18 to 27 °C</AlertDescription>
      </Alert>
      <Frame>
        <FrameHeader className="h-11 justify-center px-4 py-0">
          <FrameTitle id="alert-ways">Tell Tim Collins by</FrameTitle>
        </FrameHeader>
        <FramePanel className="p-0">
          <CheckboxGroup
            aria-describedby="alert-ways-note"
            aria-labelledby="alert-ways"
            className="items-stretch gap-0"
            onValueChange={(next) => {
              setPicked(next);
              setStep('picking');
            }}
            value={picked}
          >
            {ways.map((way, place) => (
              <WayRow
                boxRef={place === 0 ? firstBox : undefined}
                key={way.id}
                missing={missing}
                way={way}
              />
            ))}
          </CheckboxGroup>
        </FramePanel>
        <FrameFooter className="flex min-h-13 items-center justify-between gap-3 ps-4 pe-1 pt-2 pb-1">
          <p
            aria-live="polite"
            className={`min-w-0 text-sm leading-5 ${missing ? 'text-destructive-foreground' : 'text-muted-foreground'}`}
            id="alert-ways-note"
          >
            {noteOf(picked, step)}
          </p>
          <Button onClick={tell}>Tell Tim</Button>
        </FrameFooter>
      </Frame>
    </div>
  );
}
