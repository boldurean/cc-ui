import {
  InputGroup,
  InputGroupAddon,
  InputGroupInput,
  InputGroupText,
} from '@/registry/default/ui/input-group';

export function InputGroup4() {
  return (
    <InputGroup>
      <InputGroupInput aria-label="Choose a username" placeholder="Choose a username" type="text" />
      <InputGroupAddon align="inline-end">
        <InputGroupText>@example.com</InputGroupText>
      </InputGroupAddon>
    </InputGroup>
  );
}
