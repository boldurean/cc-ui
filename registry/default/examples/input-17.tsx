'use client';

import { CheckIcon, EyeIcon, EyeOffIcon } from 'lucide-react';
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
import { Field, FieldLabel } from '@/registry/default/ui/field';
import { InputGroup, InputGroupAddon, InputGroupInput } from '@/registry/default/ui/input-group';

const rules = [
  { name: '12 characters or more', test: (text: string) => text.length >= 12 },
  { name: 'A number', test: (text: string) => /\d/.test(text) },
  { name: 'A capital letter', test: (text: string) => /\p{Lu}/u.test(text) },
];

const progress = ['Ready to save', 'One thing to go', 'Two things to go', 'Three things to go'];

const Rule = ({ name, done }: { name: string; done: boolean }) => (
  <li className={`flex items-center gap-2 text-sm ${done ? 'text-muted-foreground' : ''}`}>
    <span
      aria-hidden="true"
      className={`flex size-4 shrink-0 items-center justify-center rounded-full border transition-colors ${done ? 'border-success bg-success text-white' : 'border-input'}`}
    >
      {done && <CheckIcon className="size-2.5" strokeWidth={4} />}
    </span>
    {name}
    <span className="sr-only">{done ? 'Done' : 'Not yet'}</span>
  </li>
);

type PasswordFieldProps = { value: string; onChange: (value: string) => void };

const PasswordField = ({ value, onChange }: PasswordFieldProps) => {
  const [shown, setShown] = useState(false);

  return (
    <Field>
      <FieldLabel>New password</FieldLabel>
      <InputGroup>
        <InputGroupInput
          autoCapitalize="off"
          autoComplete="new-password"
          onValueChange={onChange}
          spellCheck={false}
          type={shown ? 'text' : 'password'}
          value={value}
        />
        <InputGroupAddon align="inline-end">
          <Button
            aria-label={shown ? 'Hide password' : 'Show password'}
            onClick={() => setShown(!shown)}
            size="icon-xs"
            variant="ghost"
          >
            {shown ? <EyeIcon aria-hidden="true" /> : <EyeOffIcon aria-hidden="true" />}
          </Button>
        </InputGroupAddon>
      </InputGroup>
    </Field>
  );
};

export function Input17() {
  const [password, setPassword] = useState('winter laptop 42');
  const left = rules.filter(({ test }) => !test(password)).length;

  return (
    <Card className="w-full max-w-md">
      <CardHeader>
        <CardTitle>Welcome, Fergal</CardTitle>
        <CardDescription>Choose a password and you are in</CardDescription>
      </CardHeader>
      <CardPanel className="flex flex-col gap-4">
        <PasswordField onChange={setPassword} value={password} />
        <ul aria-label="What the password needs" className="flex flex-col gap-2">
          {rules.map(({ name, test }) => (
            <Rule done={test(password)} key={name} name={name} />
          ))}
        </ul>
      </CardPanel>
      <CardFooter>
        <CardDescription aria-live="polite">{progress.at(left)}</CardDescription>
        <Button disabled={left > 0}>Save password</Button>
      </CardFooter>
    </Card>
  );
}
