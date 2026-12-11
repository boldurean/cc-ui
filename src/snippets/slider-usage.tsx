import { Field, FieldLabel } from '@/registry/default/ui/field';
import { Slider, SliderValue } from '@/registry/default/ui/slider';

export const StockAlert = () => (
  <Field name="threshold">
    <Slider defaultValue={20} max={100} step={5}>
      <div className="mb-2 flex items-center justify-between gap-1">
        <FieldLabel>Alert below</FieldLabel>
        <SliderValue />
      </div>
    </Slider>
  </Field>
);
