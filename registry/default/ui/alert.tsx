import { cva, type VariantProps } from 'class-variance-authority';
import type * as React from 'react';
import { cn } from 'cn';

// An alert with buttons measures itself, so the window plays no part. One button stands beside the text
// from 384 px, two or more from 448 px. Below that they go under it. A container query sees only the
// room inside the padding and the edge, so the classes say 22.125rem and 26.125rem. A container has no
// width of its own to give, so a parent that fits its content gets 12rem and the padding from it.
const alertVariants = cva(
  'has-data-[slot=alert-action]:@container/alert has-data-[slot=alert-action]:[contain-intrinsic-inline-size:12rem] relative grid w-full items-start gap-x-2 gap-y-0.5 rounded-xl border px-3.5 py-3 text-card-foreground text-sm has-[>svg]:has-data-[slot=alert-action]:grid-cols-[calc(var(--spacing)*4)_1fr_auto] has-[>svg]:grid-cols-[calc(var(--spacing)*4)_1fr] has-data-[slot=alert-action]:grid-cols-[1fr_auto] has-[>svg]:gap-x-2 [&>svg]:h-lh [&>svg]:w-4',
  {
    defaultVariants: {
      variant: 'default',
    },
    variants: {
      variant: {
        default: 'bg-transparent dark:bg-input/32 [&>svg]:text-muted-foreground',
        error: 'border-destructive/32 bg-destructive/4 [&>svg]:text-destructive',
        info: 'border-info/32 bg-info/4 [&>svg]:text-info',
        success: 'border-success/32 bg-success/4 [&>svg]:text-success',
        warning: 'border-warning/32 bg-warning/4 [&>svg]:text-warning',
      },
    },
  }
);

export function Alert({
  className,
  variant,
  ...props
}: React.ComponentProps<'div'> & VariantProps<typeof alertVariants>): React.ReactElement {
  return (
    <div
      className={cn(alertVariants({ variant }), className)}
      data-slot="alert"
      role="alert"
      {...props}
    />
  );
}

export function AlertTitle({
  className,
  ...props
}: React.ComponentProps<'div'>): React.ReactElement {
  return (
    <div
      className={cn('font-medium [svg~&]:col-start-2', className)}
      data-slot="alert-title"
      {...props}
    />
  );
}

export function AlertDescription({
  className,
  ...props
}: React.ComponentProps<'div'>): React.ReactElement {
  return (
    <div
      className={cn(
        'flex flex-col gap-2.5 text-muted-foreground @max-[26.125rem]/alert:[[data-slot=alert-title]:first-child~&]:col-start-1 [svg~&]:col-start-2',
        className
      )}
      data-slot="alert-description"
      {...props}
    />
  );
}

export function AlertAction({
  className,
  ...props
}: React.ComponentProps<'div'>): React.ReactElement {
  return (
    <div
      className={cn(
        'col-span-full flex flex-wrap justify-end gap-1 self-center pt-2 @min-[26.125rem]/alert:pt-0 @min-[26.125rem]/alert:[grid-area:1/-2/3/-1] @min-[22.125rem]/alert:not-has-[>:is(a,button)~:is(a,button)]:pt-0 @min-[22.125rem]/alert:not-has-[>:is(a,button)~:is(a,button)]:[grid-area:1/-2/3/-1]',
        className
      )}
      data-slot="alert-action"
      {...props}
    />
  );
}
