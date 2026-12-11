import { RadioGroupPrimitive, RadioPrimitive } from '@/registry/default/ui/radio-group';
import { SegmentedControl, SegmentedControlItem } from '@/registry/default/ui/segmented-control';

export const StockView = () => (
  <SegmentedControl aria-label="Stock view" render={<RadioGroupPrimitive defaultValue="list" />}>
    <SegmentedControlItem render={<RadioPrimitive.Root value="list" />}>List</SegmentedControlItem>
    <SegmentedControlItem render={<RadioPrimitive.Root value="map" />}>Map</SegmentedControlItem>
  </SegmentedControl>
);
