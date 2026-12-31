import { SearchIcon } from 'lucide-react';
import { InputGroup, InputGroupAddon, InputGroupInput } from '@/registry/default/ui/input-group';

const sizes = ['sm', 'default', 'lg'] as const;

export function InputGroupSizes() {
  return (
    <div className="flex flex-col gap-4">
      {sizes.map((size) => (
        <InputGroup key={size}>
          <InputGroupInput
            aria-label="Search orders"
            placeholder="Search orders"
            size={size}
            type="search"
          />
          <InputGroupAddon>
            <SearchIcon aria-hidden="true" />
          </InputGroupAddon>
        </InputGroup>
      ))}
    </div>
  );
}
