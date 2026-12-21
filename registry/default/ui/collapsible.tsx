'use client';

import { Collapsible as CollapsiblePrimitive } from '@base-ui/react/collapsible';
import type React from 'react';
import { cn } from 'cn';

export function Collapsible({ ...props }: CollapsiblePrimitive.Root.Props): React.ReactElement {
  return <CollapsiblePrimitive.Root data-slot="collapsible" {...props} />;
}

export function CollapsibleTrigger({
  className,
  ...props
}: CollapsiblePrimitive.Trigger.Props): React.ReactElement {
  return (
    <CollapsiblePrimitive.Trigger
      className={className}
      data-slot="collapsible-trigger"
      {...props}
    />
  );
}

// It cuts 4 px outside its box, so the ring of a control at its edge stays whole. While it opens and
// closes it cuts right at the edge.
export function CollapsiblePanel({
  className,
  ...props
}: CollapsiblePrimitive.Panel.Props): React.ReactElement {
  return (
    <CollapsiblePrimitive.Panel
      className={cn(
        'h-(--collapsible-panel-height) flow-root min-w-0 [clip-path:inset(--spacing(-1))] transition-[height,clip-path] duration-200 data-ending-style:h-0 data-starting-style:h-0 data-ending-style:overflow-hidden data-ending-style:[clip-path:inset(0)] data-starting-style:[clip-path:inset(0)]',
        className
      )}
      data-slot="collapsible-panel"
      {...props}
    />
  );
}

export { CollapsiblePrimitive, CollapsiblePanel as CollapsibleContent };
