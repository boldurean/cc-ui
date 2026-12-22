'use client';

import { useState } from 'react';
import { Button } from '@/registry/default/ui/button';
import { Card, CardFooter, CardHeader, CardPanel, CardTitle } from '@/registry/default/ui/card';
import { Field, FieldDescription, FieldError, FieldLabel } from '@/registry/default/ui/field';
import { Form } from '@/registry/default/ui/form';
import { Meter, MeterIndicator, MeterTrack } from '@/registry/default/ui/meter';
import { PasswordField } from '@/registry/default/ui/password-field';

const minLength = 12;
const rule = `${minLength} characters or more, with a number.`;

const problemOf = (password: string) => {
  if (password.length < minLength) return `Too short, ${minLength} characters or more.`;
  return /\d/.test(password) ? null : 'A number is missing.';
};

const followsRule = (password: string) => problemOf(password) === null;

// The first level that fits counts, so the best one comes first.
const levels = [
  {
    word: 'Strong',
    share: 100,
    color: 'bg-success',
    fits: (password: string) => followsRule(password) && password.length >= 16,
  },
  { word: 'Good', share: 66, color: 'bg-success', fits: followsRule },
  { word: 'Weak', share: 33, color: 'bg-warning', fits: (password: string) => password !== '' },
];

const noLevel = { word: 'Empty', share: 0, color: 'bg-warning' };

const levelOf = (password: string) => levels.find(({ fits }) => fits(password)) ?? noLevel;

const Strength = ({ password }: { password: string }) => {
  const { word, share, color } = levelOf(password);

  return (
    <div className="flex w-full items-center gap-3">
      <Meter
        aria-label="How good the password is"
        className="flex-1"
        getAriaValueText={() => word}
        value={share}
      >
        <MeterTrack className="h-1.5 rounded-full">
          <MeterIndicator className={`rounded-full ${color}`} />
        </MeterTrack>
      </Meter>
      <p aria-live="polite" className="h-5 w-12 text-right font-medium text-sm">
        {word}
      </p>
    </div>
  );
};

type NewPasswordProps = { password: string; onChange: (password: string) => void };

const NewPassword = ({ password, onChange }: NewPasswordProps) => (
  <div className="flex flex-col gap-2.5">
    <Field name="new" validate={(value) => problemOf(String(value))}>
      <FieldLabel>New password</FieldLabel>
      <PasswordField
        autoComplete="new-password"
        defaultRevealed
        onValueChange={onChange}
        value={password}
      />
      <div aria-live="polite">
        <FieldDescription className="data-invalid:hidden">{rule}</FieldDescription>
        <FieldError />
      </div>
    </Field>
    <Strength password={password} />
  </div>
);

export function PasswordField10() {
  const [password, setPassword] = useState('copper window 7');
  const [changed, setChanged] = useState(false);

  const change = (next: string) => {
    setPassword(next);
    setChanged(false);
  };

  return (
    <Card className="w-full max-w-82" render={<Form onFormSubmit={() => setChanged(true)} />}>
      <CardHeader>
        <CardTitle>Change the password</CardTitle>
      </CardHeader>
      <CardPanel className="flex flex-col gap-4">
        <Field name="current">
          <FieldLabel>Current password</FieldLabel>
          <PasswordField defaultValue="silver cable" required />
          <FieldError>Type the password you have now</FieldError>
        </Field>
        <NewPassword onChange={change} password={password} />
      </CardPanel>
      <CardFooter className="*:flex-1">
        <Button onClick={() => setChanged(false)} type="button" variant="outline">
          Cancel
        </Button>
        <Button type="submit">
          <span aria-live="polite">{changed ? 'Changed' : 'Change'}</span>
        </Button>
      </CardFooter>
    </Card>
  );
}
