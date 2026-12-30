'use client';

import { type AnyFieldApi, revalidateLogic, useForm, useStore } from '@tanstack/react-form';
import { type FormEvent, type ReactNode, useRef } from 'react';
import { flushSync } from 'react-dom';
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
import { Field, FieldError, FieldLabel } from '@/registry/default/ui/field';
import { focusFirstError } from '@/registry/default/ui/form';
import { Input } from '@/registry/default/ui/input';
import {
  Select,
  SelectItem,
  SelectPopup,
  SelectTrigger,
  SelectValue,
} from '@/registry/default/ui/select';
import {
  Stepper,
  StepperContent,
  StepperItem,
  StepperMarker,
  StepperNote,
  StepperPanel,
  StepperTitle,
  StepperTrigger,
  useSteps,
} from '@/registry/default/ui/stepper';
import { TimeField } from '@/registry/default/ui/time-field';

const leads = ['Tim Collins', 'Michael Lever', 'Anton Klymko'];
const sites = ['Dublin', 'Leeds', 'Bristol', 'Cork'];

const rules = z.object({
  site: z.object({
    name: z.string().trim().min(1, 'Write a name, such as Galway'),
    lead: z.string().nullable().pipe(z.string('Pick who runs the site')),
  }),
  hours: z
    .object({
      from: z.string().nullable().pipe(z.string('Write a time, such as 08:00')),
      until: z.string().nullable().pipe(z.string('Write a time, such as 17:00')),
    })
    .refine(({ from, until }) => from < until, {
      path: ['until'],
      message: 'Pick a time after it opens',
    }),
});

type Setup = z.input<typeof rules>;

const emptySetup: Setup = {
  site: { name: '', lead: null },
  hours: { from: '08:00', until: '17:00' },
};

const askServer = async ({ site: { name } }: Setup) => {
  await new Promise((resolve) => setTimeout(resolve, 800));
  return sites.includes(name.trim())
    ? { fields: { 'site.name': `${name} exists already. Take another name` } }
    : null;
};

const useSetup = (onAdded: () => void) =>
  useForm({
    defaultValues: emptySetup,
    validationLogic: revalidateLogic(),
    validators: {
      onSubmitAsync: ({ value, formApi }) => (formApi.state.isSubmitting ? askServer(value) : null),
    },
    onSubmit: onAdded,
  });

type SetupForm = ReturnType<typeof useSetup>;

type FormFieldProps = { field: AnyFieldApi; label: string; children: ReactNode };

const FormField = ({ field, label, children }: FormFieldProps) => {
  const { errors, isTouched } = field.state.meta;
  const shown = isTouched ? errors : [];

  return (
    <Field className="w-full" invalid={shown.length > 0} name={field.name}>
      <FieldLabel>{label}</FieldLabel>
      {children}
      <FieldError errors={shown} />
    </Field>
  );
};

const SiteFields = ({ form }: { form: SetupForm }) => (
  <>
    <form.Field name="site.name">
      {(field) => (
        <FormField field={field} label="Name">
          <Input
            autoComplete="off"
            onValueChange={field.handleChange}
            placeholder="e.g. Galway"
            value={field.state.value}
          />
        </FormField>
      )}
    </form.Field>
    <form.Field name="site.lead">
      {(field) => (
        <FormField field={field} label="Run by">
          <Select onValueChange={field.handleChange} value={field.state.value}>
            <SelectTrigger>
              <SelectValue placeholder="Pick a person" />
            </SelectTrigger>
            <SelectPopup>
              {leads.map((lead) => (
                <SelectItem key={lead} value={lead}>
                  {lead}
                </SelectItem>
              ))}
            </SelectPopup>
          </Select>
        </FormField>
      )}
    </form.Field>
  </>
);

const times = [
  { name: 'hours.from', label: 'Opens at' },
  { name: 'hours.until', label: 'Closes at' },
] as const;

const HoursFields = ({ form }: { form: SetupForm }) => (
  <div className="grid w-full grid-cols-2 items-start gap-4">
    {times.map(({ name, label }) => (
      <form.Field key={name} name={name}>
        {(field) => (
          <FormField field={field} label={label}>
            <TimeField
              locale="en-GB"
              onValueChange={field.handleChange}
              value={field.state.value}
            />
          </FormField>
        )}
      </form.Field>
    ))}
  </div>
);

const steps = [
  { place: 1, name: 'site', title: 'Site', Fields: SiteFields },
  { place: 2, name: 'hours', title: 'Hours', Fields: HoursFields },
] as const;
const checkStep = steps.length + 1;

const notesOf = ({ site, hours }: Setup) => ({
  site: `${site.name}, run by ${site.lead}`,
  hours: `${hours.from} to ${hours.until}`,
});

type StepProps = { step: number; title: string; note?: string | false; children: ReactNode };

const Step = ({ step, title, note, children }: StepProps) => (
  <StepperItem step={step}>
    <StepperTrigger>
      <StepperMarker />
      <StepperContent>
        <StepperTitle>{title}</StepperTitle>
        <StepperNote>{note}</StepperNote>
      </StepperContent>
    </StepperTrigger>
    <StepperPanel>{children}</StepperPanel>
  </StepperItem>
);

type StepFormProps = {
  label: string;
  isSending?: boolean;
  onSend: () => Promise<void>;
  children: ReactNode;
};

const StepForm = ({ label, isSending, onSend, children }: StepFormProps) => {
  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const { currentTarget } = event;
    await onSend();
    focusFirstError(currentTarget);
  };

  return (
    <form className="flex flex-col items-start gap-5" noValidate onSubmit={handleSubmit}>
      {children}
      <Button focusableWhenDisabled loading={isSending} type="submit">
        {label}
      </Button>
    </form>
  );
};

export const Forms5 = () => {
  const { step, reached, goTo, restart } = useSteps();
  const card = useRef<HTMLDivElement>(null);
  const form = useSetup(() => goTo(checkStep + 1));
  const { isSubmitting, values } = useStore(form.store);
  const isDone = step > checkStep;
  const notes = notesOf(values);
  const isFilledIn = (place: number) => place < reached && place !== step;

  const send = async () => {
    await form.handleSubmit();
    if (form.state.isSubmitSuccessful) return;
    flushSync(() => goTo(1));
    if (card.current) focusFirstError(card.current);
  };
  const startAgain = () => {
    form.reset();
    restart();
  };

  return (
    <Card className="w-full max-w-md" ref={card}>
      <CardHeader>
        <CardTitle>Set up a site</CardTitle>
        <CardDescription>For the service desk and the stock</CardDescription>
      </CardHeader>
      <CardPanel>
        <Stepper
          aria-label="Set up a site"
          canOpen={(one) => one < step && !isDone && !isSubmitting}
          onValueChange={goTo}
          orientation="vertical"
          reached={reached}
          value={step}
        >
          {steps.map(({ place, name, title, Fields }) => (
            <Step key={name} note={isFilledIn(place) && notes[name]} step={place} title={title}>
              <form.FormGroup
                name={name}
                onGroupSubmit={() => goTo(place + 1)}
                validators={{ onDynamic: rules.shape[name] }}
              >
                {(group) => (
                  <StepForm label="Continue" onSend={() => group.handleSubmit()}>
                    <Fields form={form} />
                  </StepForm>
                )}
              </form.FormGroup>
            </Step>
          ))}
          <Step step={checkStep} title="Check">
            <StepForm isSending={isSubmitting} label="Set up the site" onSend={send}>
              <p className="text-sm">
                {values.site.lead} gets a message, and people can pick {values.site.name} in every
                form.
              </p>
            </StepForm>
          </Step>
        </Stepper>
      </CardPanel>
      <CardFooter className="min-h-13 sm:min-h-12">
        <CardDescription>
          {isDone ? `${values.site.name} is set up` : `Step ${step} of ${checkStep}`}
        </CardDescription>
        {isDone && (
          <Button onClick={startAgain} variant="outline">
            Set up another one
          </Button>
        )}
      </CardFooter>
    </Card>
  );
};
