import { Field, FieldDescription, FieldError, FieldLabel } from '@/registry/default/ui/field';
import { Input } from '@/registry/default/ui/input';

export const OrderNumberField = () => (
  <Field name="orderNumber">
    <FieldLabel>Order number</FieldLabel>
    <Input placeholder="PO-10482" required />
    <FieldDescription>It is on the delivery note, top right.</FieldDescription>
    <FieldError>Enter the order number.</FieldError>
  </Field>
);
