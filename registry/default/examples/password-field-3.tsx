'use client';

import { useState } from 'react';
import { Button } from '@/registry/default/ui/button';
import { Field, FieldError, FieldLabel } from '@/registry/default/ui/field';
import { Form } from '@/registry/default/ui/form';
import { Input } from '@/registry/default/ui/input';
import { PasswordField } from '@/registry/default/ui/password-field';

export function PasswordField3() {
  const [isWrong, setIsWrong] = useState(false);

  return (
    <Form className="flex w-full flex-col gap-4" onFormSubmit={() => setIsWrong(true)}>
      <Field name="user">
        <FieldLabel>User name</FieldLabel>
        <Input autoComplete="username" defaultValue="tim.collins" />
      </Field>
      <Field invalid={isWrong} name="password">
        <FieldLabel>Password</FieldLabel>
        <PasswordField onValueChange={() => setIsWrong(false)} required />
        <FieldError match="valueMissing">Enter your password.</FieldError>
        <FieldError match={isWrong}>User name and password don't match.</FieldError>
      </Field>
      <Button type="submit">Sign in</Button>
    </Form>
  );
}
