'use client';

import { FileTextIcon } from 'lucide-react';
import { useState } from 'react';
import { Button } from '@/registry/default/ui/button';
import { Card, CardFooter, CardHeader, CardPanel, CardTitle } from '@/registry/default/ui/card';
import { Field, FieldDescription, FieldError, FieldLabel } from '@/registry/default/ui/field';
import { Form } from '@/registry/default/ui/form';
import { PasswordField } from '@/registry/default/ui/password-field';
import { Switch } from '@/registry/default/ui/switch';

const minLength = 12;

const problemOf = (password: string) => {
  if (password.length < minLength) return `Too short, ${minLength} characters or more.`;
  return /\d/.test(password) ? null : 'A number is missing.';
};

const FileLine = () => (
  <div className="flex items-center gap-2 border-b pb-4 text-sm">
    <FileTextIcon aria-hidden="true" className="size-4 shrink-0 text-muted-foreground" />
    <p className="min-w-0 flex-1 truncate">stock-dublin.zip</p>
    <p className="shrink-0 text-muted-foreground tabular-nums">240 KB</p>
  </div>
);

type FilePasswordProps = { password: string; onChange: (password: string) => void };

const FilePassword = ({ password, onChange }: FilePasswordProps) => (
  <Field name="password" validate={(value) => problemOf(String(value))}>
    <FieldLabel>New password</FieldLabel>
    <PasswordField
      autoComplete="new-password"
      defaultRevealed
      onValueChange={onChange}
      value={password}
    />
    <div aria-live="polite">
      <FieldDescription className="data-invalid:hidden">
        {minLength} characters or more, with a number.
      </FieldDescription>
      <FieldError />
    </div>
  </Field>
);

export function PasswordField13() {
  const [locked, setLocked] = useState(true);
  const [password, setPassword] = useState('quiet harbor 28');
  const [exported, setExported] = useState(false);

  const lock = (next: boolean) => {
    setLocked(next);
    setExported(false);
  };

  const change = (next: string) => {
    setPassword(next);
    setExported(false);
  };

  return (
    <Card className="w-full max-w-82" render={<Form onFormSubmit={() => setExported(true)} />}>
      <CardHeader>
        <CardTitle>Export the stock list</CardTitle>
      </CardHeader>
      <CardPanel className="flex flex-col gap-4">
        <FileLine />
        <Field className="flex-row items-center justify-between gap-3" name="lock">
          <FieldLabel>Lock it with a password</FieldLabel>
          <Switch checked={locked} onCheckedChange={lock} />
        </Field>
        {locked && <FilePassword onChange={change} password={password} />}
      </CardPanel>
      <CardFooter className="*:flex-1">
        <Button onClick={() => setExported(false)} type="button" variant="outline">
          Cancel
        </Button>
        <Button type="submit">
          <span aria-live="polite">{exported ? 'Exported' : 'Export'}</span>
        </Button>
      </CardFooter>
    </Card>
  );
}
