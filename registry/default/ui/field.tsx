'use client';

import { Field as FieldPrimitive } from '@base-ui/react/field';
import { mergeProps } from '@base-ui/react/merge-props';
import { useRender } from '@base-ui/react/use-render';
import type React from 'react';
import { cn } from 'cn';

export function Field({ className, ...props }: FieldPrimitive.Root.Props): React.ReactElement {
  return (
    <FieldPrimitive.Root
      className={cn('flex flex-col items-start gap-2', className)}
      data-slot="field"
      {...props}
    />
  );
}

export function FieldLabel({
  className,
  ...props
}: FieldPrimitive.Label.Props): React.ReactElement {
  return (
    <FieldPrimitive.Label
      className={cn(
        'inline-flex items-center gap-2 font-medium text-base/4.5 text-foreground data-disabled:opacity-64 sm:text-sm/4',
        className
      )}
      data-slot="field-label"
      {...props}
    />
  );
}

export function FieldItem({ className, ...props }: FieldPrimitive.Item.Props): React.ReactElement {
  return (
    <FieldPrimitive.Item className={cn('flex', className)} data-slot="field-item" {...props} />
  );
}

export function FieldDescription({
  className,
  ...props
}: FieldPrimitive.Description.Props): React.ReactElement {
  return (
    <FieldPrimitive.Description
      className={cn('text-muted-foreground text-xs', className)}
      data-slot="field-description"
      {...props}
    />
  );
}

// What a form library or a schema gives for one problem: a message, or an object that holds it.
export type FieldMessage = string | { message?: string } | null | undefined;

const textOf = (error: FieldMessage) => (typeof error === 'string' ? error : error?.message) ?? '';

// Each message once, in the order it came. One message stays plain text, several become a list.
const FieldMessages = ({ messages }: { messages: string[] }) =>
  messages.length === 1 ? (
    messages.at(0)
  ) : (
    <ul className="flex list-disc flex-col gap-1 ps-4">
      {messages.map((message) => (
        <li key={message}>{message}</li>
      ))}
    </ul>
  );

export function FieldError({
  className,
  children,
  errors,
  ...props
}: FieldPrimitive.Error.Props & {
  errors?: readonly FieldMessage[];
}): React.ReactElement | null {
  const messages = [...new Set(errors?.map(textOf))].filter((text) => text !== '');
  const outside = errors !== undefined;
  if (outside && messages.length === 0) return null;
  const content = children ?? (outside ? <FieldMessages messages={messages} /> : undefined);

  return (
    <FieldPrimitive.Error
      className={cn('text-destructive-foreground text-xs', className)}
      data-slot="field-error"
      match={outside ? true : undefined}
      // Without children Base UI writes the message itself. An undefined one would replace it.
      {...(content === undefined ? {} : { children: content })}
      {...props}
    />
  );
}

// The star after a label. The control's own `required` is what screen readers say, so the star is
// for the eye only.
export const FieldRequired = ({ className, ...props }: React.ComponentProps<'span'>) => (
  <span
    aria-hidden="true"
    className={cn('text-destructive-foreground', className)}
    data-slot="field-required"
    {...props}
  >
    *
  </span>
);

// A gray ground for the fields of a form, so the white controls stand out on a white page or popup.
// In a dialog, sheet or drawer it reaches into the side padding, so its labels line up with the title.
export function FieldCard({
  className,
  render,
  ...props
}: useRender.ComponentProps<'div'>): React.ReactElement {
  const defaultProps = {
    className: cn(
      'flex flex-col gap-4 rounded-xl bg-muted p-4 in-data-[slot=dialog-panel]:-mx-4 in-data-[slot=drawer-panel]:-mx-4 in-data-[slot=sheet-panel]:-mx-4',
      className
    ),
    'data-slot': 'field-card',
  };

  return useRender({
    defaultTagName: 'div',
    props: mergeProps<'div'>(defaultProps, props),
    render,
  });
}

export const FieldControl: typeof FieldPrimitive.Control = FieldPrimitive.Control;
export const FieldValidity: typeof FieldPrimitive.Validity = FieldPrimitive.Validity;

export { FieldPrimitive };
