'use client';

import { Fieldset, FieldsetLegend } from '@/registry/default/ui/fieldset';
import { Slider, SliderValue } from '@/registry/default/ui/slider';

const euros = { style: 'currency', currency: 'EUR', maximumFractionDigits: 0 } as const;

export function Slider7() {
  return (
    <Fieldset>
      <Slider
        getAriaLabel={(index) => (index === 0 ? 'Minimum price' : 'Maximum price')}
        defaultValue={[25, 75]}
        format={euros}
        locale="en"
      >
        <div className="mb-2 flex items-center justify-between gap-1">
          <FieldsetLegend className="font-medium text-sm">Price</FieldsetLegend>
          <SliderValue />
        </div>
      </Slider>
    </Fieldset>
  );
}
