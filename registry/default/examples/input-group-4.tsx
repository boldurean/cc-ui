import { Field, FieldLabel } from '@/registry/default/ui/field';
import {
  InputGroup,
  InputGroupAddon,
  InputGroupInput,
  InputGroupText,
} from '@/registry/default/ui/input-group';

export function InputGroup4() {
  return (
    <Field>
      <FieldLabel>User name</FieldLabel>
      <InputGroup>
        <InputGroupInput
          autoCapitalize="off"
          autoComplete="username"
          autoCorrect="off"
          placeholder="e.g. tim.collins"
          spellCheck={false}
          type="text"
        />
        <InputGroupAddon align="inline-end">
          <InputGroupText>@example.com</InputGroupText>
        </InputGroupAddon>
      </InputGroup>
    </Field>
  );
}
