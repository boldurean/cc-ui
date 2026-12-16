import { useId } from 'react';
import { InputGroup, InputGroupAddon, InputGroupInput } from '@/registry/default/ui/input-group';
import { Label } from '@/registry/default/ui/label';

export function InputGroup12() {
  const id = useId();
  return (
    <InputGroup>
      <InputGroupInput
        aria-describedby={`${id}-hint`}
        autoComplete="email"
        id={id}
        placeholder="e.g. tim@example.com"
        type="email"
      />
      <InputGroupAddon align="block-start">
        <Label className="text-foreground" htmlFor={id}>
          Email
        </Label>
        <span className="ml-auto text-muted-foreground text-xs" id={`${id}-hint`}>
          For news on your order
        </span>
      </InputGroupAddon>
    </InputGroup>
  );
}
