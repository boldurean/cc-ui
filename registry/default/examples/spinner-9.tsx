'use client';

import { CheckIcon, PlugIcon } from 'lucide-react';
import { type MouseEvent, useEffect, useState } from 'react';
import { Button } from '@/registry/default/ui/button';
import {
  Card,
  CardDescription,
  CardFooter,
  CardHeader,
  CardPanel,
  CardTitle,
} from '@/registry/default/ui/card';
import { Field, FieldError, FieldLabel } from '@/registry/default/ui/field';
import { Form } from '@/registry/default/ui/form';
import { Input } from '@/registry/default/ui/input';
import {
  Select,
  SelectItem,
  SelectPopup,
  SelectTrigger,
  SelectValue,
} from '@/registry/default/ui/select';
import { Spinner } from '@/registry/default/ui/spinner';

const signInKeys = ['Site key, Dublin', 'Site key, Cork', 'My own key'];
const saved = { address: 'sw480.dublin.example.com', port: '22', signIn: 'Site key, Dublin' };
type Connection = typeof saved;

const steps = [
  { until: 4, words: 'Reaching the switch' },
  { until: 6, words: 'Signing in' },
];
const lastSecond = 6;

const stateAt = (seconds: number | null) => {
  if (seconds === null) return { kind: 'idle', words: 'Not tested yet' } as const;
  const step = steps.find(({ until }) => seconds < until);
  return step === undefined
    ? ({ kind: 'connected', words: 'Connected' } as const)
    : ({ kind: 'testing', words: step.words } as const);
};

const marks = {
  idle: <PlugIcon aria-hidden="true" className="size-4 text-muted-foreground" />,
  testing: <Spinner aria-hidden="true" />,
  connected: <CheckIcon aria-hidden="true" className="size-4 text-success-foreground" />,
};

const Answer = ({ seconds }: { seconds: number | null }) => {
  const { kind, words } = stateAt(seconds);

  return (
    <div className="flex h-13 items-center gap-3 rounded-lg bg-muted px-4 text-sm">
      <span className="grid size-4 shrink-0 place-items-center">{marks[kind]}</span>
      <p aria-live="polite" className="min-w-0 flex-1 font-medium">
        {words}
      </p>
      {seconds !== null && <span className="text-muted-foreground tabular-nums">{seconds} s</span>}
    </div>
  );
};

type FieldsProps = { draft: Connection; onChange: (part: Partial<Connection>) => void };

const ConnectionFields = ({ draft, onChange }: FieldsProps) => (
  <>
    <div className="flex gap-3 @max-sm:flex-col @max-sm:gap-4.5">
      <Field className="min-w-0 flex-1" name="address">
        <FieldLabel>Address</FieldLabel>
        <Input
          autoCapitalize="none"
          autoComplete="off"
          onValueChange={(address) => onChange({ address })}
          required
          spellCheck={false}
          value={draft.address}
        />
        <FieldError>Type the address of the switch</FieldError>
      </Field>
      <Field className="w-22 @max-sm:w-full" name="port">
        <FieldLabel>Port</FieldLabel>
        <Input
          autoComplete="off"
          inputMode="numeric"
          onValueChange={(port) => onChange({ port })}
          required
          value={draft.port}
        />
        <FieldError>Type a port</FieldError>
      </Field>
    </div>
    <Field name="signIn">
      <FieldLabel>Sign in with</FieldLabel>
      <Select
        onValueChange={(signIn) => onChange({ signIn: signIn ?? draft.signIn })}
        value={draft.signIn}
      >
        <SelectTrigger>
          <SelectValue />
        </SelectTrigger>
        <SelectPopup>
          {signInKeys.map((name) => (
            <SelectItem key={name} value={name}>
              {name}
            </SelectItem>
          ))}
        </SelectPopup>
      </Select>
    </Field>
  </>
);

export function Spinner9() {
  const [draft, setDraft] = useState(saved);
  const [seconds, setSeconds] = useState<number | null>(2);
  const testing = seconds !== null && seconds < lastSecond;

  useEffect(() => {
    if (seconds === null || seconds >= lastSecond) return undefined;
    const tick = window.setTimeout(() => setSeconds(seconds + 1), 1000);
    return () => window.clearTimeout(tick);
  }, [seconds]);

  // An answer is only true for the values it was tested with.
  const change = (part: Partial<Connection>) => {
    setDraft({ ...draft, ...part });
    setSeconds(null);
  };

  // With a field left empty there is nothing to test, so the form shows which one it is.
  const test = ({ currentTarget }: MouseEvent<HTMLButtonElement>) => {
    if (draft.address === '' || draft.port === '') {
      currentTarget.form?.requestSubmit();
      return;
    }
    setSeconds(0);
  };

  return (
    <Card
      className="@container w-full max-w-md"
      render={<Form onSubmit={(event) => event.preventDefault()} />}
    >
      <CardHeader>
        <CardTitle>Core switch, 48 ports</CardTitle>
        <CardDescription>Rack B4, Dublin</CardDescription>
      </CardHeader>
      <CardPanel className="flex flex-col gap-4.5 pb-7">
        <ConnectionFields draft={draft} onChange={change} />
        <Answer seconds={seconds} />
      </CardPanel>
      <CardFooter className="@max-sm:flex-wrap">
        <Button
          className="me-auto @max-sm:w-full"
          disabled={testing}
          focusableWhenDisabled
          onClick={test}
          variant="ghost"
        >
          Test connection
        </Button>
        <Button className="@max-sm:flex-1" onClick={() => change(saved)} variant="outline">
          Cancel
        </Button>
        <Button className="@max-sm:flex-1" type="submit">
          Save
        </Button>
      </CardFooter>
    </Card>
  );
}
