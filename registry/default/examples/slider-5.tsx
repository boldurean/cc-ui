import { cn } from 'cn';
import { Field, FieldLabel } from '@/registry/default/ui/field';
import { Slider, SliderValue } from '@/registry/default/ui/slider';

const months = { style: 'unit', unit: 'month', unitDisplay: 'long' } as const;
const max = 12;
const skipInterval = 2;
const ticks = Array.from({ length: max + 1 }, (_, value) => value);

export function Slider5() {
  return (
    <Field>
      <Slider defaultValue={5} format={months} locale="en" max={max}>
        <div className="mb-2 flex items-center justify-between gap-1">
          <FieldLabel className="font-medium text-sm">Extra warranty</FieldLabel>
          <SliderValue />
        </div>
      </Slider>
      <fieldset
        aria-label="Scale from 0 to 12 months"
        className="mt-1 flex w-full items-center justify-between gap-1 px-2.5 font-medium text-muted-foreground text-xs"
      >
        {ticks.map((tick) => (
          <span className="flex w-0 flex-col items-center justify-center gap-2" key={tick}>
            <span
              className={cn(
                'h-1 w-px bg-muted-foreground/72',
                tick % skipInterval !== 0 && 'h-0.5'
              )}
            />
            <span className={cn(tick % skipInterval !== 0 && 'opacity-0')}>{tick}</span>
          </span>
        ))}
      </fieldset>
    </Field>
  );
}
