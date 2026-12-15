'use client';

import { EyeIcon, EyeOffIcon } from 'lucide-react';
import { type FormEvent, useState } from 'react';
import { Button } from '@/registry/default/ui/button';
import { Checkbox } from '@/registry/default/ui/checkbox';
import { Field, FieldError, FieldLabel } from '@/registry/default/ui/field';
import { Form } from '@/registry/default/ui/form';
import { InputGroup, InputGroupAddon, InputGroupInput } from '@/registry/default/ui/input-group';
import { Input } from '@/registry/default/ui/input';

const PasswordField = () => {
  const [shown, setShown] = useState(false);

  return (
    <Field name="password">
      <div className="flex w-full items-center justify-between gap-4">
        <FieldLabel>Password</FieldLabel>
        <Button
          className="h-auto px-0 font-normal text-muted-foreground leading-4 sm:h-auto"
          type="button"
          variant="link"
        >
          Forgot it?
        </Button>
      </div>
      <InputGroup>
        <InputGroupInput
          autoComplete="current-password"
          defaultValue="patchcable"
          required
          type={shown ? 'text' : 'password'}
        />
        <InputGroupAddon align="inline-end">
          <Button
            aria-label={shown ? 'Hide password' : 'Show password'}
            onClick={() => setShown(!shown)}
            size="icon-xs"
            type="button"
            variant="ghost"
          >
            {shown ? <EyeOffIcon aria-hidden="true" /> : <EyeIcon aria-hidden="true" />}
          </Button>
        </InputGroupAddon>
      </InputGroup>
      <FieldError>Type your password</FieldError>
    </Field>
  );
};

export function Form3() {
  const [keep, setKeep] = useState(true);
  const [answer, setAnswer] = useState('No account yet? Ask your site lead');

  const signIn = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setAnswer(keep ? 'You are signed in for a week' : 'You are signed in for today');
  };

  return (
    <Form className="flex w-full max-w-md flex-col gap-5" onSubmit={signIn}>
      <p className="font-bold font-heading text-xl leading-6">Sign in</p>
      <Field name="email">
        <FieldLabel>Email</FieldLabel>
        <Input autoComplete="username" defaultValue="vasilii@example.com" required type="email" />
        <FieldError>Type your whole email</FieldError>
      </Field>
      <PasswordField />
      <Field name="keep">
        <FieldLabel className="font-normal">
          <Checkbox checked={keep} onCheckedChange={setKeep} />
          Keep me signed in for a week
        </FieldLabel>
      </Field>
      <Button type="submit">Sign in</Button>
      <p aria-live="polite" className="text-center text-muted-foreground text-sm">
        {answer}
      </p>
    </Form>
  );
}
