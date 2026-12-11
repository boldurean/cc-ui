import { MailIcon } from 'lucide-react';
import { InputGroup, InputGroupAddon, InputGroupInput } from '@/registry/default/ui/input-group';

export function InputGroup2() {
  return (
    <InputGroup>
      <InputGroupInput aria-label="Email" placeholder="Email" type="email" />
      <InputGroupAddon align="inline-end">
        <MailIcon aria-hidden="true" />
      </InputGroupAddon>
    </InputGroup>
  );
}
