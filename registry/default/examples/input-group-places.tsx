import { useId } from 'react';
import { Field, FieldLabel } from '@/registry/default/ui/field';
import {
  InputGroup,
  InputGroupAddon,
  InputGroupInput,
  InputGroupText,
} from '@/registry/default/ui/input-group';
import { Label } from '@/registry/default/ui/label';

export function InputGroupPlaces() {
  const id = useId();
  return (
    <div className="flex flex-col gap-6">
      <Field>
        <FieldLabel>Page address</FieldLabel>
        <InputGroup>
          <InputGroupInput
            autoCapitalize="off"
            autoCorrect="off"
            className="*:[input]:ps-0!"
            defaultValue="dublin"
            spellCheck={false}
          />
          <InputGroupAddon>
            <InputGroupText>example.com/</InputGroupText>
          </InputGroupAddon>
        </InputGroup>
      </Field>
      <Field>
        <FieldLabel>User name</FieldLabel>
        <InputGroup>
          <InputGroupInput
            autoCapitalize="off"
            autoComplete="username"
            autoCorrect="off"
            placeholder="e.g. tim.collins"
            spellCheck={false}
          />
          <InputGroupAddon align="inline-end">
            <InputGroupText>@example.com</InputGroupText>
          </InputGroupAddon>
        </InputGroup>
      </Field>
      <Field>
        <FieldLabel>Domain</FieldLabel>
        <InputGroup>
          <InputGroupInput
            autoCapitalize="off"
            autoCorrect="off"
            className="*:[input]:px-0!"
            defaultValue="example"
            spellCheck={false}
          />
          <InputGroupAddon>
            <InputGroupText>https://</InputGroupText>
          </InputGroupAddon>
          <InputGroupAddon align="inline-end">
            <InputGroupText>.com</InputGroupText>
          </InputGroupAddon>
        </InputGroup>
      </Field>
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
    </div>
  );
}
