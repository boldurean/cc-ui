import { SearchIcon } from 'lucide-react';
import { InputGroup, InputGroupAddon, InputGroupInput } from '@/registry/default/ui/input-group';
import { Spinner } from '@/registry/default/ui/spinner';

export function InputGroup16() {
  return (
    <InputGroup>
      <InputGroupInput
        aria-label="Searching orders"
        disabled
        placeholder="Searching orders"
        type="search"
      />
      <InputGroupAddon>
        <SearchIcon aria-hidden="true" />
      </InputGroupAddon>
      <InputGroupAddon align="inline-end">
        <Spinner />
      </InputGroupAddon>
    </InputGroup>
  );
}
