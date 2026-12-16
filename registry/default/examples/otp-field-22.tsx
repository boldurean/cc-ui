'use client';

import { CheckIcon } from 'lucide-react';
import { type RefObject, useRef, useState } from 'react';
import { Avatar, AvatarFallback } from '@/registry/default/ui/avatar';
import { Button } from '@/registry/default/ui/button';
import { Field, FieldDescription, FieldError, FieldLabel } from '@/registry/default/ui/field';
import {
  Frame,
  FrameFooter,
  FrameHeader,
  FramePanel,
  FrameTitle,
} from '@/registry/default/ui/frame';
import { OTPField, OTPFieldInput } from '@/registry/default/ui/otp-field';

const places = [1, 2, 3, 4, 5, 6];

const lead = {
  name: 'Vasilii Boldurean',
  role: 'Site lead',
  initials: 'VB',
  color: 'bg-cobalt-500/12 text-cobalt-700 dark:bg-cobalt-400/16 dark:text-cobalt-300',
  rightCode: '259064',
  hint: 'Your phone shows 259 064',
};

const engineer = {
  name: 'Tim Collins',
  role: 'Field engineer',
  initials: 'TC',
  color: 'bg-jade-500/12 text-jade-700 dark:bg-jade-400/16 dark:text-jade-300',
  rightCode: '713528',
  hint: 'Tim Collins reads out 713 528',
};

type Person = typeof lead;

const problemWith = (code: string, { rightCode, hint }: Person, tried: boolean) => {
  if (code === rightCode) return null;
  if (code.length === places.length) return `No match. ${hint}`;
  return tried ? `Type all 6 digits. ${hint}` : null;
};

type SideProps = {
  person: Person;
  code: string;
  problem: string | null;
  lastBox: RefObject<HTMLInputElement | null>;
  onCode: (code: string) => void;
};

const SideNote = ({ person, code, problem }: Pick<SideProps, 'person' | 'code' | 'problem'>) => {
  if (problem !== null) return <FieldError match>{problem}</FieldError>;
  if (code !== person.rightCode) return <FieldDescription>{person.hint}</FieldDescription>;
  return (
    <FieldDescription className="flex items-center gap-1 text-success-foreground">
      <CheckIcon aria-hidden="true" className="size-3.5" />
      Code is right
    </FieldDescription>
  );
};

const Side = ({ person, code, problem, lastBox, onCode }: SideProps) => (
  <FramePanel className="p-4">
    <Field className="gap-0" invalid={problem !== null}>
      <div className="flex items-center gap-3">
        <Avatar aria-hidden="true">
          <AvatarFallback className={person.color}>{person.initials}</AvatarFallback>
        </Avatar>
        <div>
          <FieldLabel className="leading-5 sm:leading-5">Code from {person.name}</FieldLabel>
          <p className="text-muted-foreground text-xs leading-4">{person.role}</p>
        </div>
      </div>
      <OTPField
        autoComplete="off"
        className="mt-4 mb-2 max-[22.5rem]:gap-1.5"
        length={places.length}
        onValueChange={onCode}
        value={code}
      >
        {places.map((place) => (
          <OTPFieldInput
            aria-label={place === 1 ? undefined : `Digit ${place} of ${places.length}`}
            className="max-[22.5rem]:size-7"
            key={place}
            ref={place === places.length ? lastBox : undefined}
          />
        ))}
      </OTPField>
      <div aria-live="polite" className="@max-2xs:min-h-8">
        <SideNote code={code} person={person} problem={problem} />
      </div>
    </Field>
  </FramePanel>
);

export function OtpField22() {
  const [leadCode, setLeadCode] = useState(lead.rightCode);
  const [engineerCode, setEngineerCode] = useState('71');
  const [tried, setTried] = useState(false);
  const [switching, setSwitching] = useState(false);
  const leadBox = useRef<HTMLInputElement>(null);
  const engineerBox = useRef<HTMLInputElement>(null);
  const leadIn = leadCode === lead.rightCode;
  const engineerIn = engineerCode === engineer.rightCode;
  const count = [leadIn, engineerIn].filter(Boolean).length;

  const reset = () => {
    setSwitching(false);
    setTried(false);
  };

  const switchOff = () => {
    setTried(true);
    setSwitching(leadIn && engineerIn);
    if (!leadIn) return leadBox.current?.focus();
    return engineerIn ? undefined : engineerBox.current?.focus();
  };

  return (
    <Frame className="@container w-full max-w-2xl">
      <FrameHeader className="h-12 flex-row items-center justify-between px-4 py-0">
        <FrameTitle>Switch off rack A1</FrameTitle>
        <p className="text-muted-foreground text-sm">Dublin, Hall 1</p>
      </FrameHeader>
      <div className="grid gap-1 @xl:grid-cols-2">
        <Side
          code={leadCode}
          lastBox={leadBox}
          onCode={(code) => {
            setLeadCode(code);
            reset();
          }}
          person={lead}
          problem={problemWith(leadCode, lead, tried)}
        />
        <Side
          code={engineerCode}
          lastBox={engineerBox}
          onCode={(code) => {
            setEngineerCode(code);
            reset();
          }}
          person={engineer}
          problem={problemWith(engineerCode, engineer, tried)}
        />
      </div>
      <FrameFooter className="flex items-center gap-2 ps-4 pe-1 pt-2 pb-1 @max-sm:flex-wrap">
        <p
          aria-live="polite"
          className="flex-1 text-muted-foreground text-sm @max-sm:basis-full @max-sm:py-1"
        >
          {switching
            ? 'Rack A1 is switching off'
            : `${count} of 2 codes ${count === 1 ? 'is' : 'are'} in`}
        </p>
        <Button className="@max-sm:ms-auto" onClick={reset} variant="ghost">
          Cancel
        </Button>
        <Button loading={switching} onClick={switchOff} variant="destructive">
          Switch off
        </Button>
      </FrameFooter>
    </Frame>
  );
}
