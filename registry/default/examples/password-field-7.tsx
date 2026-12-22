'use client';

import { useState } from 'react';
import { Avatar, AvatarFallback } from '@/registry/default/ui/avatar';
import { Button } from '@/registry/default/ui/button';
import {
  Card,
  CardDescription,
  CardFooter,
  CardPanel,
  CardTitle,
} from '@/registry/default/ui/card';
import { Field, FieldError, FieldLabel } from '@/registry/default/ui/field';
import { Form } from '@/registry/default/ui/form';
import { PasswordField } from '@/registry/default/ui/password-field';

const Person = ({ state }: { state: string }) => (
  <div className="flex flex-col items-center gap-3 pt-2 text-center">
    <Avatar aria-hidden="true" className="[--avatar-size:--spacing(14)]">
      <AvatarFallback className="bg-cobalt-500/12 font-semibold text-cobalt-700 dark:bg-cobalt-400/16 dark:text-cobalt-300">
        VB
      </AvatarFallback>
    </Avatar>
    <div className="flex flex-col gap-0.5">
      <CardTitle>Vasilii Boldurean</CardTitle>
      <CardDescription aria-live="polite">{state}</CardDescription>
    </div>
  </div>
);

export function PasswordField7() {
  const [password, setPassword] = useState('cable');
  const [locked, setLocked] = useState(true);

  const unlock = () => {
    setPassword('');
    setLocked(!locked);
  };

  return (
    <Card className="w-full max-w-82" render={<Form onFormSubmit={unlock} />}>
      <CardPanel className="flex flex-col gap-5">
        <Person state={locked ? 'Locked since 14:20' : 'Unlocked, welcome back'} />
        <Field disabled={!locked} name="password">
          <FieldLabel>Password</FieldLabel>
          <PasswordField onValueChange={setPassword} required value={password} />
          <FieldError>Type your password</FieldError>
        </Field>
      </CardPanel>
      <CardFooter className="*:flex-1">
        <Button type="submit" variant={locked ? 'default' : 'outline'}>
          {locked ? 'Unlock' : 'Lock again'}
        </Button>
      </CardFooter>
    </Card>
  );
}
