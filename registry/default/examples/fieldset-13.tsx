'use client';

import { cn } from 'cn';
import { type RefObject, useRef, useState } from 'react';
import { Button } from '@/registry/default/ui/button';
import { Checkbox } from '@/registry/default/ui/checkbox';
import { Collapsible, CollapsiblePanel } from '@/registry/default/ui/collapsible';
import { Field, FieldDescription, FieldError, FieldLabel } from '@/registry/default/ui/field';
import { Fieldset, FieldsetLegend } from '@/registry/default/ui/fieldset';
import { Frame, FrameFooter, FrameHeader, FramePanel } from '@/registry/default/ui/frame';
import {
  Select,
  SelectItem,
  SelectPopup,
  SelectTrigger,
  SelectValue,
} from '@/registry/default/ui/select';

const strips: Record<string, string> = {
  'Power strip 1, outlet 12': 'power strip 1',
  'Power strip 1, outlet 14': 'power strip 1',
  'Power strip 2, outlet 3': 'power strip 2',
  'Power strip 2, outlet 8': 'power strip 2',
};

const outlets = Object.keys(strips);
const now = 'Power strip 1, outlet 12';

type Power = { second: boolean; a: string; b: string | null };

const sameStrip = ({ a, b }: Power) => b !== null && strips[a] === strips[b];

const hintForB = (power: Power) => {
  if (power.b === null) return 'Best on another power strip';
  return sameStrip(power) ? 'Same power strip as feed A' : 'On its own power strip';
};

const summaryOf = (power: Power) => {
  if (!power.second) return 'Runs on one feed';
  if (power.b === null) return '1 outlet to pick';
  return sameStrip(power) ? `Both feeds on ${strips[power.a]}` : 'Runs on two power strips';
};

type FeedFieldProps = {
  label: string;
  outlet: string | null;
  taken: string | null;
  hint: string;
  warn?: boolean;
  invalid?: boolean;
  triggerRef?: RefObject<HTMLButtonElement | null>;
  onPick: (outlet: string) => void;
};

// The message takes the place of the hint, so nothing moves when it comes.
const FeedField = (props: FeedFieldProps) => {
  const { label, outlet, taken, hint, warn, invalid = false, triggerRef, onPick } = props;

  return (
    <Field className="min-w-0" invalid={invalid}>
      <FieldLabel>{label}</FieldLabel>
      <Select onValueChange={(next) => next !== null && onPick(next)} value={outlet}>
        <SelectTrigger className="min-w-0" ref={triggerRef}>
          <SelectValue className="@max-2xs:whitespace-normal" placeholder="Pick an outlet" />
        </SelectTrigger>
        <SelectPopup>
          {outlets.map((name) => (
            <SelectItem disabled={name === taken} key={name} value={name}>
              {name}
            </SelectItem>
          ))}
        </SelectPopup>
      </Select>
      {invalid ? (
        <FieldError match>Pick an outlet for {label.toLowerCase()}</FieldError>
      ) : (
        <FieldDescription className={cn(warn && 'text-warning-foreground')}>
          {hint}
        </FieldDescription>
      )}
    </Field>
  );
};

const start: Power = { second: true, a: now, b: null };

export function Fieldset13() {
  const feedB = useRef<HTMLButtonElement>(null);
  const [power, setPower] = useState(start);
  const [asked, setAsked] = useState(false);
  const { second, a, b } = power;
  const missing = second && b === null;

  const change = (part: Partial<Power>) => {
    setPower({ ...power, ...part });
    setAsked(false);
  };
  const save = () => {
    setAsked(missing);
    if (missing) feedB.current?.focus({ focusVisible: true });
  };

  return (
    <Fieldset className="w-full min-w-0 max-w-2xl">
      <Frame className="@container">
        <FrameHeader className="h-12 flex-row items-center justify-between gap-4 px-4 py-0">
          <FieldsetLegend className="text-sm">Power</FieldsetLegend>
          <p className="text-muted-foreground text-sm">Rack A1, Hall 1</p>
        </FrameHeader>
        <FramePanel className="p-0">
          <Field className="flex-row gap-2.5 px-4 py-3">
            <Checkbox checked={second} onCheckedChange={(next) => change({ second: next })} />
            <div className="flex flex-col gap-1">
              <FieldLabel>Second feed</FieldLabel>
              <FieldDescription>The rack stays on when one feed fails</FieldDescription>
            </div>
          </Field>
          <Collapsible open={second}>
            <CollapsiblePanel>
              <div className="grid grid-cols-2 gap-4 border-t p-4 @max-md:grid-cols-1">
                <FeedField
                  hint={a === now ? 'In use now' : 'Free now'}
                  label="Feed A"
                  onPick={(outlet) => change({ a: outlet })}
                  outlet={a}
                  taken={b}
                />
                <FeedField
                  hint={hintForB(power)}
                  invalid={asked}
                  label="Feed B"
                  onPick={(outlet) => change({ b: outlet })}
                  outlet={b}
                  taken={a}
                  triggerRef={feedB}
                  warn={sameStrip(power)}
                />
              </div>
            </CollapsiblePanel>
          </Collapsible>
        </FramePanel>
        <FrameFooter className="flex items-center gap-2 ps-4 pe-1 pt-2 pb-1 @max-sm:flex-wrap @max-sm:ps-1">
          <p
            aria-live="polite"
            className="flex-1 text-muted-foreground text-sm @max-sm:basis-full @max-sm:px-3 @max-sm:py-1"
          >
            {summaryOf(power)}
          </p>
          <Button className="@max-sm:flex-1" onClick={() => change(start)} variant="ghost">
            Cancel
          </Button>
          <Button className="@max-sm:flex-1" onClick={save}>
            Save power
          </Button>
        </FrameFooter>
      </Frame>
    </Fieldset>
  );
}
