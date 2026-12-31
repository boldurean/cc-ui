import { Field, FieldLabel } from '@/registry/default/ui/field';
import {
  NumberField,
  NumberFieldDecrement,
  NumberFieldGroup,
  NumberFieldIncrement,
  NumberFieldInput,
} from '@/registry/default/ui/number-field';

const amounts = [
  { label: 'Seats', defaultValue: 5, max: 10 },
  { label: 'Cables', defaultValue: 50, step: 10 },
  { label: 'Price', defaultValue: 12, format: { currency: 'EUR', style: 'currency' } },
  {
    label: 'Weight',
    defaultValue: 2.4,
    format: { maximumFractionDigits: 1, style: 'unit', unit: 'kilogram' },
    step: 0.1,
  },
] as const;

export function NumberFieldAmounts() {
  return (
    <div className="flex w-full flex-col gap-5">
      {amounts.map(({ label, ...amount }) => (
        <Field key={label}>
          <FieldLabel>{label}</FieldLabel>
          <NumberField locale="en" min={0} {...amount}>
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
