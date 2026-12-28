'use client';

import { type AnyFieldApi, revalidateLogic, useForm } from '@tanstack/react-form';
import { type FormEvent, useState } from 'react';
import { z } from 'zod';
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
import { focusFirstError } from '@/registry/default/ui/form';
import { Input } from '@/registry/default/ui/input';
import { Spinner } from '@/registry/default/ui/spinner';

const taken: Record<string, string> = { BRS: 'Bristol', CRK: 'Cork', DUB: 'Dublin', LDS: 'Leeds' };

const site = z.object({
  name: z.string().min(1, 'Give the site a name'),
  code: z.string().regex(/^[A-Z]{3}$/, 'Use three letters'),
});

const whoHas = async (code: string) => {
  await new Promise((resolve) => setTimeout(resolve, 900));
  return taken[code];
};

const checkCode = async ({ value }: { value: string }) => {
  const owner = value.length === 3 ? await whoHas(value) : undefined;
  return owner && `${owner} has this code. Try another one`;
};

const errorsOf = ({ state: { meta } }: AnyFieldApi) => (meta.isTouched ? meta.errors : []);

const CodeHint = ({ field }: { field: AnyFieldApi }) => {
  const { errors, isValidating } = field.state.meta;
  const code: string = field.state.value;
  const isAsked = code.length === 3 && errors.length === 0;
  const answer = isValidating ? 'Is it free?' : `${code} is free`;

  return (
    <FieldDescription aria-live="polite" className="flex h-4 items-center gap-2">
      {isAsked && isValidating && <Spinner aria-label="Checking" />}
      {isAsked ? answer : 'Printed on every label'}
    </FieldDescription>
  );
};

export const Forms4 = () => {
  const [added, setAdded] = useState('');
  const form = useForm({
    defaultValues: { name: 'Galway', code: '' },
    validationLogic: revalidateLogic(),
    validators: { onDynamic: site },
    onSubmit: ({ value }) => setAdded(`${value.name} is added`),
  });

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setAdded('');
    const { currentTarget } = event;
    await form.handleSubmit();
    focusFirstError(currentTarget);
  };

  return (
    <Card className="w-full max-w-82" render={<form noValidate onSubmit={handleSubmit} />}>
      <CardHeader>
        <CardTitle>New site</CardTitle>
      </CardHeader>
      <CardPanel className="flex flex-col gap-5">
        <form.Field name="name">
          {(field) => (
            <Field invalid={errorsOf(field).length > 0} name={field.name}>
              <FieldLabel>Name</FieldLabel>
              <Input
                autoComplete="off"
                onValueChange={field.handleChange}
                value={field.state.value}
              />
              <FieldError errors={errorsOf(field)} />
            </Field>
          )}
        </form.Field>
        <form.Field
          name="code"
          validators={{ onChangeAsync: checkCode, onChangeAsyncDebounceMs: 400 }}
        >
          {(field) => (
            <Field invalid={errorsOf(field).length > 0} name={field.name}>
              <FieldLabel>Short code</FieldLabel>
              <Input
                autoComplete="off"
                maxLength={3}
                onValueChange={(code) => field.handleChange(code.toUpperCase())}
                placeholder="e.g. GWY"
                value={field.state.value}
              />
              <CodeHint field={field} />
              <FieldError errors={errorsOf(field)} />
            </Field>
          )}
        </form.Field>
      </CardPanel>
      <CardFooter>
        <CardDescription aria-live="polite">{added}</CardDescription>
        <form.Subscribe selector={({ isSubmitting }) => isSubmitting}>
          {(isSubmitting) => (
            <Button focusableWhenDisabled loading={isSubmitting} type="submit">
              Add site
            </Button>
          )}
        </form.Subscribe>
      </CardFooter>
    </Card>
  );
};
