'use client';

import { ListboxPreview as ListboxPrimitive } from '@base-ui/react/listbox';
import { CheckIcon } from 'lucide-react';
import type * as React from 'react';
import { cn } from 'cn';
import { ScrollArea } from '@/registry/default/ui/scroll-area';

/** A list that is always open, to pick one thing or several. */
export function Listbox<Value, Multiple extends boolean | 'opt-in' | undefined = false>(
  props: ListboxPrimitive.Root.Props<Value, Multiple>
): React.ReactElement {
  return <ListboxPrimitive.Root {...props} />;
}

export function ListboxLabel({
  className,
  ...props
}: ListboxPrimitive.Label.Props): React.ReactElement {
  return (
    <ListboxPrimitive.Label
      className={cn(
        'mb-2 flex w-fit cursor-default items-center gap-2 font-medium text-base/4.5 text-foreground sm:text-sm/4',
        className
      )}
      data-slot="listbox-label"
      {...props}
    />
  );
}

/** The box around the rows. It scrolls when `className` gives it a height, such as `max-h-64`. */
export function ListboxList({
  className,
  ...props
}: Omit<ListboxPrimitive.List.Props, 'className'> & { className?: string }): React.ReactElement {
  return (
    <div
      className={cn(
        'flex w-full min-w-0 flex-col rounded-lg border border-input bg-background not-dark:bg-clip-padding text-base text-foreground shadow-xs/5 has-[>*_[role=listbox][data-disabled]]:opacity-64 sm:text-sm dark:bg-input/32',
        className
      )}
      data-slot="listbox-frame"
    >
      {/* The rows are the stop for Tab, so the box that scrolls is not one more. */}
      <ScrollArea
        className="flex flex-col"
        scrollbarGutter
        scrollFade
        viewportProps={{ tabIndex: -1 }}
      >
        <ListboxPrimitive.List
          className="flex select-none p-1 outline-none data-[orientation=vertical]:flex-col"
          data-slot="listbox-list"
          {...props}
        />
      </ScrollArea>
    </div>
  );
}

/** One thing to pick. Its text is read as one line, so no buttons, links or fields inside. */
export function ListboxItem({
  className,
  children,
  ...props
}: ListboxPrimitive.Item.Props): React.ReactElement {
  return (
    <ListboxPrimitive.Item
      className={cn(
        "grid min-h-8 shrink-0 cursor-default grid-cols-[1rem_minmax(0,1fr)] items-center gap-2 rounded-sm py-1 ps-2 pe-4 outline-none focus-visible:inset-ring-2 focus-visible:inset-ring-ring data-disabled:pointer-events-none data-disabled:opacity-64 sm:min-h-7 pointer-coarse:min-h-10 hover:bg-accent hover:text-accent-foreground in-data-disabled:hover:bg-transparent [&_svg:not([class*='size-'])]:size-4.5 sm:[&_svg:not([class*='size-'])]:size-4 [&_svg]:pointer-events-none [&_svg]:shrink-0",
        className
      )}
      data-slot="listbox-item"
      {...props}
    >
      <ListboxPrimitive.ItemIndicator className="col-start-1">
        <CheckIcon aria-hidden="true" />
      </ListboxPrimitive.ItemIndicator>
      <div className="wrap-anywhere col-start-2 min-w-0">{children}</div>
    </ListboxPrimitive.Item>
  );
}

export function ListboxGroup({
  className,
  ...props
}: ListboxPrimitive.Group.Props): React.ReactElement {
  return (
    <ListboxPrimitive.Group
      className={cn('flex shrink-0 flex-col [[role=group]+&]:mt-1.5', className)}
      data-slot="listbox-group"
      {...props}
    />
  );
}

export function ListboxGroupLabel({
  className,
  ...props
}: ListboxPrimitive.GroupLabel.Props): React.ReactElement {
  return (
    <ListboxPrimitive.GroupLabel
      className={cn('px-2 py-1.5 font-medium text-muted-foreground text-xs', className)}
      data-slot="listbox-group-label"
      {...props}
    />
  );
}

export { ListboxPrimitive };
