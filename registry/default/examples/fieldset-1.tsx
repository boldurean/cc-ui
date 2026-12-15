import { Field, FieldCard, FieldDescription, FieldLabel } from '@/registry/default/ui/field';
import { Fieldset, FieldsetLegend } from '@/registry/default/ui/fieldset';
import { Input } from '@/registry/default/ui/input';

export function Fieldset1() {
  return (
    <Fieldset className="flex w-full flex-col gap-2">
      <FieldsetLegend className="px-4">Billing details</FieldsetLegend>
      <FieldCard>
        <Field>
          <FieldLabel>Company</FieldLabel>
          <Input placeholder="Enter company name" type="text" />
          <FieldDescription>The name that will appear on invoices.</FieldDescription>
        </Field>

        <Field>
          <FieldLabel>Tax ID</FieldLabel>
          <Input placeholder="Enter tax identification number" type="text" />
          <FieldDescription>Your business tax identification number.</FieldDescription>
        </Field>
      </FieldCard>
    </Fieldset>
  );
}
