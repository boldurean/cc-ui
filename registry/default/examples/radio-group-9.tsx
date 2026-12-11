'use client';

import { RadioGroupPrimitive, RadioPrimitive } from '@/registry/default/ui/radio-group';
import { SegmentedControl, SegmentedControlItem } from '@/registry/default/ui/segmented-control';

export function RadioGroup9() {
  return (
    <SegmentedControl
      aria-label="Billing period"
      render={<RadioGroupPrimitive defaultValue="monthly" />}
      size="lg"
    >
      <SegmentedControlItem className="grow" render={<RadioPrimitive.Root value="monthly" />}>
        Monthly
      </SegmentedControlItem>
      <SegmentedControlItem className="grow" render={<RadioPrimitive.Root value="yearly" />}>
        Yearly
      </SegmentedControlItem>
    </SegmentedControl>
  );
}
