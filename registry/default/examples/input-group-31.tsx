'use client';

import { CheckIcon, XIcon } from 'lucide-react';
import { type FormEvent, type RefObject, useRef, useState } from 'react';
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
import {
  InputGroup,
  InputGroupAddon,
  InputGroupInput,
  InputGroupText,
} from '@/registry/default/ui/input-group';

const network = '10.20.4.';
const lastInUse = 17;
const lastNumber = 254;

// People may paste the whole address, the field keeps only its last number.
const readNumber = (text: string) =>
  text.trim().replace(network, '').replace(/\D/g, '').slice(0, 3);

const isAddress = (number: string) => Number(number) >= 1 && Number(number) <= lastNumber;

const nameProblem = (name: string) =>
  /^[a-z0-9]([a-z0-9-]*[a-z0-9])?$/.test(name) ? null : 'Type a name such as switch-a1';

const addressProblem = (number: string) => {
  if (!isAddress(number)) return `Type a number from 1 to ${lastNumber}`;
  return Number(number) > lastInUse ? null : `${network}${number} is in use. Try ${lastInUse + 1}.`;
};

const Message = ({ problem, note }: { problem: string | null; note: string }) => (
  <div aria-live="polite">
    {problem === null ? (
      <FieldDescription>{note}</FieldDescription>
    ) : (
      <FieldError match>{problem}</FieldError>
    )}
  </div>
);

type FieldProps = {
  field: RefObject<HTMLInputElement | null>;
  value: string;
  problem: string | null;
  onChange: (value: string) => void;
  onLeave: () => void;
};

const codeProps = {
  autoCapitalize: 'off',
  autoComplete: 'off',
  autoCorrect: 'off',
  spellCheck: false,
};

const NameField = ({ field, value, problem, onChange, onLeave }: FieldProps) => (
  <Field invalid={problem !== null}>
    <FieldLabel>Name</FieldLabel>
    <InputGroup>
      <InputGroupInput
        {...codeProps}
        onBlur={onLeave}
        onValueChange={(next) => onChange(next.toLowerCase().replace(/[^a-z0-9-]/g, ''))}
        ref={field}
        value={value}
      />
      <InputGroupAddon align="inline-end">
        <InputGroupText>
          <span>
            .dublin<span className="@max-2xs:hidden">.example.com</span>
          </span>
        </InputGroupText>
      </InputGroupAddon>
    </InputGroup>
    <Message note="Small letters, numbers and hyphens" problem={problem} />
  </Field>
);

const AddressState = ({ number }: { number: string }) => {
  if (!isAddress(number)) return null;
  const free = Number(number) > lastInUse;

  return (
    <InputGroupText>
      {free ? (
        <CheckIcon aria-hidden="true" className="text-success-foreground" />
      ) : (
        <XIcon aria-hidden="true" />
      )}
      {free ? 'Free' : 'In use'}
    </InputGroupText>
  );
};

const AddressField = ({
  field,
  value,
  problem,
  note,
  onChange,
  onLeave,
}: FieldProps & { note: string }) => (
  <Field invalid={problem !== null}>
    <FieldLabel>Address</FieldLabel>
    <InputGroup>
      <InputGroupInput
        {...codeProps}
        className="*:ps-0.5!"
        inputMode="numeric"
        onBlur={onLeave}
        onValueChange={(next) => onChange(readNumber(next))}
        ref={field}
        value={value}
      />
      <InputGroupAddon>
        <InputGroupText>{network}</InputGroupText>
      </InputGroupAddon>
      <InputGroupAddon align="inline-end" aria-live="polite">
        <AddressState number={value} />
      </InputGroupAddon>
    </InputGroup>
    <Message note={note} problem={problem} />
  </Field>
);

export function InputGroup31() {
  const nameField = useRef<HTMLInputElement>(null);
  const addressField = useRef<HTMLInputElement>(null);
  const [values, setValues] = useState({ name: 'switch-a1', number: '18' });
  const [checked, setChecked] = useState({ name: false, number: false });
  const [connected, setConnected] = useState(false);
  const problems = { name: nameProblem(values.name), number: addressProblem(values.number) };

  // A message goes while people type, and comes back only when they leave the field.
  const change = (part: keyof typeof values, value: string) => {
    setValues({ ...values, [part]: value });
    setChecked({ ...checked, [part]: false });
    setConnected(false);
  };
  const connect = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setChecked({ name: true, number: true });
    setConnected(problems.name === null && problems.number === null);
    const first = [problems.name && nameField, problems.number && addressField].find(Boolean);
    if (first) first.current?.focus();
  };

  return (
    <Card className="@container w-full max-w-md" render={<form noValidate onSubmit={connect} />}>
      <CardHeader>
        <CardTitle>Connect a core switch</CardTitle>
        <CardDescription>Core switch, 48 ports · SW-480</CardDescription>
      </CardHeader>
      <CardPanel className="flex flex-col gap-4">
        <NameField
          field={nameField}
          onChange={(name) => change('name', name)}
          onLeave={() => setChecked({ ...checked, name: true })}
          problem={checked.name ? problems.name : null}
          value={values.name}
        />
        <AddressField
          field={addressField}
          note={
            connected
              ? `Connected as ${values.name}`
              : `The last one in use is ${network}${lastInUse}.`
          }
          onChange={(number) => change('number', number)}
          onLeave={() => setChecked({ ...checked, number: true })}
          problem={checked.number ? problems.number : null}
          value={values.number}
        />
      </CardPanel>
      <CardFooter className="justify-end">
        <CardDescription className="@max-xs:hidden">Hall 1, rack A1</CardDescription>
        <Button variant="ghost">Cancel</Button>
        <Button type="submit">Connect</Button>
      </CardFooter>
    </Card>
  );
}
