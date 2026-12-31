import { Field, FieldLabel } from '@/registry/default/ui/field';
import {
  NumberField,
  NumberFieldDecrement,
  NumberFieldGroup,
  NumberFieldIncrement,
  NumberFieldInput,
} from '@/registry/default/ui/number-field';

const sizes = [
  { label: 'Small', size: 'sm' },
  { label: 'Default', size: 'default' },
  { label: 'Large', size: 'lg' },
] as const;

export function NumberFieldSizes() {
  return (
    <div className="flex w-full flex-col gap-5">
      {sizes.map(({ label, size }) => (
        <Field key={size}>
          <FieldLabel>{label}</FieldLabel>
          <NumberField defaultValue={1} min={0} size={size}>
            <NumberFieldGroup>
              <NumberFieldDecrement aria-label={`Decrease ${label}`} />
              <NumberFieldInput />
              <NumberFieldIncrement aria-label={`Increase ${label}`} />
            </NumberFieldGroup>
          </NumberField>
        </Field>
      ))}
    </div>
  );
}
