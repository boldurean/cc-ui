'use client';

import { useState } from 'react';
import { Avatar, AvatarFallback } from '@/registry/default/ui/avatar';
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
import { Input } from '@/registry/default/ui/input';
import { PasswordField } from '@/registry/default/ui/password-field';

const minLength = 12;

const problemOf = (password: string) => {
  if (password.length < minLength) return `Too short, ${minLength} characters or more.`;
  return /\d/.test(password) ? null : 'A number is missing.';
};

const Invitation = () => (
  <CardHeader className="flex items-center gap-3">
    <Avatar aria-hidden="true" className="[--avatar-size:--spacing(10)]">
      <AvatarFallback className="bg-cobalt-500/12 font-semibold text-cobalt-700 dark:bg-cobalt-400/16 dark:text-cobalt-300">
        VB
      </AvatarFallback>
    </Avatar>
    <div>
      <CardTitle>Join the Dublin team</CardTitle>
      <CardDescription>Vasilii Boldurean invited you</CardDescription>
    </div>
  </CardHeader>
);

export function PasswordField12() {
  const [created, setCreated] = useState(false);

  return (
    <Card className="w-full max-w-82" render={<Form onFormSubmit={() => setCreated(true)} />}>
      <Invitation />
      <CardPanel className="flex flex-col gap-4">
        <Field name="email">
          <FieldLabel>Email</FieldLabel>
          <Input autoComplete="username" readOnly type="email" value="anthony@example.com" />
        </Field>
        <Field name="password" validate={(value) => problemOf(String(value))}>
          <FieldLabel>New password</FieldLabel>
          <PasswordField
            autoComplete="new-password"
            defaultRevealed
            defaultValue="green ladder 4"
            onValueChange={() => setCreated(false)}
          />
          <div aria-live="polite">
            <FieldDescription className="data-invalid:hidden">
              {minLength} characters or more, with a number.
            </FieldDescription>
            <FieldError />
          </div>
        </Field>
      </CardPanel>
      <CardFooter className="*:flex-1">
        <Button type="submit">
          <span aria-live="polite">{created ? 'Account created' : 'Create account'}</span>
        </Button>
      </CardFooter>
    </Card>
  );
}
