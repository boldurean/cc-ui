'use client';

import { cn } from 'cn';
import { type RefObject, useRef, useState } from 'react';
import { Button } from '@/registry/default/ui/button';
import { Field, FieldDescription, FieldError, FieldLabel } from '@/registry/default/ui/field';
import {
  Frame,
  FrameFooter,
  FrameHeader,
  FramePanel,
  FrameTitle,
} from '@/registry/default/ui/frame';
import { Textarea } from '@/registry/default/ui/textarea';

const ordered = 5;

const firstList = [
  'SN-7311-2051',
  'SN-7311-2052',
  'SN-7311-2053',
  'SN-7311-2052',
  'SN-7311-2055',
].join('\n');

// The first line that repeats a line above it.
const findTwin = (serials: string[]) =>
  serials
    .map((serial, index) => ({ serial, line: index + 1, first: serials.indexOf(serial) + 1 }))
    .find(({ serial, line, first }) => serial !== '' && line !== first);

const readList = (text: string) => {
  const serials = text.split('\n').map((line) => line.trim().toUpperCase());
  const filled = serials.filter((serial) => serial !== '');
  return { serials, count: new Set(filled).size, twin: findTwin(serials) };
};

// While a number is missing, a new empty line waits at the end for it.
const withoutLine = (serials: string[], line: number | undefined) => {
  const kept = serials.filter((serial, index) => serial !== '' && index + 1 !== line);
  return (kept.length < ordered ? [...kept, ''] : kept).join('\n');
};

const problemIn = ({ count, twin }: ReturnType<typeof readList>) => {
  if (twin !== undefined) return `Line ${twin.line} is the same as line ${twin.first}.`;
  if (count < ordered) return `Add ${ordered - count} more, the order has ${ordered}.`;
  if (count > ordered) return `Remove ${count - ordered}, the order has ${ordered}.`;
  return undefined;
};

// The numbers lie over the free room at the start of the textarea, one for each line of text.
const LineNumbers = ({ lines, wrong }: { lines: number; wrong: number | undefined }) => (
  <div
    aria-hidden="true"
    className="pointer-events-none absolute start-0 top-1.5 w-6 select-none text-end text-muted-foreground text-xs leading-6 tabular-nums sm:leading-5"
  >
    {Array.from({ length: lines }, (_, index) => index + 1).map((line) => (
      <p className={cn(line === wrong && 'font-semibold text-destructive-foreground')} key={line}>
        {line}
      </p>
    ))}
  </div>
);

type SerialsProps = {
  text: string;
  lines: number;
  wrong: number | undefined;
  onChange: (text: string) => void;
  ref: RefObject<HTMLTextAreaElement | null>;
};

const Serials = ({ text, lines, wrong, onChange, ref }: SerialsProps) => (
  <div className="relative w-full">
    <Textarea
      autoCapitalize="characters"
      autoComplete="off"
      className="grid grid-cols-1 tabular-nums *:[textarea]:min-h-[calc(5lh+--spacing(3)-2px)] *:[textarea]:resize-none *:[textarea]:ps-[calc(--spacing(9)-1px)]"
      onChange={(event) => onChange(event.target.value)}
      ref={ref}
      rows={lines}
      spellCheck={false}
      value={text}
      wrap="off"
    />
    <LineNumbers lines={lines} wrong={wrong} />
  </div>
);

type CheckProps = { problem: string | undefined; twin: number | undefined; onRemove: () => void };

// The room for the message and the button stays, so the footer never moves.
const Check = ({ problem, twin, onRemove }: CheckProps) => (
  <div className="flex min-h-15 flex-col items-start gap-3 sm:min-h-14">
    <div aria-live="polite">
      {problem === undefined ? (
        <FieldDescription>Each laptop has its own number.</FieldDescription>
      ) : (
        <FieldError match>{problem}</FieldError>
      )}
    </div>
    {twin === undefined ? null : (
      <Button onClick={onRemove} size="sm" variant="outline">
        Remove line {twin}
      </Button>
    )}
  </div>
);

export function Textarea16() {
  const [text, setText] = useState(firstList);
  const [isPressed, setIsPressed] = useState(false);
  const [received, setReceived] = useState<string | null>(null);
  const field = useRef<HTMLTextAreaElement>(null);

  const list = readList(text);
  const { serials, count, twin } = list;
  const problem = problemIn(list);
  // A repeated number shows at once. A missing one shows after the press, so nobody is rushed.
  const shown = twin !== undefined || isPressed ? problem : undefined;
  const isReceived = received === text;

  const receive = () => {
    setIsPressed(true);
    setReceived(problem === undefined ? text : null);
    if (problem !== undefined) field.current?.focus();
  };
  const removeTwin = () => {
    setText(withoutLine(serials, twin?.line));
    field.current?.focus();
  };

  return (
    <Frame className="w-full max-w-82">
      <FrameHeader className="h-12 flex-row items-center justify-between gap-3 px-4 py-0">
        <FrameTitle>Receive {ordered} laptops</FrameTitle>
        <p className="shrink-0 text-muted-foreground text-sm">LT-140</p>
      </FrameHeader>
      <FramePanel className="p-4">
        <Field invalid={shown !== undefined}>
          <div className="flex w-full items-baseline justify-between gap-3">
            <FieldLabel>Serial numbers</FieldLabel>
            <FieldDescription>One per line</FieldDescription>
          </div>
          <Serials
            lines={Math.max(serials.length, ordered)}
            onChange={setText}
            ref={field}
            text={text}
            wrong={twin?.line}
          />
          <Check onRemove={removeTwin} problem={shown} twin={twin?.line} />
        </Field>
      </FramePanel>
      <FrameFooter className="flex items-center justify-between gap-4 ps-4 pe-1 pt-2 pb-1">
        <p aria-live="polite" className="text-muted-foreground text-sm">
          {isReceived ? `All ${ordered} received` : `${count} of ${ordered} devices`}
        </p>
        <Button disabled={isReceived} focusableWhenDisabled onClick={receive}>
          Receive
        </Button>
      </FrameFooter>
    </Frame>
  );
}
