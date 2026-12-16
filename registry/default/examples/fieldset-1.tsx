import { Field, FieldDescription, FieldLabel } from '@/registry/default/ui/field';
import { Fieldset, FieldsetLegend } from '@/registry/default/ui/fieldset';
import { Input } from '@/registry/default/ui/input';

export function Fieldset1() {
  return (
    <Fieldset className="flex w-full flex-col gap-6">
      <FieldsetLegend>Billing details</FieldsetLegend>
      <Field>
        <FieldLabel>Company</FieldLabel>
        <Input placeholder="e.g. Northlink" type="text" />
        <FieldDescription>The name that will appear on invoices.</FieldDescription>
      </Field>

      <Field>
        <FieldLabel>Tax ID</FieldLabel>
        <Input placeholder="e.g. IE1234567A" type="text" />
        <FieldDescription>Your business tax identification number.</FieldDescription>
      </Field>
    </Fieldset>
  );
}
