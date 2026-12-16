'use client';

import { LockIcon } from 'lucide-react';
import { useState } from 'react';
import { Button } from '@/registry/default/ui/button';
import {
  Card,
  CardDescription,
  CardHeader,
  CardPanel,
  CardTitle,
} from '@/registry/default/ui/card';
import { Field, FieldError, FieldLabel } from '@/registry/default/ui/field';
import { Form } from '@/registry/default/ui/form';
import { Input } from '@/registry/default/ui/input';
import { Separator } from '@/registry/default/ui/separator';

const Or = () => (
  <div className="flex items-center gap-4 text-muted-foreground text-xs leading-4">
    <Separator className="flex-1" />
    or
    <Separator className="flex-1" />
  </div>
);

const EmailForm = ({ onSignIn }: { onSignIn: (email: string) => void }) => (
  <Form className="flex flex-col gap-4" onFormSubmit={({ email }) => onSignIn(String(email))}>
    <Field name="email">
      <FieldLabel>Email</FieldLabel>
      <Input autoComplete="username" defaultValue="vasilii@example.com" required type="email" />
      <FieldError>Type your whole email</FieldError>
    </Field>
    <Field name="password">
      <FieldLabel>Password</FieldLabel>
      <Input autoComplete="current-password" defaultValue="patchcable" required type="password" />
      <FieldError>Type your password</FieldError>
    </Field>
    <Button className="w-full" type="submit">
      Sign in
    </Button>
  </Form>
);

export function Separator8() {
  const [note, setNote] = useState('Orders, stock and racks in one place');

  return (
    <Card className="w-full max-w-82">
      <CardHeader>
        <CardTitle>Sign in</CardTitle>
        <CardDescription aria-live="polite" className="wrap-anywhere">
          {note}
        </CardDescription>
      </CardHeader>
      <CardPanel className="flex flex-col gap-4">
        <Button
          className="w-full"
          icon={<LockIcon aria-hidden="true" />}
          onClick={() => setNote('Signed in with the company account')}
          variant="outline"
        >
          Use company account
        </Button>
        <Or />
        <EmailForm onSignIn={(email) => setNote(`Signed in as ${email}`)} />
      </CardPanel>
    </Card>
  );
}
