import type { AnyFieldApi } from '@tanstack/react-form';
import type { ReactNode } from 'react';
import { Field, FieldDescription, FieldError, FieldLabel } from '@/registry/default/ui/field';

export type FormFieldProps = {
  field: AnyFieldApi;
  label: ReactNode;
  hint?: string;
  children: ReactNode;
};

export const FormField = ({ field, label, hint, children }: FormFieldProps) => {
  const { errors, isTouched } = field.state.meta;
  const shown = isTouched ? errors : [];

  return (
    <Field invalid={shown.length > 0} name={field.name}>
      <FieldLabel className="w-full justify-between">{label}</FieldLabel>
      {children}
      {hint && <FieldDescription>{hint}</FieldDescription>}
      <FieldError errors={shown} />
    </Field>
  );
};
