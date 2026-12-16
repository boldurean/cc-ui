import { Field, FieldLabel } from '@/registry/default/ui/field';
import { Slider, SliderValue } from '@/registry/default/ui/slider';

const euros = { style: 'currency', currency: 'EUR', maximumFractionDigits: 0 } as const;

export function Slider2() {
  return (
    <Field>
      <Slider defaultValue={1200} format={euros} locale="en" max={2000} min={500} step={50}>
        <div className="mb-2 flex items-center justify-between gap-1">
          <FieldLabel className="font-medium text-sm">Budget for a laptop</FieldLabel>
          <SliderValue />
        </div>
      </Slider>
    </Field>
  );
}
