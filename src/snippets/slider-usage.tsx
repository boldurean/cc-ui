import { Field, FieldLabel } from '@/registry/default/ui/field';
import { Slider, SliderValue } from '@/registry/default/ui/slider';

const celsius = { style: 'unit', unit: 'celsius' } as const;

export const HeatAlert = () => (
  <Field name="threshold">
    <Slider defaultValue={27} format={celsius} locale="en" max={40} min={15}>
      <div className="mb-2 flex items-center justify-between gap-1">
        <FieldLabel>Alert above</FieldLabel>
        <SliderValue />
      </div>
    </Slider>
  </Field>
);
