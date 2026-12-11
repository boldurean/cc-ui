'use client';

import { Slider } from '@/registry/default/ui/slider';

export function Slider1() {
  return <Slider getAriaLabel={() => 'Value'} defaultValue={50} />;
}
