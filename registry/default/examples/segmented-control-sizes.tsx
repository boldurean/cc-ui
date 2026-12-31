'use client';

import { RadioGroupPrimitive, RadioPrimitive } from '@/registry/default/ui/radio-group';
import { SegmentedControl, SegmentedControlItem } from '@/registry/default/ui/segmented-control';

const sizes = ['sm', 'default', 'lg'] as const;

export const SegmentedControlSizes = () => (
  <div className="flex flex-col items-center gap-5">
    {sizes.map((size) => (
      <SegmentedControl
        aria-label="Billing period"
        key={size}
        render={<RadioGroupPrimitive defaultValue="monthly" />}
        size={size}
      >
        <SegmentedControlItem className="grow" render={<RadioPrimitive.Root value="monthly" />}>
          Monthly
        </SegmentedControlItem>
        <SegmentedControlItem className="grow" render={<RadioPrimitive.Root value="yearly" />}>
          Yearly
        </SegmentedControlItem>
      </SegmentedControl>
    ))}
  </div>
);
