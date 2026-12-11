'use client';

import { Slider } from '@/registry/default/ui/slider';

export function Slider7() {
  return (
    <Slider
      getAriaLabel={(index) => (index === 0 ? 'Minimum value' : 'Maximum value')}
      defaultValue={[25, 75]}
    />
  );
}
