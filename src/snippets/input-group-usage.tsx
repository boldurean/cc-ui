import { SearchIcon } from 'lucide-react';
import { Button } from '@/registry/default/ui/button';
import { InputGroup, InputGroupAddon, InputGroupInput } from '@/registry/default/ui/input-group';

export const OrderSearch = () => (
  <InputGroup>
    <InputGroupInput aria-label="Search orders" placeholder="e.g. PO-48213" type="search" />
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
