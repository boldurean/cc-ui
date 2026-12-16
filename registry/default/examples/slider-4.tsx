import { Field, FieldLabel } from '@/registry/default/ui/field';
import { Slider, SliderValue } from '@/registry/default/ui/slider';

const gigabytes = { style: 'unit', unit: 'gigabyte' } as const;

export function Slider4() {
  return (
    <Field>
      <Slider defaultValue={15} format={gigabytes} locale="en" max={35} min={5}>
        <div className="mb-2 flex items-center justify-between gap-1">
          <FieldLabel className="font-medium text-sm">Storage</FieldLabel>
          <SliderValue />
        </div>
      </Slider>
      <fieldset
        aria-label="Storage size reference values"
        className="mt-2 flex w-full items-center justify-between gap-1 font-medium text-muted-foreground text-xs"
      >
        <span>5 GB</span>
        <span>20 GB</span>
        <span>35 GB</span>
      </fieldset>
    </Field>
  );
}
