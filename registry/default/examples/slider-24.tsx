import { Field, FieldDescription, FieldLabel } from '@/registry/default/ui/field';
import { Slider, SliderValue } from '@/registry/default/ui/slider';

// Boxes hold 10 units, so the value moves in tens. Page Up, Page Down or Shift with an arrow
// key moves a whole pallet of 50.
export const Slider24 = () => (
  <Field>
    <Slider defaultValue={40} largeStep={50} max={200} min={10} step={10}>
      <div className="mb-2 flex items-center justify-between gap-1">
        <FieldLabel className="font-medium text-sm">Order quantity</FieldLabel>
        <SliderValue />
      </div>
    </Slider>
    <FieldDescription>Steps of 10. Shift with an arrow key moves 50.</FieldDescription>
  </Field>
);
