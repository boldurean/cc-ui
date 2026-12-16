'use client';

import { Slider as SliderPrimitive } from '@base-ui/react/slider';
import * as React from 'react';
import { cn } from 'cn';

// The Paper inspector slider (owner, 10 December 2026, Paper Slider R1 · B): a 12 px pill track,
// a white 20 × 14 pill thumb flush with both ends, 24 × 18 below 640 px, and a gray fill up to
// the value. Gray, not Cobalt, so the one blue thing on a screen stays the main action.
// An invisible 24 × 24 area centered on the thumb makes it easy to grab and meets the 24 px
// target size (WCAG 2.5.8) while the thumb itself stays Paper-small. Under a coarse pointer the
// area grows to 44 × 44, the size a finger needs.
export function Slider({
  className,
  getAriaLabel,
  getAriaValueText,
  children,
  defaultValue,
  value,
  min = 0,
  max = 100,
  ...props
}: SliderPrimitive.Root.Props &
  Pick<SliderPrimitive.Thumb.Props, 'getAriaLabel' | 'getAriaValueText'>): React.ReactElement {
  const _values = React.useMemo(() => {
    if (value !== undefined) {
      return Array.isArray(value) ? value : [value];
    }
    if (defaultValue !== undefined) {
      return Array.isArray(defaultValue) ? defaultValue : [defaultValue];
    }
    return [min];
  }, [value, defaultValue, min]);

  return (
    <SliderPrimitive.Root
      className={cn('data-[orientation=horizontal]:w-full', className)}
      defaultValue={defaultValue}
      max={max}
      min={min}
      thumbAlignment="edge"
      value={value}
      {...props}
    >
      {children}
      <SliderPrimitive.Control
        className="flex touch-none select-none data-disabled:pointer-events-none data-[orientation=vertical]:h-full data-[orientation=vertical]:min-h-44 data-[orientation=horizontal]:w-full data-[orientation=horizontal]:min-w-44 data-[orientation=vertical]:flex-col data-disabled:opacity-64"
        data-slot="slider-control"
      >
        <SliderPrimitive.Track
          className="relative grow select-none before:absolute before:inset-0 before:rounded-full before:bg-input data-[orientation=horizontal]:h-3 data-[orientation=vertical]:h-full data-[orientation=horizontal]:w-full data-[orientation=vertical]:w-3"
          data-slot="slider-track"
        >
          <SliderPrimitive.Indicator
            className="select-none rounded-full bg-foreground/16"
            data-slot="slider-indicator"
          />
          {Array.from({ length: _values.length }, (_, index) => (
            <SliderPrimitive.Thumb
              className="block h-4.5 w-6 shrink-0 select-none rounded-full border border-input bg-white data-[orientation=vertical]:h-6 data-[orientation=vertical]:w-4.5 sm:h-3.5 sm:w-5 sm:data-[orientation=vertical]:h-5 sm:data-[orientation=vertical]:w-3.5 not-dark:bg-clip-padding shadow-xs/5 outline-hidden transition-[box-shadow,scale] before:absolute before:inset-0 before:rounded-full before:shadow-[0_1px_--theme(--color-black/4%)] after:absolute after:top-1/2 after:left-1/2 after:size-6 after:-translate-x-1/2 after:-translate-y-1/2 pointer-coarse:after:size-11 has-focus-visible:ring-2 has-focus-visible:ring-ring has-focus-visible:ring-offset-1 has-focus-visible:ring-offset-background data-dragging:scale-120 dark:border-background [:has(*:focus-visible),[data-dragging]]:shadow-none"
              data-slot="slider-thumb"
              getAriaLabel={getAriaLabel}
              getAriaValueText={getAriaValueText}
              index={index}
              key={String(index)}
            />
          ))}
        </SliderPrimitive.Track>
      </SliderPrimitive.Control>
    </SliderPrimitive.Root>
  );
}

export function SliderValue({
  className,
  ...props
}: SliderPrimitive.Value.Props): React.ReactElement {
  return (
    <SliderPrimitive.Value
      className={cn('flex justify-end text-sm', className)}
      data-slot="slider-value"
      {...props}
    />
  );
}

export { SliderPrimitive };
