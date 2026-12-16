import { Field, FieldLabel } from '@/registry/default/ui/field';
import {
  InputGroup,
  InputGroupAddon,
  InputGroupInput,
  InputGroupText,
} from '@/registry/default/ui/input-group';

export function InputGroup3() {
  return (
    <Field>
      <FieldLabel>Page address</FieldLabel>
      <InputGroup>
        <InputGroupInput
          autoCapitalize="off"
          autoCorrect="off"
          className="*:[input]:ps-0!"
          defaultValue="dublin"
          spellCheck={false}
          type="text"
        />
        <InputGroupAddon>
          <InputGroupText>example.com/</InputGroupText>
        </InputGroupAddon>
      </InputGroup>
    </Field>
  );
}
