'use client';

import { CheckIcon } from 'lucide-react';
import { useRef, useState } from 'react';
import { flushSync } from 'react-dom';
import {
  Accordion,
  AccordionItem,
  AccordionPanel,
  AccordionTrigger,
} from '@/registry/default/ui/accordion';
import { Avatar, AvatarFallback } from '@/registry/default/ui/avatar';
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

type Status = 'open' | 'asked' | 'sent';

const boxes = ['Box 1', 'Box 2', 'Box 3', 'Box 4'];

const sections = [
  {
    name: 'Packing',
    checks: ['Parts match the order', 'Foam on every side', 'Lids are taped', 'Boxes are weighed'],
  },
  { name: 'Labels', checks: boxes },
  { name: 'Paperwork', checks: ['Delivery note is signed'] },
];

const checks = sections.flatMap((section) => section.checks);

const isDone = (names: string[], ticked: string[]) => names.every((name) => ticked.includes(name));

// The ring fills up with every check and turns into a tick at the end.
const Mark = ({ done, total }: { done: number; total: number }) => {
  if (done === total)
    return (
      <span
        aria-hidden="true"
        className="flex size-5 shrink-0 items-center justify-center rounded-full bg-primary text-primary-foreground"
      >
        <CheckIcon className="size-3 stroke-3" />
      </span>
    );

  return (
    <svg
      aria-hidden="true"
      className="-rotate-90 size-5 shrink-0"
      fill="none"
      strokeWidth="3"
      viewBox="0 0 20 20"
    >
      <circle className="stroke-foreground/10" cx="10" cy="10" r="8" />
      <circle
        className={`stroke-primary transition-[stroke-dasharray] duration-200 ${done === 0 ? 'opacity-0' : ''}`}
        cx="10"
        cy="10"
        pathLength={total}
        r="8"
        strokeDasharray={`${done} ${total}`}
        strokeLinecap="round"
      />
    </svg>
  );
};

const Signer = () => (
  <>
    <Avatar aria-hidden="true" className="[--avatar-size:--spacing(5)] @max-2xs:hidden">
      <AvatarFallback className="bg-ember-400/12 font-semibold text-[.5rem] text-ember-700 dark:bg-ember-300/16 dark:text-ember-300">
        FC
      </AvatarFallback>
    </Avatar>
    Fergal signs
  </>
);

const BoxDrawing = ({ labeled }: { labeled: boolean }) => (
  <svg aria-hidden="true" className="h-10 w-14 self-center" fill="none" viewBox="0 0 56 40">
    <rect
      className="fill-muted stroke-foreground/36"
      height="39"
      rx="3.5"
      width="55"
      x=".5"
      y=".5"
    />
    <path className="stroke-foreground/24" d="M24 1v9h8V1" />
    {labeled ? (
      <>
        <rect
          className="fill-background stroke-foreground/48"
          height="17"
          rx="1.5"
          width="26"
          x="8.5"
          y="16.5"
        />
        <path className="stroke-foreground/48" d="M12 21h12M12 25h8" strokeLinecap="round" />
        <path className="stroke-foreground" d="M12 29h19" strokeDasharray="1 2" strokeWidth="2" />
      </>
    ) : (
      <rect
        className="stroke-foreground/36"
        height="17"
        rx="1.5"
        strokeDasharray="3 2"
        width="26"
        x="8.5"
        y="16.5"
      />
    )}
  </svg>
);

type CheckProps = { name: string; ticked: boolean; missing: boolean };

const Check = ({ name, ticked, missing }: CheckProps) => {
  const box = <Checkbox aria-invalid={missing || undefined} value={name} />;
  if (!boxes.includes(name))
    return (
      <Label className="gap-2 py-1.5 font-normal sm:leading-5">
        {box}
        {name}
      </Label>
    );

  return (
    <Label className="flex-col items-stretch gap-3 rounded-lg border border-input p-2.5 font-normal sm:leading-5">
      <BoxDrawing labeled={ticked} />
      <span className="flex items-center gap-2">
        {box}
        {name}
      </span>
    </Label>
  );
};

type SectionProps = {
  section: (typeof sections)[number];
  ticked: string[];
  asked: boolean;
  onTick: (next: string[]) => void;
};

const Section = ({ section: { name, checks: names }, ticked, asked, onTick }: SectionProps) => {
  const done = names.filter((check) => ticked.includes(check)).length;

  return (
    <AccordionItem value={name}>
      <AccordionTrigger className="items-center gap-3 rounded-xl px-4 @max-2xs:gap-2 *:data-[slot=accordion-indicator]:translate-y-0">
        <Mark done={done} total={names.length} />
        <span className="flex-1">{name}</span>
        <span className="flex items-center gap-3 font-normal text-muted-foreground tabular-nums">
          {name === 'Paperwork' && done === 0 ? <Signer /> : `${done} of ${names.length}`}
        </span>
      </AccordionTrigger>
      <AccordionPanel className="px-4">
        <CheckboxGroup
          aria-label={name}
          className={
            names === boxes ? 'grid grid-cols-2 items-stretch gap-2' : 'items-stretch gap-0'
          }
          onValueChange={onTick}
          value={ticked}
        >
          {names.map((check) => {
            const isTicked = ticked.includes(check);

            return (
              <Check key={check} missing={asked && !isTicked} name={check} ticked={isTicked} />
            );
          })}
        </CheckboxGroup>
      </AccordionPanel>
    </AccordionItem>
  );
};

export function Accordion16() {
  const panel = useRef<HTMLDivElement>(null);
  const [open, setOpen] = useState(['Labels']);
  const [status, setStatus] = useState<Status>('open');
  const [ticked, setTicked] = useState(checks.slice(0, 7));
  const missing = sections.find((section) => !isDone(section.checks, ticked));
  const notes = {
    open: `${ticked.length} of ${checks.length} done`,
    asked: `${checks.length - ticked.length} left to check`,
    sent: 'Ready for the driver',
  };

  const tick = (next: string[]) => {
    setTicked(next);
    setStatus(status === 'asked' && next.length < checks.length ? 'asked' : 'open');
  };
  const send = () => {
    if (missing === undefined) return setStatus('sent');
    // The section has to be on the page before its first empty box can take the focus.
    flushSync(() => {
      setStatus('asked');
      setOpen([missing.name]);
    });
    panel.current
      ?.querySelector<HTMLElement>('[role="checkbox"][aria-checked="false"]')
      ?.focus({ preventScroll: true });
  };

  return (
    <Frame className="@container w-full max-w-82">
      <FrameHeader className="h-12 flex-row items-center justify-between gap-4 px-4 py-0">
        <FrameTitle>Delivery to Cork</FrameTitle>
        <p className="text-end text-muted-foreground text-sm">Leaves at 16:00</p>
      </FrameHeader>
      <FramePanel className="p-0" ref={panel}>
        <Accordion onValueChange={setOpen} value={open}>
          {sections.map((section) => (
            <Section
              asked={status === 'asked'}
              key={section.name}
              onTick={tick}
              section={section}
              ticked={ticked}
            />
          ))}
        </Accordion>
      </FramePanel>
      <FrameFooter className="flex items-center justify-between gap-4 ps-4 pe-1 pt-2 pb-1">
        <p aria-live="polite" className="text-muted-foreground text-sm tabular-nums">
          {notes[status]}
        </p>
        <Button disabled={status === 'sent'} focusableWhenDisabled onClick={send}>
          Send it
        </Button>
      </FrameFooter>
    </Frame>
  );
}
