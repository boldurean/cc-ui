import { cn } from 'cn';
import { Field, FieldLabel } from '@/registry/default/ui/field';
import { Slider, SliderValue } from '@/registry/default/ui/slider';

const gigabytes = { style: 'unit', unit: 'gigabyte' } as const;
const months = { style: 'unit', unit: 'month', unitDisplay: 'long' } as const;
const year = Array.from({ length: 13 }, (_, month) => month);

const Tick = ({ month }: { month: number }) => {
  const isBetween = month % 2 !== 0;

  return (
    <span className="flex w-0 flex-col items-center gap-2">
      <span className={cn('w-px bg-muted-foreground/72', isBetween ? 'h-0.5' : 'h-1')} />
      <span className={cn(isBetween && 'opacity-0')}>{month}</span>
    </span>
  );
};

export const SliderScale = () => (
  <div className="flex flex-col gap-8">
    <Field>
      <Slider defaultValue={15} format={gigabytes} locale="en" max={35} min={5}>
        <div className="mb-2 flex items-center justify-between gap-1">
          <FieldLabel className="font-medium text-sm">Storage</FieldLabel>
          <SliderValue />
        </div>
      </Slider>
      <div
        aria-hidden="true"
        className="mt-2 flex w-full items-center justify-between font-medium text-muted-foreground text-xs"
      >
        <span>5 GB</span>
        <span>20 GB</span>
        <span>35 GB</span>
      </div>
    </Field>
    <Field>
      <Slider defaultValue={5} format={months} locale="en" max={12}>
        <div className="mb-2 flex items-center justify-between gap-1">
          <FieldLabel className="font-medium text-sm">Extra warranty</FieldLabel>
          <SliderValue />
        </div>
      </Slider>
      <div
        aria-hidden="true"
        className="mt-1 flex w-full justify-between px-2.5 font-medium text-muted-foreground text-xs"
      >
        {year.map((month) => (
          <Tick key={month} month={month} />
        ))}
      </div>
    </Field>
  </div>
);
