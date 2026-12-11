'use client';

import { NavigationMenu as NavigationMenuPrimitive } from '@base-ui/react/navigation-menu';
import { ChevronDownIcon } from 'lucide-react';
import type React from 'react';
import { cn } from 'cn';

const triggerClassName =
  'inline-flex h-9 shrink-0 cursor-default select-none items-center justify-center gap-1 rounded-lg px-3 font-medium text-base text-foreground outline-none transition-colors hover:bg-accent focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-1 focus-visible:ring-offset-background data-popup-open:bg-accent sm:h-8 sm:text-sm';

// The look of a trigger, for a plain link that sits in the bar next to the triggers.
export const navigationMenuTriggerStyle = (className?: string): string =>
  cn(triggerClassName, className);

// Base UI keeps the orientation to itself, so the root writes it out for the list and the icons
// to style themselves by.
export function NavigationMenu({
  className,
  orientation = 'horizontal',
  ...props
}: NavigationMenuPrimitive.Root.Props): React.ReactElement {
  return (
    <NavigationMenuPrimitive.Root
      className={cn('relative', className)}
      data-orientation={orientation}
      data-slot="navigation-menu"
      orientation={orientation}
      {...props}
    />
  );
}

export function NavigationMenuList({
  className,
  ...props
}: NavigationMenuPrimitive.List.Props): React.ReactElement {
  return (
    <NavigationMenuPrimitive.List
      className={cn(
        'flex items-center gap-1 in-[[data-slot=navigation-menu][data-orientation=vertical]]:flex-col in-[[data-slot=navigation-menu][data-orientation=vertical]]:items-stretch',
        className
      )}
      data-slot="navigation-menu-list"
      {...props}
    />
  );
}

export function NavigationMenuItem(props: NavigationMenuPrimitive.Item.Props): React.ReactElement {
  return <NavigationMenuPrimitive.Item data-slot="navigation-menu-item" {...props} />;
}

export function NavigationMenuTrigger({
  className,
  ...props
}: NavigationMenuPrimitive.Trigger.Props): React.ReactElement {
  return (
    <NavigationMenuPrimitive.Trigger
      className={cn(triggerClassName, className)}
      data-slot="navigation-menu-trigger"
      {...props}
    />
  );
}

// Points down in a bar and turns while its menu is open. In a vertical list it points to the side
// the submenu opens on.
export function NavigationMenuIcon({
  className,
  children,
  ...props
}: NavigationMenuPrimitive.Icon.Props): React.ReactElement {
  return (
    <NavigationMenuPrimitive.Icon
      className={cn(
        'flex shrink-0 text-muted-foreground transition-transform duration-200 data-popup-open:rotate-180 in-[[data-slot=navigation-menu][data-orientation=vertical]]:-rotate-90 in-[[data-slot=navigation-menu][data-orientation=vertical]]:data-popup-open:-rotate-90 motion-reduce:transition-none rtl:in-[[data-slot=navigation-menu][data-orientation=vertical]]:rotate-90 rtl:in-[[data-slot=navigation-menu][data-orientation=vertical]]:data-popup-open:rotate-90',
        className
      )}
      data-slot="navigation-menu-icon"
      {...props}
    >
      {children ?? <ChevronDownIcon aria-hidden="true" className="size-4" />}
    </NavigationMenuPrimitive.Icon>
  );
}

// Content slides in from the side of the trigger people moved to. Reduced motion keeps the fade.
export function NavigationMenuContent({
  className,
  ...props
}: NavigationMenuPrimitive.Content.Props): React.ReactElement {
  return (
    <NavigationMenuPrimitive.Content
      className={cn(
        'h-full p-1 transition-[opacity,translate] duration-[175ms,350ms] ease-[ease,cubic-bezier(0.22,1,0.36,1)] data-ending-style:opacity-0 data-starting-style:opacity-0 motion-safe:data-starting-style:data-[activation-direction=left]:-translate-x-1/3 motion-safe:data-starting-style:data-[activation-direction=right]:translate-x-1/3 motion-safe:data-ending-style:data-[activation-direction=left]:translate-x-1/3 motion-safe:data-ending-style:data-[activation-direction=right]:-translate-x-1/3',
        className
      )}
      data-slot="navigation-menu-content"
      {...props}
    />
  );
}

export function NavigationMenuLink({
  className,
  ...props
}: NavigationMenuPrimitive.Link.Props): React.ReactElement {
  return (
    <NavigationMenuPrimitive.Link
      className={cn(
        'block rounded-lg px-3 py-2 text-base text-foreground no-underline outline-none transition-colors hover:bg-accent focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-inset data-active:text-primary sm:text-sm',
        className
      )}
      data-slot="navigation-menu-link"
      {...props}
    />
  );
}

export function NavigationMenuViewport({
  className,
  ...props
}: NavigationMenuPrimitive.Viewport.Props): React.ReactElement {
  return (
    <NavigationMenuPrimitive.Viewport
      className={cn('relative size-full overflow-hidden', className)}
      data-slot="navigation-menu-viewport"
      {...props}
    />
  );
}

export function NavigationMenuPopup({
  className,
  children,
  side = 'bottom',
  align = 'start',
  sideOffset = 8,
  alignOffset = 0,
  collisionPadding = 8,
  collisionAvoidance = { side: 'none' },
  portalProps,
  ...props
}: NavigationMenuPrimitive.Popup.Props & {
  side?: NavigationMenuPrimitive.Positioner.Props['side'];
  align?: NavigationMenuPrimitive.Positioner.Props['align'];
  sideOffset?: number;
  alignOffset?: NavigationMenuPrimitive.Positioner.Props['alignOffset'];
  collisionPadding?: NavigationMenuPrimitive.Positioner.Props['collisionPadding'];
  collisionAvoidance?: NavigationMenuPrimitive.Positioner.Props['collisionAvoidance'];
  portalProps?: NavigationMenuPrimitive.Portal.Props;
}): React.ReactElement {
  return (
    <NavigationMenuPrimitive.Portal {...portalProps}>
      {/* The positioner's ::before fills the gap to the trigger, so the pointer can cross it
          without the menu closing. */}
      <NavigationMenuPrimitive.Positioner
        align={align}
        alignOffset={alignOffset}
        className="z-50 h-(--positioner-height) w-(--positioner-width) max-w-(--available-width) transition-[top,left,right,bottom] duration-350 ease-[cubic-bezier(0.22,1,0.36,1)] before:absolute before:content-[''] data-instant:transition-none data-[side=bottom]:before:inset-x-0 data-[side=bottom]:before:-top-(--gap) data-[side=bottom]:before:h-(--gap) data-[side=left]:before:inset-y-0 data-[side=left]:before:-right-(--gap) data-[side=left]:before:w-(--gap) data-[side=right]:before:inset-y-0 data-[side=right]:before:-left-(--gap) data-[side=right]:before:w-(--gap) data-[side=top]:before:inset-x-0 data-[side=top]:before:-bottom-(--gap) data-[side=top]:before:h-(--gap) motion-reduce:transition-none"
        collisionAvoidance={collisionAvoidance}
        collisionPadding={collisionPadding}
        data-slot="navigation-menu-positioner"
        side={side}
        sideOffset={sideOffset}
        style={{ '--gap': `${sideOffset}px` } as React.CSSProperties}
      >
        <NavigationMenuPrimitive.Popup
          className={cn(
            'relative h-(--popup-height) w-(--popup-width) origin-(--transform-origin) rounded-xl border bg-popover not-dark:bg-clip-padding text-popover-foreground shadow-lg/5 outline-none transition-[opacity,scale,width,height] duration-350 ease-[cubic-bezier(0.22,1,0.36,1)] before:pointer-events-none before:absolute before:inset-0 before:rounded-[calc(var(--radius-xl)-1px)] before:shadow-[0_1px_--theme(--color-black/4%)] data-ending-style:opacity-0 data-starting-style:opacity-0 data-ending-style:duration-150 motion-safe:data-ending-style:scale-98 motion-safe:data-starting-style:scale-98 motion-reduce:transition-opacity dark:before:shadow-[0_-1px_--theme(--color-white/6%)]',
            className
          )}
          data-slot="navigation-menu-popup"
          {...props}
        >
          {children ?? <NavigationMenuViewport />}
        </NavigationMenuPrimitive.Popup>
      </NavigationMenuPrimitive.Positioner>
    </NavigationMenuPrimitive.Portal>
  );
}

export { NavigationMenuPrimitive };
