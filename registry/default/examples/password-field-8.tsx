'use client';

import { InfoIcon, ServerIcon } from 'lucide-react';
import { type KeyboardEvent, useState } from 'react';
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

const DeviceHeader = ({ opened }: { opened: boolean }) => (
  <CardHeader className="flex items-center gap-3">
    <span className="grid size-10 shrink-0 place-items-center rounded-lg bg-muted">
      <ServerIcon aria-hidden="true" className="size-5 text-muted-foreground" />
    </span>
    <div>
      <CardTitle>Open the console</CardTitle>
      <CardDescription aria-live="polite">
        {opened ? 'The console is open' : 'Rack server, 2U in rack A1'}
      </CardDescription>
    </div>
  </CardHeader>
);

// The line keeps its height, so the card stays as tall when the hint goes away.
const HintLine = ({ capsLock }: { capsLock: boolean }) => (
  <div aria-live="polite" className="min-h-4">
    <FieldError>Type the password</FieldError>
    {capsLock && (
      <FieldDescription className="flex items-center gap-1.5 data-invalid:hidden">
        <InfoIcon aria-hidden="true" className="size-3.5 shrink-0" />
        Caps Lock is on
      </FieldDescription>
    )}
  </div>
);

export function PasswordField8() {
  // On at first, so the hint is in view. The first key says how it really is.
  const [capsLock, setCapsLock] = useState(true);
  const [opened, setOpened] = useState(false);

  const readCapsLock = (event: KeyboardEvent<HTMLInputElement>) =>
    setCapsLock(event.getModifierState('CapsLock'));

  return (
    <Card className="w-full max-w-82" render={<Form onFormSubmit={() => setOpened(true)} />}>
      <DeviceHeader opened={opened} />
      <CardPanel className="flex flex-col gap-4">
        <Field name="user">
          <FieldLabel>User name</FieldLabel>
          <Input autoCapitalize="none" autoComplete="username" defaultValue="admin" required />
          <FieldError>Type a user name</FieldError>
        </Field>
        <Field name="password">
          <FieldLabel>Password</FieldLabel>
          <PasswordField
            defaultValue="RACK A1"
            onKeyDown={readCapsLock}
            onKeyUp={readCapsLock}
            onValueChange={() => setOpened(false)}
            required
          />
          <HintLine capsLock={capsLock} />
        </Field>
      </CardPanel>
      <CardFooter className="*:flex-1">
        <Button onClick={() => setOpened(false)} type="button" variant="outline">
          Cancel
        </Button>
        <Button type="submit">Open console</Button>
      </CardFooter>
    </Card>
  );
}
