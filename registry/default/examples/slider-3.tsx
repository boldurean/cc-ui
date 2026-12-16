import { Field, FieldLabel } from '@/registry/default/ui/field';
import { Slider, SliderValue } from '@/registry/default/ui/slider';

const percent = { style: 'unit', unit: 'percent' } as const;

export function Slider3() {
  return (
    <Field disabled>
      <Slider defaultValue={50} format={percent} locale="en">
        <div className="mb-2 flex items-center justify-between gap-1">
          <FieldLabel className="font-medium text-sm">Volume</FieldLabel>
          <SliderValue />
        </div>
      </Slider>
    </Field>
  );
}
