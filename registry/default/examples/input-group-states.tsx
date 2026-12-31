import { SearchIcon } from 'lucide-react';
import { Button } from '@/registry/default/ui/button';
import { Field, FieldError, FieldLabel } from '@/registry/default/ui/field';
import {
  InputGroup,
  InputGroupAddon,
  InputGroupInput,
  InputGroupText,
} from '@/registry/default/ui/input-group';
import { Spinner } from '@/registry/default/ui/spinner';

export function InputGroupStates() {
  return (
    <div className="flex flex-col gap-6">
      <Field disabled>
        <FieldLabel>Email</FieldLabel>
        <InputGroup>
          <InputGroupInput defaultValue="tim@example.com" type="email" />
          <InputGroupAddon align="inline-end">
            <Button disabled size="xs" variant="secondary">
              Sign up
            </Button>
          </InputGroupAddon>
        </InputGroup>
      </Field>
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
      <Field invalid>
        <FieldLabel>Weight</FieldLabel>
        <InputGroup>
          <InputGroupInput defaultValue="240" inputMode="decimal" />
          <InputGroupAddon align="inline-end">
            <InputGroupText>kg</InputGroupText>
          </InputGroupAddon>
        </InputGroup>
        <FieldError match>This shelf holds up to 80 kg.</FieldError>
      </Field>
    </div>
  );
}
