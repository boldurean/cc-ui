'use client';

import { useState } from 'react';
import {
  AlertDialog,
  AlertDialogClose,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogPopup,
  AlertDialogTitle,
} from '@/registry/default/ui/alert-dialog';
import { Button } from '@/registry/default/ui/button';
import { Field, FieldDescription, FieldLabel } from '@/registry/default/ui/field';
import { Frame, FrameHeader, FramePanel, FrameTitle } from '@/registry/default/ui/frame';
import { Switch } from '@/registry/default/ui/switch';

const laptops = [
  'LT-1881',
  'LT-1884',
  'LT-1885',
  'LT-1890',
  'LT-1892',
  'LT-1897',
  'LT-1901',
  'LT-1902',
  'LT-1904',
];

const wiping = {
  name: 'Wipe returned laptops on their own',
  on: 'Every night at 22:00',
  off: 'Each laptop is wiped by hand',
  question: 'Wipe returned laptops every night?',
  consequence: `It starts tonight at 22:00 with ${laptops.length} laptops. Their files do not come back.`,
  action: 'Wipe every night',
};

const ordering = {
  name: 'Let anyone order',
  on: 'Orders go out without a yes',
  off: 'Now Fergal Coffey says yes to each order',
  question: 'Let anyone order?',
  consequence: 'Orders go out at once. Fergal Coffey no longer sees them first.',
  action: 'Let anyone order',
};

type Risk = typeof wiping;
type QuestionProps = {
  risk: Risk;
  open: boolean;
  onOpenChange: (open: boolean) => void;
  onAgree: () => void;
};

const Question = ({ risk, open, onOpenChange, onAgree }: QuestionProps) => (
  <AlertDialog onOpenChange={onOpenChange} open={open}>
    <AlertDialogPopup className="sm:max-w-104">
      <AlertDialogHeader>
        <AlertDialogTitle>{risk.question}</AlertDialogTitle>
        <AlertDialogDescription>{risk.consequence}</AlertDialogDescription>
      </AlertDialogHeader>
      <AlertDialogFooter>
        <AlertDialogClose render={<Button variant="ghost" />}>Cancel</AlertDialogClose>
        <AlertDialogClose onClick={onAgree} render={<Button variant="destructive" />}>
          {risk.action}
        </AlertDialogClose>
      </AlertDialogFooter>
    </AlertDialogPopup>
  </AlertDialog>
);

type SettingProps = { risk: Risk; on: boolean; onChange: (on: boolean) => void };

const Setting = ({ risk, on, onChange }: SettingProps) => {
  const [asking, setAsking] = useState(false);

  return (
    <Field className="flex-row items-center gap-3 px-4 py-3.5">
      <div className="grid min-w-0 flex-1 gap-1">
        <FieldLabel>{risk.name}</FieldLabel>
        <FieldDescription aria-live="polite" className="@max-xs:min-h-8">
          {on ? risk.on : risk.off}
        </FieldDescription>
      </div>
      {/* On waits for the answer, off happens at once. */}
      <Switch checked={on} onCheckedChange={(next) => (next ? setAsking(true) : onChange(false))} />
      <Question onAgree={() => onChange(true)} onOpenChange={setAsking} open={asking} risk={risk} />
    </Field>
  );
};

const Laptop = () => (
  <svg className="h-6.5 w-8 fill-background stroke-current" viewBox="0 0 32 26">
    <path
      d="M5 4.5a2 2 0 0 1 2-2h18a2 2 0 0 1 2 2V20H5ZM1 20h30l-2 4.5H3Z"
      strokeLinejoin="round"
    />
  </svg>
);

const Tonight = ({ wiped }: { wiped: boolean }) => (
  <div
    className={`mx-4 mb-4 flex items-center gap-x-5 gap-y-3 rounded-lg px-4 py-5 transition-colors @max-xl:flex-col @max-xl:items-start ${wiped ? 'bg-destructive/6 text-destructive-foreground' : 'bg-muted text-muted-foreground'}`}
  >
    <div aria-hidden="true" className="flex flex-wrap gap-2">
      {laptops.map((id) => (
        <Laptop key={id} />
      ))}
    </div>
    <div aria-live="polite">
      <p className="font-medium text-sm leading-5">
        {laptops.length} laptops {wiped ? 'tonight' : 'wait'}
      </p>
      <p className="text-xs leading-4">
        {wiped ? 'Their files do not come back' : 'They keep their files until then'}
      </p>
    </div>
  </div>
);

export function Switch20() {
  const [wipe, setWipe] = useState(true);
  const [anyone, setAnyone] = useState(false);

  return (
    <Frame className="@container w-full max-w-2xl">
      <FrameHeader className="h-12 flex-row items-center justify-between gap-2 px-4 py-0">
        <FrameTitle>Be careful</FrameTitle>
        <p className="text-muted-foreground text-sm @max-xs:hidden">We ask before these turn on</p>
      </FrameHeader>
      <FramePanel className="overflow-hidden border-destructive/30 p-0">
        <Setting on={wipe} onChange={setWipe} risk={wiping} />
        <Tonight wiped={wipe} />
        <div className="border-t">
          <Setting on={anyone} onChange={setAnyone} risk={ordering} />
        </div>
      </FramePanel>
    </Frame>
  );
}
