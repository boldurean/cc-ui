import { Field, FieldLabel } from '@/registry/default/ui/field';
import {
  InputGroup,
  InputGroupAddon,
  InputGroupInput,
  InputGroupText,
} from '@/registry/default/ui/input-group';

export function InputGroup5() {
  return (
    <Field>
      <FieldLabel>Domain</FieldLabel>
      <InputGroup>
        <InputGroupInput
          autoCapitalize="off"
          autoCorrect="off"
          className="*:[input]:px-0!"
          defaultValue="example"
          spellCheck={false}
          type="text"
        />
        <InputGroupAddon>
          <InputGroupText>https://</InputGroupText>
        </InputGroupAddon>
        <InputGroupAddon align="inline-end">
          <InputGroupText>.com</InputGroupText>
        </InputGroupAddon>
      </InputGroup>
    </Field>
  );
}
