import { Button } from '@/registry/default/ui/button';
import { Field, FieldError, FieldLabel } from '@/registry/default/ui/field';
import { InputGroup, InputGroupAddon, InputGroupInput } from '@/registry/default/ui/input-group';

export function Field6() {
  return (
    <Field>
      <FieldLabel>Email for the newsletter</FieldLabel>
      <InputGroup>
        <InputGroupInput autoComplete="email" placeholder="e.g. tim@example.com" type="email" />
        <InputGroupAddon align="inline-end">
          <Button size="xs" variant="secondary">
            Join
          </Button>
        </InputGroupAddon>
      </InputGroup>
      <FieldError>Enter an email such as tim@example.com.</FieldError>
    </Field>
  );
}
