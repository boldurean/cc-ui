import { SearchIcon } from 'lucide-react';
import { Button } from '@/registry/default/ui/button';
import { InputGroup, InputGroupAddon, InputGroupInput } from '@/registry/default/ui/input-group';

export function InputGroup9() {
  return (
    <InputGroup>
      <InputGroupInput aria-label="Search orders" placeholder="Search orders" type="search" />
      <InputGroupAddon>
        <SearchIcon aria-hidden="true" />
      </InputGroupAddon>
      <InputGroupAddon align="inline-end">
        <Button size="xs" variant="secondary">
          Search
        </Button>
      </InputGroupAddon>
    </InputGroup>
  );
}
