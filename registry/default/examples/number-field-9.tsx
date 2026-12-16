import {
  NumberField,
  NumberFieldDecrement,
  NumberFieldGroup,
  NumberFieldIncrement,
  NumberFieldInput,
  NumberFieldScrubArea,
} from '@/registry/default/ui/number-field';

export function NumberField9() {
  return (
    <div className="flex flex-col gap-6">
      <NumberField defaultValue={50} min={0} step={10}>
        <NumberFieldScrubArea label="Cables" />
        <NumberFieldGroup>
          <NumberFieldDecrement aria-label="Decrease cables" />
          <NumberFieldInput />
          <NumberFieldIncrement aria-label="Increase cables" />
        </NumberFieldGroup>
      </NumberField>
      <NumberField
        defaultValue={2.4}
        format={{ maximumFractionDigits: 1, style: 'unit', unit: 'kilogram' }}
        locale="en"
        min={0}
        step={0.1}
      >
        <NumberFieldScrubArea label="Weight" />
        <NumberFieldGroup>
          <NumberFieldDecrement aria-label="Decrease weight" />
          <NumberFieldInput />
          <NumberFieldIncrement aria-label="Increase weight" />
        </NumberFieldGroup>
      </NumberField>
    </div>
  );
}
