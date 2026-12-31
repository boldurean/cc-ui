'use client';

import { SegmentedControl, SegmentedControlItem } from '@/registry/default/ui/segmented-control';
import { TogglePrimitive } from '@/registry/default/ui/toggle';
import { ToggleGroupPrimitive } from '@/registry/default/ui/toggle-group';

const states = ['Open', 'Late', 'Closed'];

export const SegmentedControlFilter = () => (
  <SegmentedControl
    aria-label="Orders to show"
    render={<ToggleGroupPrimitive defaultValue={['Late']} />}
  >
    {states.map((state) => (
      <SegmentedControlItem key={state} render={<TogglePrimitive value={state} />}>
        {state}
      </SegmentedControlItem>
    ))}
  </SegmentedControl>
);
