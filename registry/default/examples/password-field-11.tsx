'use client';

import { CheckIcon, CopyIcon, RefreshCwIcon } from 'lucide-react';
import { useEffect, useState } from 'react';
import { Button } from '@/registry/default/ui/button';
import {
  Card,
  CardDescription,
  CardFooter,
  CardHeader,
  CardPanel,
  CardTitle,
} from '@/registry/default/ui/card';
import { Field, FieldDescription, FieldError, FieldLabel } from '@/registry/default/ui/field';
import { Form } from '@/registry/default/ui/form';
import { PasswordField } from '@/registry/default/ui/password-field';

// A real app makes up a new one each time. Here the next of four comes.
const madeUp = [
  'river-lamp-47-cedar',
  'amber-rope-18-violin',
  'cloud-spoon-63-maple',
  'paper-boat-29-copper',
];

const firstMadeUp = 'river-lamp-47-cedar';
const minLength = 12;
const rule = `${minLength} characters or more, with a number.`;

const problemOf = (password: string) => {
  if (password.length < minLength) return `Too short, ${minLength} characters or more.`;
  return /\d/.test(password) ? null : 'A number is missing.';
};

const nextAfter = (password: string) =>
  madeUp.at((madeUp.indexOf(password) + 1) % madeUp.length) ?? firstMadeUp;

const notes = { made: 'Made just now', typed: 'Not saved yet', saved: 'Saved' };

const CopyButton = ({ password }: { password: string }) => {
  const [copied, setCopied] = useState('');
  const isCopied = copied !== '' && copied === password;

  useEffect(() => {
    if (copied === '') return undefined;
    const timer = window.setTimeout(() => setCopied(''), 2000);
    return () => window.clearTimeout(timer);
  }, [copied]);

  const copy = async () => {
    await navigator.clipboard.writeText(password);
    setCopied(password);
  };

  return (
    <Button
      className="flex-1"
      icon={isCopied ? <CheckIcon aria-hidden="true" /> : <CopyIcon aria-hidden="true" />}
      onClick={copy}
      type="button"
      variant="outline"
    >
      <span aria-live="polite">{isCopied ? 'Copied' : 'Copy'}</span>
    </Button>
  );
};

export function PasswordField11() {
  const [password, setPassword] = useState(firstMadeUp);
  const [revealed, setRevealed] = useState(true);
  const [note, setNote] = useState<keyof typeof notes>('made');

  const type = (next: string) => {
    setPassword(next);
    setNote('typed');
  };

  const makeUp = () => {
    setPassword(nextAfter(password));
    setRevealed(true);
    setNote('made');
  };

  return (
    <Card className="w-full max-w-82" render={<Form onFormSubmit={() => setNote('saved')} />}>
      <CardHeader>
        <CardTitle>Password for the firewall</CardTitle>
        <CardDescription>FW-100, server room in Dublin</CardDescription>
      </CardHeader>
      <CardPanel className="flex flex-col gap-4">
        <Field name="password" validate={(value) => problemOf(String(value))}>
          <FieldLabel>New password</FieldLabel>
          <PasswordField
            autoComplete="new-password"
            onRevealedChange={setRevealed}
            onValueChange={type}
            revealed={revealed}
            value={password}
          />
          <div aria-live="polite">
            <FieldDescription className="data-invalid:hidden">{rule}</FieldDescription>
            <FieldError />
          </div>
        </Field>
        <div className="flex flex-wrap gap-2">
          <Button
            className="flex-1"
            icon={<RefreshCwIcon aria-hidden="true" />}
            onClick={makeUp}
            type="button"
            variant="outline"
          >
            Make one up
          </Button>
          <CopyButton password={password} />
        </div>
      </CardPanel>
      <CardFooter>
        <CardDescription aria-live="polite">{notes[note]}</CardDescription>
        <Button type="submit">Save</Button>
      </CardFooter>
    </Card>
  );
}
