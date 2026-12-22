'use client';

import { useState } from 'react';
import { Button } from '@/registry/default/ui/button';
import { Card, CardFooter, CardHeader, CardPanel, CardTitle } from '@/registry/default/ui/card';
import { Checkbox } from '@/registry/default/ui/checkbox';
import { Field, FieldError, FieldLabel } from '@/registry/default/ui/field';
import { Form } from '@/registry/default/ui/form';
import { Input } from '@/registry/default/ui/input';
import { PasswordField } from '@/registry/default/ui/password-field';

export function PasswordField6() {
  const [signedIn, setSignedIn] = useState(false);
  const change = () => setSignedIn(false);

  return (
    <Card
      className="@container w-full max-w-82"
      render={<Form onFormSubmit={() => setSignedIn(true)} />}
    >
      <CardHeader>
        <CardTitle>Sign in</CardTitle>
      </CardHeader>
      <CardPanel className="flex flex-col gap-4">
        <Field name="email">
          <FieldLabel>Email</FieldLabel>
          <Input
            autoComplete="username"
            defaultValue="vasilii@example.com"
            onValueChange={change}
            required
            type="email"
          />
          <FieldError>Type your whole email</FieldError>
        </Field>
        <Field name="password">
          <FieldLabel>Password</FieldLabel>
          <PasswordField defaultValue="silver cable" onValueChange={change} required />
          <FieldError>Type your password</FieldError>
        </Field>
        <Field name="keep">
          <FieldLabel className="font-normal">
            <Checkbox defaultChecked />
            Keep me signed in
          </FieldLabel>
        </Field>
      </CardPanel>
      <CardFooter className="@max-2xs:flex-col @max-2xs:items-stretch">
        <Button className="me-auto @max-2xs:me-0" type="button" variant="link">
          Forgot the password?
        </Button>
        <Button className="min-w-24" type="submit">
          <span aria-live="polite">{signedIn ? 'Signed in' : 'Sign in'}</span>
        </Button>
      </CardFooter>
    </Card>
  );
}
