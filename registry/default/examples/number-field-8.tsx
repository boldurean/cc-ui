import { Field, FieldLabel } from '@/registry/default/ui/field';
import {
  NumberField,
  NumberFieldDecrement,
  NumberFieldGroup,
  NumberFieldIncrement,
  NumberFieldInput,
} from '@/registry/default/ui/number-field';

export function NumberField8() {
  return (
    <Field>
      <FieldLabel>Price</FieldLabel>
      <NumberField
        defaultValue={12}
        format={{ currency: 'EUR', style: 'currency' }}
        locale="en"
        min={0}
      >
        <NumberFieldGroup>
          <NumberFieldDecrement aria-label="Decrease price" />
          <NumberFieldInput />
          <NumberFieldIncrement aria-label="Increase price" />
        </NumberFieldGroup>
      </NumberField>
    </Field>
  );
}
