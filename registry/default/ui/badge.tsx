'use client';

import { mergeProps } from '@base-ui/react/merge-props';
import { useRender } from '@base-ui/react/use-render';
import { cva, type VariantProps } from 'class-variance-authority';
import type React from 'react';
import { cn } from 'cn';

export const badgeVariants = cva(
  "relative inline-flex shrink-0 items-center justify-center gap-1 whitespace-nowrap rounded-sm border border-transparent font-medium outline-hidden transition-shadow focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-1 focus-visible:ring-offset-background disabled:pointer-events-none disabled:opacity-64 [&_svg:not([class*='opacity-'])]:opacity-80 [&_svg:not([class*='size-'])]:size-3.5 sm:[&_svg:not([class*='size-'])]:size-3 [&_svg]:pointer-events-none [&_svg]:shrink-0 [button&,a&]:cursor-pointer [button&,a&]:pointer-coarse:after:absolute [button&,a&]:pointer-coarse:after:size-full [button&,a&]:pointer-coarse:after:min-h-11 [button&,a&]:pointer-coarse:after:min-w-11",
  {
    defaultVariants: {
      size: 'default',
      variant: 'default',
    },
    variants: {
      size: {
        default:
          'h-5.5 min-w-5.5 px-[calc(--spacing(1)-1px)] text-sm sm:h-4.5 sm:min-w-4.5 sm:text-xs',
        lg: 'h-6.5 min-w-6.5 px-[calc(--spacing(1.5)-1px)] text-base sm:h-5.5 sm:min-w-5.5 sm:text-sm',
        sm: 'h-5 min-w-5 rounded-[.25rem] px-[calc(--spacing(1)-1px)] text-xs sm:h-4 sm:min-w-4 sm:text-[.6875rem]',
      },
      variant: {
        default: 'bg-primary text-primary-foreground [button&,a&]:hover:bg-primary/90',
        destructive: 'bg-destructive text-white [button&,a&]:hover:bg-destructive/90',
        error: 'bg-destructive/8 text-destructive-foreground dark:bg-destructive/16',
        info: 'bg-info/8 text-info-foreground dark:bg-info/16',
        outline:
          'border-input bg-background text-foreground dark:bg-input/32 [button&,a&]:hover:bg-accent/50 dark:[button&,a&]:hover:bg-input/48',
        secondary: 'bg-secondary text-secondary-foreground [button&,a&]:hover:bg-secondary/90',
        success: 'bg-success/8 text-success-foreground dark:bg-success/16',
        warning: 'bg-warning/8 text-warning-foreground dark:bg-warning/16',
        // Colors that only tell kinds apart, such as where stock came from. They carry no meaning of
        // good or bad, so states keep the tones above.
        cobalt:
          'bg-cobalt-500/12 text-cobalt-700 dark:bg-cobalt-400/16 dark:text-cobalt-300 [button&,a&]:hover:bg-cobalt-500/20 dark:[button&,a&]:hover:bg-cobalt-400/24',
        azure:
          'bg-azure-500/12 text-azure-700 dark:bg-azure-400/16 dark:text-azure-300 [button&,a&]:hover:bg-azure-500/20 dark:[button&,a&]:hover:bg-azure-400/24',
        iris: 'bg-iris-500/12 text-iris-700 dark:bg-iris-400/16 dark:text-iris-300 [button&,a&]:hover:bg-iris-500/20 dark:[button&,a&]:hover:bg-iris-400/24',
        jade: 'bg-jade-500/12 text-jade-700 dark:bg-jade-400/16 dark:text-jade-300 [button&,a&]:hover:bg-jade-500/20 dark:[button&,a&]:hover:bg-jade-400/24',
        ember:
          'bg-ember-400/12 text-ember-700 dark:bg-ember-300/16 dark:text-ember-300 [button&,a&]:hover:bg-ember-400/20 dark:[button&,a&]:hover:bg-ember-300/24',
        citron:
          'bg-citron-400/12 text-citron-700 dark:bg-citron-300/16 dark:text-citron-300 [button&,a&]:hover:bg-citron-400/20 dark:[button&,a&]:hover:bg-citron-300/24',
      },
    },
  }
);

export interface BadgeProps extends useRender.ComponentProps<'span'> {
  variant?: VariantProps<typeof badgeVariants>['variant'];
  size?: VariantProps<typeof badgeVariants>['size'];
}

export function Badge({
  className,
  variant,
  size,
  render,
  ...props
}: BadgeProps): React.ReactElement {
  const defaultProps = {
    className: cn(badgeVariants({ className, size, variant })),
    'data-slot': 'badge',
  };

  return useRender({
    defaultTagName: 'span',
    props: mergeProps<'span'>(defaultProps, props),
    render,
  });
}
