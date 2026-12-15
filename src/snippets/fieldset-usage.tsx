import { Field, FieldCard, FieldLabel } from '@/registry/default/ui/field';
import { Fieldset, FieldsetLegend } from '@/registry/default/ui/fieldset';
import { Input } from '@/registry/default/ui/input';

export const DeliveryAddress = () => (
  <Fieldset className="flex flex-col gap-2">
    <FieldsetLegend className="px-4">Delivery address</FieldsetLegend>
    <FieldCard>
      <Field name="street">
        <FieldLabel>Street</FieldLabel>
        <Input />
      </Field>
      <Field name="postcode">
        <FieldLabel>Postcode</FieldLabel>
        <Input />
      </Field>
    </FieldCard>
  </Fieldset>
);
