import type { AnyFieldApi } from '@tanstack/react-form';
import { Checkbox } from '@/registry/default/ui/checkbox';
import { CheckboxGroup } from '@/registry/default/ui/checkbox-group';
import { Field, FieldError, FieldItem, FieldLabel } from '@/registry/default/ui/field';
import { Fieldset, FieldsetLegend } from '@/registry/default/ui/fieldset';

type BoxesFieldProps = { field: AnyFieldApi; label: string; options: readonly string[] };

export const BoxesField = ({ field, label, options }: BoxesFieldProps) => {
  const { errors, isTouched } = field.state.meta;
  const shown = isTouched ? errors : [];

  return (
    <Field
      className="gap-2"
      invalid={shown.length > 0}
      name={field.name}
      render={(props) => <Fieldset {...props} />}
    >
      <FieldsetLegend className="font-medium text-sm">{label}</FieldsetLegend>
      <CheckboxGroup onValueChange={field.handleChange} value={field.state.value}>
        {options.map((option) => (
          <FieldItem key={option}>
            <FieldLabel>
              <Checkbox value={option} /> {option}
            </FieldLabel>
          </FieldItem>
        ))}
      </CheckboxGroup>
      <FieldError errors={shown} />
    </Field>
  );
};
