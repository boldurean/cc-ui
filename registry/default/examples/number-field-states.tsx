import { Field, FieldLabel } from '@/registry/default/ui/field';
import {
  NumberField,
  NumberFieldDecrement,
  NumberFieldGroup,
  NumberFieldIncrement,
  NumberFieldInput,
} from '@/registry/default/ui/number-field';

export function NumberFieldStates() {
  return (
    <div className="flex w-full flex-col gap-5">
      <Field disabled>
        <FieldLabel>Disabled</FieldLabel>
        <NumberField defaultValue={42} disabled min={0}>
          <NumberFieldGroup>
            <NumberFieldDecrement aria-label="Decrease the disabled number" />
            <NumberFieldInput />
            <NumberFieldIncrement aria-label="Increase the disabled number" />
          </NumberFieldGroup>
        </NumberField>
      </Field>
      <Field>
        <FieldLabel>Read only</FieldLabel>
        <NumberField defaultValue={4} min={0} readOnly>
          <NumberFieldGroup>
            <NumberFieldDecrement aria-label="Decrease the fixed number" />
            <NumberFieldInput />
            <NumberFieldIncrement aria-label="Increase the fixed number" />
          </NumberFieldGroup>
        </NumberField>
      </Field>
    </div>
  );
}
