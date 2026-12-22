'use client';

import { useState } from 'react';
import { Button } from '@/registry/default/ui/button';
import { Card, CardFooter, CardHeader, CardPanel, CardTitle } from '@/registry/default/ui/card';
import { Field, FieldDescription, FieldError, FieldLabel } from '@/registry/default/ui/field';
import { Form } from '@/registry/default/ui/form';
import { Input } from '@/registry/default/ui/input';
import { PasswordField } from '@/registry/default/ui/password-field';

const email = 'purchasing@example.com';
const rightPassword = 'rack and rail 7';

type Answer = 'open' | 'wrong' | 'right';

const triesLeft = (tries: number) => `${tries} ${tries === 1 ? 'try' : 'tries'} left.`;

const problemOf = (tries: number) =>
  tries === 0
    ? 'Locked for 10 minutes. A link by email still works.'
    : `Email and password don’t match. ${triesLeft(tries)}`;

const AnswerLine = ({ answer, tries }: { answer: Answer; tries: number }) => {
  if (answer === 'wrong') return <FieldError match>{problemOf(tries)}</FieldError>;
  if (answer === 'right')
    return (
      <FieldDescription className="text-success-foreground">You are signed in.</FieldDescription>
    );
  return (
    <>
      <FieldDescription className="data-invalid:hidden">{triesLeft(tries)}</FieldDescription>
      <FieldError>Type your password</FieldError>
    </>
  );
};

export function PasswordField9() {
  const [password, setPassword] = useState('rack rail');
  const [answer, setAnswer] = useState<Answer>('wrong');
  const [tries, setTries] = useState(2);
  const [linkSent, setLinkSent] = useState(false);
  const locked = tries === 0;

  const change = (next: string) => {
    setPassword(next);
    setAnswer('open');
  };

  const check = () => {
    if (password === rightPassword) return setAnswer('right');
    setTries(tries - 1);
    return setAnswer('wrong');
  };

  return (
    <Card className="w-full max-w-82" render={<Form onFormSubmit={check} />}>
      <CardHeader>
        <CardTitle>Sign in to the parts shop</CardTitle>
      </CardHeader>
      <CardPanel className="flex flex-col gap-4">
        <Field name="email">
          <FieldLabel>Email</FieldLabel>
          <Input autoComplete="username" defaultValue={email} required type="email" />
          <FieldError>Type your whole email</FieldError>
        </Field>
        <Field disabled={locked} invalid={answer === 'wrong'} name="password">
          <FieldLabel>Password</FieldLabel>
          <PasswordField onValueChange={change} required value={password} />
          <div aria-live="polite">
            <AnswerLine answer={answer} tries={tries} />
          </div>
        </Field>
        <p aria-live="polite" className="text-muted-foreground text-sm">
          {linkSent ? `We sent a link to ${email}` : 'Can’t remember it? Get a link by email.'}
        </p>
      </CardPanel>
      <CardFooter className="*:flex-1">
        <Button onClick={() => setLinkSent(true)} type="button" variant="outline">
          Send a link
        </Button>
        <Button disabled={locked} type="submit">
          Try again
        </Button>
      </CardFooter>
    </Card>
  );
}
