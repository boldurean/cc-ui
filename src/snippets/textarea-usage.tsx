import { Field, FieldDescription, FieldLabel } from '@/registry/default/ui/field';
import { Textarea } from '@/registry/default/ui/textarea';

export const DeliveryNote = () => (
  <Field name="note">
    <FieldLabel>Delivery note</FieldLabel>
    <Textarea placeholder="e.g. Ring the bell at gate 3" maxLength={500} />
    <FieldDescription>The driver sees this note. Up to 500 characters.</FieldDescription>
  </Field>
);
