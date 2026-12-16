'use client';

import { PrinterIcon } from 'lucide-react';
import { type ReactNode, useRef, useState } from 'react';
import { Button } from '@/registry/default/ui/button';
import { Checkbox } from '@/registry/default/ui/checkbox';
import {
  Frame,
  FrameFooter,
  FrameHeader,
  FramePanel,
  FrameTitle,
} from '@/registry/default/ui/frame';
import { Label } from '@/registry/default/ui/label';
import {
  Popover,
  PopoverDescription,
  PopoverPopup,
  PopoverTitle,
  PopoverTrigger,
} from '@/registry/default/ui/popover';

const boxes = [
  { id: 'box-1', name: 'Box 1, to Dublin', picked: true },
  { id: 'box-2', name: 'Box 2, to Dublin', picked: true },
  { id: 'box-3', name: 'Box 3, to Cork', picked: false },
];

const pickDrawing = (
  <>
    <path
      className="fill-background stroke-input"
      d="M12.5 28.5h35v35h-35zM50.5 28.5h35v35h-35zM88.5 28.5h35v35h-35z"
      strokeLinejoin="round"
    />
    <path className="stroke-muted-foreground" d="M30 29v10M68 29v10M106 29v10" strokeWidth="1.5" />
    <path
      className="fill-primary"
      d="M40 28a7 7 0 1 0 14 0 7 7 0 1 0-14 0M78 28a7 7 0 1 0 14 0 7 7 0 1 0-14 0"
    />
    <path
      className="stroke-primary-foreground"
      d="m44 28 2 2.5 4-5M82 28l2 2.5 4-5"
      strokeLinecap="round"
      strokeWidth="1.5"
    />
  </>
);

const printDrawing = (
  <>
    <rect
      className="fill-background stroke-input"
      height="63"
      rx="6"
      width="115"
      x="10.5"
      y="0.5"
    />
    <rect className="fill-foreground/32" height="5" rx="2.5" width="44" x="22" y="12" />
    <rect className="fill-foreground/16" height="4" rx="2" width="28" x="22" y="22" />
    <path
      className="stroke-muted-foreground"
      d="M23 36v16M27 36v16M32 36v16M35 36v16M40 36v16M45 36v16M48 36v16M53 36v16M57 36v16M62 36v16M66 36v16"
      strokeWidth="1.5"
    />
    <rect className="fill-muted stroke-input" height="22" rx="4" width="22" x="92" y="12" />
    <path
      className="stroke-muted-foreground"
      d="M97 23h12M105 19l4 4-4 4"
      strokeLinecap="round"
      strokeWidth="1.5"
    />
  </>
);

const moveDrawing = (
  <>
    <rect
      className="fill-background stroke-input"
      height="31"
      rx="4"
      width="31"
      x="10.5"
      y="32.5"
    />
    <path
      className="stroke-muted-foreground"
      d="M26 33v9M51 48h20M66 43l5 5-5 5"
      strokeLinecap="round"
      strokeWidth="1.5"
    />
    <path
      className="stroke-foreground/32"
      d="M84 2v62M126 2v62M84 24h42M84 46h42"
      strokeWidth="2"
    />
    <rect
      className="fill-background stroke-input"
      height="13"
      rx="2"
      width="18"
      x="90.5"
      y="31.5"
    />
  </>
);

const countDrawing = (
  <>
    <path
      className="fill-background stroke-input"
      d="M12.5 36.5h27v27h-27zM42.5 36.5h27v27h-27zM27.5 6.5h27v27h-27z"
      strokeLinejoin="round"
    />
    <path
      className="stroke-muted-foreground"
      d="M88 24v24M95 24v24M102 24v24M109 24v24M83 43l31-14"
      strokeLinecap="round"
      strokeWidth="2"
    />
  </>
);

type Step = {
  id: 'pick' | 'print' | 'move' | 'count';
  drawing: ReactNode;
  title: string;
  text: string;
};

const firstStep: Step = {
  id: 'pick',
  drawing: pickDrawing,
  title: 'Pick your boxes',
  text: 'Tick the ones you work on. The buttons below act on all of them.',
};

const steps: Step[] = [
  firstStep,
  {
    id: 'print',
    drawing: printDrawing,
    title: 'Print the labels here',
    text: 'Pick your boxes first. Each one gets its own label with the site on it.',
  },
  {
    id: 'move',
    drawing: moveDrawing,
    title: 'Move them to a shelf',
    text: 'Choose a shelf once, and every box you picked goes there.',
  },
  {
    id: 'count',
    drawing: countDrawing,
    title: 'Count what is inside',
    text: 'Type the number you find. We tell you when it is not what we expect.',
  },
];

const TourStep = ({ step, onMove }: { step: Step; onMove: (step?: Step) => void }) => {
  const position = steps.indexOf(step);
  const before = steps.slice(0, position).at(-1);
  const after = steps.at(position + 1);

  return (
    <div className="flex flex-col gap-3 p-1">
      <div className="flex h-28 items-center justify-center rounded-md bg-muted/72">
        <svg aria-hidden="true" fill="none" height="76" viewBox="0 0 136 76" width="136">
          {step.drawing}
          <path
            className="stroke-foreground/32"
            d="M2 70h132"
            strokeLinecap="round"
            strokeWidth="3"
          />
        </svg>
      </div>
      <div aria-live="polite" className="px-3">
        <PopoverTitle className="text-sm leading-5">{step.title}</PopoverTitle>
        <PopoverDescription className="mt-1">{step.text}</PopoverDescription>
      </div>
      <div className="flex items-center gap-1 ps-3 pe-1.5 pb-1.5">
        <p className="flex-1 text-muted-foreground text-sm">
          {position + 1} of {steps.length}
        </p>
        <Button
          className="data-disabled:opacity-64"
          disabled={before === undefined}
          focusableWhenDisabled
          onClick={() => onMove(before)}
          size="sm"
          variant="ghost"
        >
          Back
        </Button>
        <Button onClick={() => onMove(after)} size="sm">
          {after ? 'Next' : 'Close'}
        </Button>
      </div>
    </div>
  );
};

export function Popover12() {
  const [open, setOpen] = useState(false);
  const [step, setStep] = useState(firstStep);
  const pick = useRef<HTMLDivElement>(null);
  const print = useRef<HTMLButtonElement>(null);
  const move = useRef<HTMLButtonElement>(null);
  const count = useRef<HTMLButtonElement>(null);
  const places = { pick, print, move, count };
  const glow = (id: Step['id']) =>
    open && step.id === id ? 'border-primary ring-3 ring-primary/12' : '';

  const start = (next: boolean) => {
    setOpen(next);
    if (next) setStep(firstStep);
  };
  const go = (next?: Step) => (next ? setStep(next) : setOpen(false));

  return (
    <Frame className="w-full max-w-82">
      <FrameHeader className="h-12 flex-row items-center justify-between py-0 ps-4 pe-2">
        <FrameTitle>Boxes</FrameTitle>
        <Popover onOpenChange={start} open={open}>
          <PopoverTrigger render={<Button size="sm" variant="outline" />}>
            Show me how
          </PopoverTrigger>
          <PopoverPopup
            align="start"
            anchor={places[step.id]}
            className="w-72 *:data-[slot=popover-viewport]:py-0 *:data-[slot=popover-viewport]:[--viewport-inline-padding:0px]"
            sideOffset={8}
          >
            <TourStep onMove={go} step={step} />
          </PopoverPopup>
        </Popover>
      </FrameHeader>
      <FramePanel className={`p-0 ${glow('pick')}`} ref={pick}>
        {boxes.map(({ id, name, picked }) => (
          <Label className="flex h-11 gap-3 border-t px-4 font-normal first:border-t-0" key={id}>
            <Checkbox defaultChecked={picked} />
            {name}
          </Label>
        ))}
      </FramePanel>
      <FrameFooter className="flex flex-wrap gap-1.5 px-1 pt-2 pb-1">
        <Button className={glow('print')} ref={print} variant="outline">
          <PrinterIcon aria-hidden="true" />
          Print labels
        </Button>
        <Button className={glow('move')} ref={move} variant="outline">
          Move
        </Button>
        <Button className={glow('count')} ref={count} variant="outline">
          Count
        </Button>
      </FrameFooter>
    </Frame>
  );
}
