import { Button } from '@/registry/default/ui/button';
import { Field, FieldLabel } from '@/registry/default/ui/field';
import { InputGroup, InputGroupAddon, InputGroupInput } from '@/registry/default/ui/input-group';

export function InputGroup15() {
  return (
    <Field disabled>
      <FieldLabel>Email</FieldLabel>
      <InputGroup>
        <InputGroupInput defaultValue="tim@example.com" disabled type="email" />
        <InputGroupAddon align="inline-end">
          <Button disabled size="xs" variant="secondary">
            Sign up
          </Button>
        </InputGroupAddon>
      </InputGroup>
    </Field>
  );
}
