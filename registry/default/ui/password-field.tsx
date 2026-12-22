'use client';

import { PasswordFieldPreview as PasswordFieldPrimitive } from '@base-ui/react/password-field';
import { EyeIcon, EyeOffIcon } from 'lucide-react';
import type * as React from 'react';
import { Button } from '@/registry/default/ui/button';
import { Input, type InputProps } from '@/registry/default/ui/input';
import { InputGroup, InputGroupAddon } from '@/registry/default/ui/input-group';

export type PasswordFieldProps = Omit<
  PasswordFieldPrimitive.Input.Props & React.RefAttributes<HTMLInputElement>,
  'size' | 'type' | 'render' | 'className'
> &
  Pick<
    PasswordFieldPrimitive.Root.Props,
    'defaultRevealed' | 'revealed' | 'onRevealedChange' | 'disabled'
  > & {
    className?: string;
    size?: InputProps['size'];
    /** The name of the button with the eye. It stays the same when the password shows. */
    toggleLabel?: string;
  };

/** A field for a password, with a button that shows what people typed. */
export function PasswordField({
  className,
  defaultRevealed,
  disabled,
  id,
  onRevealedChange,
  revealed,
  size = 'default',
  toggleLabel = 'Show password',
  ...props
}: PasswordFieldProps): React.ReactElement {
  return (
    <PasswordFieldPrimitive.Root
      defaultRevealed={defaultRevealed}
      disabled={disabled}
      id={id}
      onRevealedChange={onRevealedChange}
      revealed={revealed}
    >
      <PasswordFieldPrimitive.Group
        className={className}
        data-slot="password-field"
        render={<InputGroup />}
      >
        <PasswordFieldPrimitive.Input
          autoCapitalize="off"
          data-slot="password-field-input"
          render={<Input nativeInput size={size} unstyled />}
          spellCheck={false}
          {...props}
        />
        <InputGroupAddon align="inline-end">
          <PasswordFieldPrimitive.Toggle
            aria-label={toggleLabel}
            data-slot="password-field-toggle"
            render={<Button size="icon-xs" variant="ghost" />}
          >
            <PasswordFieldPrimitive.ToggleIndicator className="contents" match="off">
              <EyeOffIcon />
            </PasswordFieldPrimitive.ToggleIndicator>
            <PasswordFieldPrimitive.ToggleIndicator className="contents" match="on">
              <EyeIcon />
            </PasswordFieldPrimitive.ToggleIndicator>
          </PasswordFieldPrimitive.Toggle>
        </InputGroupAddon>
      </PasswordFieldPrimitive.Group>
    </PasswordFieldPrimitive.Root>
  );
}

export { PasswordFieldPrimitive };
