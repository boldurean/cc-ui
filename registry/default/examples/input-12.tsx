import { InputGroup, InputGroupAddon, InputGroupInput } from '@/registry/default/ui/input-group';
import { Spinner } from '@/registry/default/ui/spinner';

export function Input12() {
  return (
    <InputGroup>
      <InputGroupInput
        aria-label="Searching parts"
        disabled
        placeholder="Searching parts"
        type="search"
      />
      <InputGroupAddon>
        <Spinner />
      </InputGroupAddon>
    </InputGroup>
  );
}
