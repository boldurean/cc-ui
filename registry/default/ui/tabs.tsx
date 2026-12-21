'use client';

import { ScrollArea as ScrollAreaPrimitive } from '@base-ui/react/scroll-area';
import { Tabs as TabsPrimitive } from '@base-ui/react/tabs';
import * as React from 'react';
import { bringIntoView } from '@/registry/default/lib/focus';
import { cn } from 'cn';
import {
  type SegmentedControlSize,
  segmentedControlIndicatorSurfaceClassName,
  segmentedControlItemLayoutClassName,
  segmentedControlItemSizeClassNames,
} from '@/registry/default/ui/segmented-control';

type TabsVariant = 'default' | 'underline';
type TabsSize = SegmentedControlSize;

const TabsListContext: React.Context<TabsSize> = React.createContext<TabsSize>('default');

export function Tabs({ className, ...props }: TabsPrimitive.Root.Props): React.ReactElement {
  return (
    <TabsPrimitive.Root
      className={cn('flex flex-col gap-2 data-[orientation=vertical]:flex-row', className)}
      data-slot="tabs"
      {...props}
    />
  );
}

// A press on a tab that is half out of view moves the whole of it in.
const showWholeTab = ({ target }: React.MouseEvent<HTMLElement>) =>
  target instanceof Element &&
  target.closest('[role=tab]')?.scrollIntoView({ block: 'nearest', inline: 'nearest' });

// A row of tabs wider than its place scrolls sideways and fades at the edge that has more. It never
// moves up and down. The padding keeps focus rings, the thumb's shadow and the underline inside the
// scrolling box, and the margin takes that padding back.
const TabsScroller = ({ children }: { children: React.ReactNode }) => (
  <ScrollAreaPrimitive.Root
    className="-m-1 min-w-0 in-data-[orientation=vertical]:shrink-0"
    data-slot="tabs-scroller"
  >
    <ScrollAreaPrimitive.Viewport
      className="h-full scroll-p-1 p-1 [--fade-size:1.5rem] in-data-[orientation=horizontal]:scroll-px-6 in-data-[orientation=horizontal]:overflow-y-hidden! mask-l-from-[calc(100%-min(var(--fade-size),var(--scroll-area-overflow-x-start)))] mask-r-from-[calc(100%-min(var(--fade-size),var(--scroll-area-overflow-x-end)))]"
      onClick={showWholeTab}
      onFocus={bringIntoView}
      tabIndex={-1}
    >
      {children}
    </ScrollAreaPrimitive.Viewport>
  </ScrollAreaPrimitive.Root>
);

export function TabsList({
  variant = 'default',
  size = 'default',
  className,
  children,
  ...props
}: TabsPrimitive.List.Props & {
  size?: TabsSize;
  variant?: TabsVariant;
}): React.ReactElement {
  return (
    <TabsScroller>
      <TabsPrimitive.List
        className={cn(
          'relative z-0 flex w-fit items-center justify-center gap-x-0.5 text-muted-foreground',
          'data-[orientation=vertical]:flex-col',
          variant === 'default'
            ? 'rounded-lg bg-muted p-0.5'
            : 'data-[orientation=vertical]:px-1 data-[orientation=horizontal]:py-1 *:data-[slot=tabs-tab]:hover:bg-accent',
          className
        )}
        data-size={size}
        data-slot="tabs-list"
        {...props}
      >
        <TabsListContext.Provider value={size}>{children}</TabsListContext.Provider>
        <TabsPrimitive.Indicator
          className={cn(
            'absolute bottom-0 left-0 h-(--active-tab-height) w-(--active-tab-width) translate-x-(--active-tab-left) -translate-y-(--active-tab-bottom) transition-[width,translate] duration-200 ease-in-out motion-reduce:transition-none',
            variant === 'underline'
              ? 'z-10 bg-primary data-[orientation=horizontal]:h-0.5 data-[orientation=vertical]:w-0.5 data-[orientation=vertical]:-translate-x-px data-[orientation=horizontal]:translate-y-px'
              : cn('-z-1', segmentedControlIndicatorSurfaceClassName)
          )}
          data-slot="tab-indicator"
        />
      </TabsPrimitive.List>
    </TabsScroller>
  );
}

export function TabsTab({
  className,
  size,
  ...props
}: TabsPrimitive.Tab.Props & {
  size?: TabsSize;
}): React.ReactElement {
  const contextSize: TabsSize = React.useContext(TabsListContext);
  const resolvedSize: TabsSize = size ?? contextSize;

  return (
    <TabsPrimitive.Tab
      className={cn(
        'relative flex shrink-0 grow cursor-pointer items-center justify-center whitespace-nowrap rounded-md border border-transparent font-medium text-base outline-none transition-[color,background-color,box-shadow] hover:text-foreground focus-visible:ring-2 focus-visible:ring-ring data-disabled:pointer-events-none data-[orientation=vertical]:w-full data-[orientation=vertical]:justify-start data-active:text-foreground data-disabled:opacity-64 sm:text-sm',
        segmentedControlItemLayoutClassName,
        segmentedControlItemSizeClassNames[resolvedSize],
        className
      )}
      data-size={resolvedSize}
      data-slot="tabs-tab"
      {...props}
    />
  );
}

export function TabsPanel({ className, ...props }: TabsPrimitive.Panel.Props): React.ReactElement {
  return (
    <TabsPrimitive.Panel
      // The old panel goes at once. It would stand under the new one for a frame otherwise, and the
      // page below would jump.
      className={cn('flex-1 outline-none data-ending-style:hidden', className)}
      data-slot="tabs-content"
      {...props}
    />
  );
}

export {
  TabsPrimitive,
  TabsTab as TabsTrigger,
  TabsPanel as TabsContent,
  type TabsSize,
  type TabsVariant,
};
