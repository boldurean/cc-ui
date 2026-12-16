'use client';

import { CheckIcon, CopyIcon } from 'lucide-react';
import { useState } from 'react';
import { Button } from '@/registry/default/ui/button';
import {
  Card,
  CardDescription,
  CardFooter,
  CardHeader,
  CardPanel,
  CardTitle,
} from '@/registry/default/ui/card';
import { Field, FieldDescription, FieldLabel } from '@/registry/default/ui/field';
import { InputGroup, InputGroupAddon, InputGroupInput } from '@/registry/default/ui/input-group';

const userName = 'floor3-desk12';
// Three plain words are easy to read out. In a real app they come from the server.
const firstWords = ['copper', 'window', 'seven'].join(' ');

const CopyButton = ({ name, text }: { name: string; text: string }) => {
  const [copied, setCopied] = useState(false);

  const copy = () => {
    navigator.clipboard.writeText(text);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <Button aria-live="polite" onClick={copy} size="xs" variant="ghost">
      {copied ? (
        <CheckIcon aria-hidden="true" className="text-success-foreground" />
      ) : (
        <CopyIcon aria-hidden="true" />
      )}
      <span>
        {copied ? 'Copied' : 'Copy'}
        <span className="sr-only"> {name}</span>
      </span>
    </Button>
  );
};

const UserNameField = () => (
  <Field>
    <FieldLabel>User name</FieldLabel>
    <InputGroup>
      <InputGroupInput autoComplete="off" readOnly spellCheck={false} value={userName} />
      <InputGroupAddon align="inline-end">
        <CopyButton name="user name" text={userName} />
      </InputGroupAddon>
    </InputGroup>
  </Field>
);

const PasswordField = () => {
  const [shown, setShown] = useState(false);

  return (
    <Field>
      <div className="flex w-full items-center justify-between gap-4">
        <FieldLabel>First password</FieldLabel>
        {/* The field keeps room for one button, so this one stands next to the label. */}
        <Button
          className="h-auto px-0 font-normal text-muted-foreground leading-4 sm:h-auto"
          onClick={() => setShown(!shown)}
          variant="link"
        >
          <span>
            {shown ? 'Hide' : 'Show'}
            <span className="sr-only"> first password</span>
          </span>
        </Button>
      </div>
      <InputGroup>
        <InputGroupInput
          autoComplete="new-password"
          readOnly
          spellCheck={false}
          type={shown ? 'text' : 'password'}
          value={firstWords}
        />
        <InputGroupAddon align="inline-end">
          <CopyButton name="first password" text={firstWords} />
        </InputGroupAddon>
      </InputGroup>
      <FieldDescription>Works once. The next sign-in asks for a new one.</FieldDescription>
    </Field>
  );
};

export function InputGroup25() {
  const [handedOver, setHandedOver] = useState(false);

  return (
    <Card className="@container w-full max-w-md">
      <CardHeader>
        <CardTitle>Laptop for a new starter</CardTitle>
        <CardDescription>Laptop, 14 inch · LT-140</CardDescription>
      </CardHeader>
      <CardPanel className="flex flex-col gap-4">
        <UserNameField />
        <PasswordField />
      </CardPanel>
      <CardFooter className="@max-xs:flex-col @max-xs:items-stretch">
        <CardDescription aria-live="polite" className="@max-xs:py-1">
          {handedOver ? 'Handed over today' : 'Floor 3, desk 12'}
        </CardDescription>
        <Button
          onClick={() => setHandedOver(!handedOver)}
          variant={handedOver ? 'outline' : 'default'}
        >
          {handedOver ? 'Undo' : 'Mark as handed over'}
        </Button>
      </CardFooter>
    </Card>
  );
}
