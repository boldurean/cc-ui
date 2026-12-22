'use client';

import { CircleAlertIcon, CircleCheckIcon, InfoIcon } from 'lucide-react';
import { useEffect, useState } from 'react';
import { Button } from '@/registry/default/ui/button';
import { Card, CardFooter, CardHeader, CardPanel, CardTitle } from '@/registry/default/ui/card';
import { Field, FieldError, FieldLabel } from '@/registry/default/ui/field';
import { Form } from '@/registry/default/ui/form';
import { Input } from '@/registry/default/ui/input';
import { PasswordField } from '@/registry/default/ui/password-field';
import { Spinner } from '@/registry/default/ui/spinner';

const testMs = 1500;

const firstDraft = {
  server: 'mail.example.com',
  user: 'alerts@example.com',
  password: 'signal lamp 14',
};

type Draft = typeof firstDraft;

const answers = {
  idle: {
    words: 'Not tested yet',
    color: 'text-muted-foreground',
    icon: <InfoIcon aria-hidden="true" className="size-4" />,
  },
  empty: {
    words: 'Fill in all three first',
    color: 'text-destructive-foreground',
    icon: <CircleAlertIcon aria-hidden="true" className="size-4" />,
  },
  testing: {
    words: 'Testing the connection',
    color: 'text-muted-foreground',
    icon: <Spinner aria-hidden="true" />,
  },
  connected: {
    words: 'Connected',
    color: 'text-success-foreground',
    icon: <CircleCheckIcon aria-hidden="true" className="size-4" />,
  },
};

type Answer = keyof typeof answers;

const AnswerLine = ({ answer }: { answer: Answer }) => {
  const { words, color, icon } = answers[answer];

  return (
    <div className={`flex h-5 items-center gap-2 text-sm ${color}`}>
      <span className="grid size-4 shrink-0 place-items-center">{icon}</span>
      <p aria-live="polite">{words}</p>
    </div>
  );
};

type FieldsProps = { draft: Draft; onChange: (part: Partial<Draft>) => void };

// These are the words of the server, not of the person, so no password manager fills them in.
const ServerFields = ({ draft, onChange }: FieldsProps) => (
  <>
    <Field name="server">
      <FieldLabel>Server</FieldLabel>
      <Input
        autoCapitalize="none"
        autoComplete="off"
        onValueChange={(server) => onChange({ server })}
        required
        spellCheck={false}
        value={draft.server}
      />
      <FieldError>Type the address of the server</FieldError>
    </Field>
    <Field name="user">
      <FieldLabel>User name</FieldLabel>
      <Input
        autoCapitalize="none"
        autoComplete="off"
        onValueChange={(user) => onChange({ user })}
        required
        spellCheck={false}
        value={draft.user}
      />
      <FieldError>Type the user name</FieldError>
    </Field>
    <Field name="password">
      <FieldLabel>Password</FieldLabel>
      <PasswordField
        autoComplete="off"
        onValueChange={(password) => onChange({ password })}
        required
        value={draft.password}
      />
      <FieldError>Type the password</FieldError>
    </Field>
  </>
);

export function PasswordField14() {
  const [draft, setDraft] = useState(firstDraft);
  const [answer, setAnswer] = useState<Answer>('connected');
  const [saved, setSaved] = useState(false);

  useEffect(() => {
    if (answer !== 'testing') return undefined;
    const timer = window.setTimeout(() => setAnswer('connected'), testMs);
    return () => window.clearTimeout(timer);
  }, [answer]);

  const change = (part: Partial<Draft>) => {
    setDraft({ ...draft, ...part });
    setAnswer('idle');
    setSaved(false);
  };

  const test = () => setAnswer(Object.values(draft).includes('') ? 'empty' : 'testing');

  return (
    <Card className="w-full max-w-82" render={<Form onFormSubmit={() => setSaved(true)} />}>
      <CardHeader>
        <CardTitle>Mail server for alerts</CardTitle>
      </CardHeader>
      <CardPanel className="flex flex-col gap-4">
        <ServerFields draft={draft} onChange={change} />
        <AnswerLine answer={answer} />
      </CardPanel>
      <CardFooter className="*:flex-1">
        <Button onClick={test} type="button" variant="outline">
          Test connection
        </Button>
        <Button type="submit">
          <span aria-live="polite">{saved ? 'Saved' : 'Save'}</span>
        </Button>
      </CardFooter>
    </Card>
  );
}
