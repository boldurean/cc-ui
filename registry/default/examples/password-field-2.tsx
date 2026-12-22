'use client';

import { CheckIcon } from 'lucide-react';
import { useState } from 'react';
import { Field, FieldLabel } from '@/registry/default/ui/field';
import { PasswordField } from '@/registry/default/ui/password-field';

const rules = [
  { name: '12 characters or more', test: (text: string) => text.length >= 12 },
  { name: 'A number', test: (text: string) => /\d/.test(text) },
  { name: 'Not your name', test: (text: string) => text !== '' && !/fergal/i.test(text) },
];

const Rule = ({ name, isDone }: { name: string; isDone: boolean }) => (
  <li className={`flex items-center gap-2 text-sm ${isDone ? 'text-muted-foreground' : ''}`}>
    <span
      aria-hidden="true"
      className={`flex size-4 shrink-0 items-center justify-center rounded-full border transition-colors ${isDone ? 'border-success bg-success text-white' : 'border-input'}`}
    >
      {isDone && <CheckIcon className="size-2.5" strokeWidth={4} />}
    </span>
    {name}
    <span className="sr-only">{isDone ? 'Done' : 'Not yet'}</span>
  </li>
);

export function PasswordField2() {
  const [password, setPassword] = useState('winter laptop');

  return (
    <div className="flex w-full flex-col gap-4">
      <Field>
        <FieldLabel>New password for Fergal</FieldLabel>
        <PasswordField
          autoComplete="new-password"
          defaultRevealed
          onValueChange={setPassword}
          value={password}
        />
      </Field>
      <ul aria-label="What the password needs" className="flex flex-col gap-2">
        {rules.map(({ name, test }) => (
          <Rule isDone={test(password)} key={name} name={name} />
        ))}
      </ul>
    </div>
  );
}
