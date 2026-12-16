import { SearchIcon } from 'lucide-react';
import { Badge } from '@/registry/default/ui/badge';
import { InputGroup, InputGroupAddon, InputGroupInput } from '@/registry/default/ui/input-group';

export function InputGroup10() {
  return (
    <InputGroup>
      <InputGroupInput aria-label="Search orders" placeholder="Search orders" type="search" />
      <InputGroupAddon>
        <SearchIcon aria-hidden="true" />
      </InputGroupAddon>
      <InputGroupAddon align="inline-end">
        <Badge variant="info">24 open</Badge>
      </InputGroupAddon>
    </InputGroup>
  );
}
