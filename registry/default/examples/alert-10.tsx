'use client';

import { TriangleAlertIcon } from 'lucide-react';
import { type FormEvent, type ReactNode, useRef, useState } from 'react';
import { Alert, AlertAction, AlertDescription, AlertTitle } from '@/registry/default/ui/alert';
import { Button } from '@/registry/default/ui/button';
import { Collapsible, CollapsiblePanel } from '@/registry/default/ui/collapsible';
import { Form } from '@/registry/default/ui/form';
import { Frame, FrameHeader, FramePanel, FrameTitle } from '@/registry/default/ui/frame';
import {
  NumberField,
  NumberFieldGroup,
  NumberFieldInput,
} from '@/registry/default/ui/number-field';

const lastStock = 340;

const lastCounts = {
  old: '2 September, Fergal Coffey',
  counting: 'You count now',
  done: 'Today, Vasilii Boldurean',
} as const;

type Step = keyof typeof lastCounts;

const focusField = (field: HTMLInputElement | null) => field?.focus();

const OldCount = ({ onCount }: { onCount: () => void }) => (
  <Alert variant="warning">
    <TriangleAlertIcon aria-hidden="true" />
    <AlertTitle>The last count is 104 days old</AlertTitle>
    <AlertDescription>
      We used 268 since then. The shelf may hold more or less than {lastStock}.
    </AlertDescription>
    <AlertAction>
      <Button onClick={onCount} size="sm" variant="outline">
        Count now
      </Button>
    </AlertAction>
  </Alert>
);

type CountProps = { stock: number; onSave: (stock: number) => void };

const CountField = ({ stock, onSave }: CountProps) => {
  const [count, setCount] = useState<number | null>(stock);

  const save = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    onSave(count ?? stock);
  };

  return (
    <Form className="-my-1 flex w-auto flex-row gap-1.5" onSubmit={save}>
      <NumberField
        className="w-16"
        max={9999}
        min={0}
        onValueChange={setCount}
        size="sm"
        value={count}
      >
        <NumberFieldGroup>
          <NumberFieldInput
            aria-label="Cables on the shelf"
            className="text-end"
            ref={focusField}
          />
        </NumberFieldGroup>
      </NumberField>
      <Button size="sm" type="submit">
        Save
      </Button>
    </Form>
  );
};

const Fact = ({ name, children }: { name: string; children: ReactNode }) => (
  <div className="flex items-center justify-between gap-4 border-t px-4 py-2.5 first:border-t-0">
    <dt className="text-muted-foreground">{name}</dt>
    <dd className="text-end tabular-nums">{children}</dd>
  </div>
);

export function Alert10() {
  const [step, setStep] = useState<Step>('old');
  const [stock, setStock] = useState(lastStock);
  const titleBar = useRef<HTMLDivElement>(null);

  const save = (count: number) => {
    setStock(count);
    setStep('done');
    titleBar.current?.focus();
  };

  return (
    <div className="w-full max-w-md">
      <Collapsible open={step === 'old'}>
        <CollapsiblePanel>
          <div className="pb-3">
            <OldCount onCount={() => setStep('counting')} />
          </div>
        </CollapsiblePanel>
      </Collapsible>
      <Frame>
        <FrameHeader
          className="h-12 flex-row items-center justify-between px-4 py-0 outline-none"
          ref={titleBar}
          tabIndex={-1}
        >
          <FrameTitle>Patch cable, 3 m</FrameTitle>
          <p className="text-muted-foreground text-sm">PC-204</p>
        </FrameHeader>
        <FramePanel className="p-0">
          <dl aria-live="polite" className="text-sm">
            <Fact name="In stock">
              {step === 'counting' ? (
                <CountField onSave={save} stock={stock} />
              ) : (
                <span className="font-semibold">{stock.toLocaleString('en')}</span>
              )}
            </Fact>
            <Fact name="Shelf">B4, Dublin</Fact>
            <Fact name="Last count">{lastCounts[step]}</Fact>
          </dl>
        </FramePanel>
      </Frame>
    </div>
  );
}
