import type { AnyFieldApi } from '@tanstack/react-form';
import { Input, type InputProps } from '@/registry/default/ui/input';
import { FormField } from './form-field';

type TextFieldProps = Omit<InputProps, 'name' | 'onValueChange' | 'value'> & {
  field: AnyFieldApi;
  label: string;
  hint?: string;
};

export const TextField = ({ field, label, hint, ...props }: TextFieldProps) => (
  <FormField field={field} hint={hint} label={label}>
    <Input onValueChange={field.handleChange} value={field.state.value} {...props} />
  </FormField>
);
