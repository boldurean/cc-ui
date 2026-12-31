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
import { Checkbox } from '@/registry/default/ui/checkbox';
import { Field, FieldError, FieldLabel } from '@/registry/default/ui/field';
import { focusFirstError } from '@/registry/default/ui/form';
import {
  NumberField,
  NumberFieldDecrement,
  NumberFieldGroup,
  NumberFieldIncrement,
  NumberFieldInput,
} from '@/registry/default/ui/number-field';

const alerts = z.object({
  warnAt: z.number().nullable().pipe(z.number('Write a number of pieces')),
  byEmail: z.boolean(),
  byText: z.boolean(),
});

type Alerts = z.input<typeof alerts>;

const firstAlerts: Alerts = { warnAt: 80, byEmail: true, byText: false };

const channels = [
  { name: 'byEmail', label: 'Send an email' },
  { name: 'byText', label: 'Send a text' },
] as const;

const changeWords = (count: number) => {
  if (count === 0) return 'All saved';
  return `${count} ${count === 1 ? 'change' : 'changes'} not saved`;
};

const errorsOf = ({ state: { meta } }: AnyFieldApi) => (meta.isTouched ? meta.errors : []);

export const Forms3 = () => {
  const [saved, setSaved] = useState(firstAlerts);
  const form = useForm({
    defaultValues: saved,
    validationLogic: revalidateLogic(),
    validators: { onDynamic: alerts },
    onSubmit: ({ value, formApi }) => {
      setSaved(value);
      formApi.reset(value);
    },
  });

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const { currentTarget } = event;
    await form.handleSubmit();
    focusFirstError(currentTarget);
  };

  return (
    <Card className="w-full max-w-82" render={<form noValidate onSubmit={handleSubmit} />}>
      <CardHeader>
        <CardTitle>Alerts for patch cables</CardTitle>
        <CardDescription>PC-204, 340 in stock</CardDescription>
      </CardHeader>
      <CardPanel className="flex flex-col gap-5">
        <form.Field name="warnAt">
          {(field) => (
            <Field invalid={errorsOf(field).length > 0} name={field.name}>
              <FieldLabel>Warn me at</FieldLabel>
              <NumberField
                locale="en"
                min={0}
                onValueChange={field.handleChange}
                step={10}
                value={field.state.value}
              >
                <NumberFieldGroup>
                  <NumberFieldDecrement aria-label="Ten less" />
                  <NumberFieldInput />
                  <NumberFieldIncrement aria-label="Ten more" />
                </NumberFieldGroup>
              </NumberField>
              <FieldError errors={errorsOf(field)} />
            </Field>
          )}
        </form.Field>
        {channels.map(({ name, label }) => (
          <form.Field key={name} name={name}>
            {(field) => (
              <Field name={field.name}>
                <FieldLabel>
                  <Checkbox checked={field.state.value} onCheckedChange={field.handleChange} />
                  {label}
                </FieldLabel>
              </Field>
            )}
          </form.Field>
        ))}
      </CardPanel>
      <form.Subscribe
        selector={({ fieldMeta }) =>
          Object.values(fieldMeta).filter(({ isDefaultValue }) => !isDefaultValue).length
        }
      >
        {(changes) => (
          <CardFooter>
            <CardDescription aria-live="polite">{changeWords(changes)}</CardDescription>
            <Button
              disabled={changes === 0}
              focusableWhenDisabled
              onClick={() => form.reset()}
              variant="ghost"
            >
              Undo
            </Button>
            <Button disabled={changes === 0} focusableWhenDisabled type="submit">
              Save
            </Button>
          </CardFooter>
        )}
      </form.Subscribe>
    </Card>
  );
};
