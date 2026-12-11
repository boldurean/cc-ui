'use client';

import { cn } from 'cn';
import { Slider } from '@/registry/default/ui/slider';

const max = 12;
const skipInterval = 2;
const ticks = Array.from({ length: max + 1 }, (_, value) => value);

export function Slider5() {
  return (
    <div>
      <Slider getAriaLabel={() => 'Value selector'} defaultValue={5} max={max} />
      <fieldset
        aria-label="Value scale from 0 to 12"
        className="mt-3 flex w-full items-center justify-between gap-1 px-2.5 font-medium text-muted-foreground text-xs"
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
    </div>
  );
}
