import { SearchIcon } from 'lucide-react';
import { InputGroup, InputGroupAddon, InputGroupInput } from '@/registry/default/ui/input-group';
import { Label } from '@/registry/default/ui/label';

export function InputGroup1() {
  return (
    <div className="flex w-full flex-col gap-2">
      <Label htmlFor="input-group-1-search">Search orders</Label>
      <InputGroup>
        <InputGroupInput id="input-group-1-search" placeholder="e.g. PO-48213" type="search" />
        <InputGroupAddon>
          <SearchIcon aria-hidden="true" />
        </InputGroupAddon>
      </InputGroup>
    </div>
  );
}
