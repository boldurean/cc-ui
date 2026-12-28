'use client';

import { type AnyFieldApi, revalidateLogic, useForm } from '@tanstack/react-form';
import { type FormEvent, type ReactNode, useState } from 'react';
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
import {
  Select,
  SelectItem,
  SelectPopup,
  SelectTrigger,
  SelectValue,
} from '@/registry/default/ui/select';
import { Textarea } from '@/registry/default/ui/textarea';

const faults = [
  { value: 'power', label: 'It does not start' },
  { value: 'network', label: 'It has no network' },
  { value: 'screen', label: 'The screen stays black' },
  { value: 'other', label: 'Something else' },
];

const report = z
  .object({
    serial: z.string().regex(/^SN-\d{4}-\d{4}$/, 'Use the format SN-1234-5678'),
    fault: z.string().nullable().pipe(z.string('Pick what is wrong')),
    details: z.string(),
  })
  .refine(({ fault, details }) => fault !== 'other' || details.trim() !== '', {
    path: ['details'],
    message: 'Say what happened',
  });

const emptyReport: z.input<typeof report> = { serial: '', fault: null, details: '' };

const askServer = async ({ serial }: z.output<typeof report>) => {
  await new Promise((resolve) => setTimeout(resolve, 800));
  return serial === 'SN-7731-0048'
    ? null
    : { fields: { serial: 'No device has this number. Check the label again' } };
};

type FormFieldProps = {
  field: AnyFieldApi;
  label: string;
  hint?: string;
  children: ReactNode;
};

const FormField = ({ field, label, hint, children }: FormFieldProps) => {
  const { errors, isTouched } = field.state.meta;
  const shown = isTouched ? errors : [];

  return (
    <Field invalid={shown.length > 0} name={field.name}>
      <FieldLabel>{label}</FieldLabel>
      {children}
      {hint && <FieldDescription>{hint}</FieldDescription>}
      <FieldError errors={shown} />
    </Field>
  );
};

type FaultSelectProps = { value: string | null; onPick: (fault: string | null) => void };

const FaultSelect = ({ value, onPick }: FaultSelectProps) => (
  <Select items={faults} onValueChange={onPick} value={value}>
    <SelectTrigger>
      <SelectValue placeholder="Pick one" />
    </SelectTrigger>
    <SelectPopup>
      {faults.map((fault) => (
        <SelectItem key={fault.value} value={fault.value}>
          {fault.label}
        </SelectItem>
      ))}
    </SelectPopup>
  </Select>
);

export const Forms1 = () => {
  const [ticket, setTicket] = useState('');
  const form = useForm({
    defaultValues: emptyReport,
    validationLogic: revalidateLogic(),
    validators: {
      onDynamic: report,
      onSubmitAsync: ({ value }) => askServer(report.parse(value)),
    },
    onSubmit: ({ formApi }) => {
      setTicket('T-2054');
      formApi.reset();
    },
  });

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setTicket('');
    const { currentTarget } = event;
    await form.handleSubmit();
    focusFirstError(currentTarget);
  };

  return (
    <Card className="w-full max-w-82" render={<form noValidate onSubmit={handleSubmit} />}>
      <CardHeader>
        <CardTitle>Report a broken device</CardTitle>
        <CardDescription>The service desk answers within an hour</CardDescription>
      </CardHeader>
      <CardPanel className="flex flex-col gap-5">
        <form.Field name="serial">
          {(field) => (
            <FormField field={field} hint="On the back of the device" label="Serial number">
              <Input
                autoComplete="off"
                onValueChange={field.handleChange}
                placeholder="e.g. SN-7731-0048"
                value={field.state.value}
              />
            </FormField>
          )}
        </form.Field>
        <form.Field name="fault">
          {(field) => (
            <FormField field={field} label="What is wrong">
              <FaultSelect onPick={field.handleChange} value={field.state.value} />
            </FormField>
          )}
        </form.Field>
        <form.Subscribe selector={({ values }) => values.fault === 'other'}>
          {(isOther) =>
            isOther && (
              <form.Field name="details">
                {(field) => (
                  <FormField field={field} label="What happened">
                    <Textarea
                      onChange={({ target }) => field.handleChange(target.value)}
                      value={field.state.value}
                    />
                  </FormField>
                )}
              </form.Field>
            )
          }
        </form.Subscribe>
      </CardPanel>
      <CardFooter>
        <CardDescription aria-live="polite">
          {ticket !== '' && `Ticket ${ticket} is open`}
        </CardDescription>
        <form.Subscribe selector={({ isSubmitting }) => isSubmitting}>
          {(isSubmitting) => (
            <Button focusableWhenDisabled loading={isSubmitting} type="submit">
              Send report
            </Button>
          )}
        </form.Subscribe>
      </CardFooter>
    </Card>
  );
};
