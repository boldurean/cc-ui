import { Field, FieldDescription, FieldLabel } from '@/registry/default/ui/field';
import { Slider, SliderValue } from '@/registry/default/ui/slider';

const gigabytes = { style: 'unit', unit: 'gigabyte' } as const;

// A rough size is enough here, so the value moves in tens. Page Up, Page Down or Shift with an
// arrow key moves 50.
export const Slider24 = () => (
  <Field>
    <Slider
      defaultValue={40}
      format={gigabytes}
      largeStep={50}
      locale="en"
      max={200}
      min={10}
      step={10}
    >
      <div className="mb-2 flex items-center justify-between gap-1">
        <FieldLabel className="font-medium text-sm">Space for backups</FieldLabel>
        <SliderValue />
      </div>
    </Slider>
    <FieldDescription>Steps of 10 GB. Shift with an arrow key moves 50 GB.</FieldDescription>
  </Field>
);
