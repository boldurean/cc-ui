import { LockIcon } from 'lucide-react';
import { Button } from '@/registry/default/ui/button';
import { Field, FieldDescription, FieldLabel } from '@/registry/default/ui/field';
import { Input } from '@/registry/default/ui/input';
import { InputGroup, InputGroupAddon, InputGroupInput } from '@/registry/default/ui/input-group';
import { Popover, PopoverPopup, PopoverTrigger } from '@/registry/default/ui/popover';

const lockedSince = 'Locked since 1 December';

// A popover that looks like a tooltip, so the date opens on a touch screen too.
const LockNote = () => (
  <Popover>
    <PopoverTrigger
      openOnHover
      render={<Button aria-label={lockedSince} size="icon-xs" variant="ghost" />}
    >
      <LockIcon aria-hidden="true" />
    </PopoverTrigger>
    <PopoverPopup align="end" side="top" tooltipStyle>
      <p>{lockedSince}</p>
    </PopoverPopup>
  </Popover>
);

export function Field30() {
  return (
    <div className="flex w-full max-w-md flex-col gap-5">
      <Field>
        <FieldLabel>Contract covers</FieldLabel>
        <Input autoComplete="off" defaultValue="3 core switches, Hall 1" />
      </Field>
      <Field disabled>
        <FieldLabel>Support contract end</FieldLabel>
        <InputGroup>
          <InputGroupInput defaultValue="31 March 2027" />
          <InputGroupAddon align="inline-end">
            <LockNote />
          </InputGroupAddon>
        </InputGroup>
        <FieldDescription>Only purchasing can change this. Ask Fergal Coffey.</FieldDescription>
      </Field>
    </div>
  );
}
