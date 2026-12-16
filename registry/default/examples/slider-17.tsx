import { Field, FieldLabel } from '@/registry/default/ui/field';
import { Slider, SliderValue } from '@/registry/default/ui/slider';

const percent = { style: 'unit', unit: 'percent' } as const;

export function Slider17() {
  return (
    <Field className="items-center">
      <Slider
        className="flex flex-col items-center gap-2"
        defaultValue={50}
        format={percent}
        locale="en"
        orientation="vertical"
      >
        <FieldLabel className="font-medium text-sm">Volume</FieldLabel>
        <SliderValue />
      </Slider>
    </Field>
  );
}
