'use client';

import { cva, type VariantProps } from 'class-variance-authority';
import type { ReactNode } from 'react';
import { EngineButton, type EngineButtonProps } from '@/registry/default/lib/engine';
import { cn } from 'cn';
import { Loader } from '@/registry/default/ui/loader';

// Radius follows our ladder at 28 px: sm and icon-sm take rounded-md (8), so corners nest. Neutral grays throughout, Navy for the darkest ink (owner, 10 December
// 2026). The icon and label slots lay out the content, and loading shows the Paper Loader.
export const buttonVariants = cva(
  [
    'relative inline-flex shrink-0 cursor-pointer items-center justify-center gap-2 whitespace-nowrap rounded-lg border font-medium text-base outline-none sm:text-sm',
    // Pressing shrinks the button to 97%, so it feels pushed in. Links stay still, and so does a button
    // that opens a popup next to itself: the popup takes its width and its place from the button, so it
    // would open too narrow and grow. A dialog, a sheet or a drawer stands on its own and changes nothing.
    'transition-[box-shadow,scale] duration-100 ease-out motion-reduce:transition-none [-webkit-tap-highlight-color:transparent]',
    'active:not-data-disabled:not-data-loading:not-[[aria-haspopup]:not([data-slot$=dialog-trigger],[data-slot=sheet-trigger],[data-slot=drawer-trigger])]:scale-[0.97]',
    'before:pointer-events-none before:absolute before:inset-0 before:rounded-[calc(var(--radius-lg)-1px)]',
    'pointer-coarse:after:absolute pointer-coarse:after:size-full pointer-coarse:after:min-h-11 pointer-coarse:after:min-w-11',
    'focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-1 focus-visible:ring-offset-background',
    // data-disabled is the look of a button that is off but keeps its focus, so a tooltip can say why.
    'disabled:pointer-events-none disabled:opacity-64 data-disabled:opacity-64',
    // Loading hides the icon and label with opacity, not visibility: hidden. Opacity keeps them in
    // the accessibility tree, so a screen reader still reads "Save, button, dimmed" while it runs.
    'data-loading:select-none data-loading:*:data-[slot=button-icon]:opacity-0 data-loading:*:data-[slot=button-label]:opacity-0',
    "[&_svg:not([class*='opacity-'])]:opacity-80 [&_svg:not([class*='size-'])]:size-4.5 sm:[&_svg:not([class*='size-'])]:size-4 [&_svg]:pointer-events-none [&_svg]:-mx-0.5 [&_svg]:shrink-0",
    // Icons come inside children, so the label lays them out with the button's own gap.
    '*:data-[slot=button-label]:inline-flex *:data-[slot=button-label]:items-center *:data-[slot=button-label]:gap-[inherit]',
    '*:data-[slot=button-icon]:inline-flex *:data-[slot=button-icon]:shrink-0',
  ],
  {
    variants: {
      variant: {
        default:
          'not-disabled:inset-shadow-[0_1px_--theme(--color-white/16%)] border-primary bg-primary text-primary-foreground shadow-primary/24 shadow-xs hover:bg-primary/90 data-pressed:bg-primary/90 *:data-[slot=button-loading-indicator]:text-primary-foreground [:active,[data-pressed]]:inset-shadow-[0_1px_--theme(--color-black/8%)] [:disabled,:active,[data-pressed]]:shadow-none',
        destructive:
          'not-disabled:inset-shadow-[0_1px_--theme(--color-white/16%)] border-destructive bg-destructive text-white shadow-destructive/24 shadow-xs hover:bg-destructive/90 data-pressed:bg-destructive/90 *:data-[slot=button-loading-indicator]:text-white [:active,[data-pressed]]:inset-shadow-[0_1px_--theme(--color-black/8%)] [:disabled,:active,[data-pressed]]:shadow-none',
        'destructive-outline':
          'border-input bg-popover not-dark:bg-clip-padding text-destructive-foreground shadow-xs/5 not-disabled:not-active:not-data-pressed:before:shadow-[0_1px_--theme(--color-black/4%)] hover:border-destructive/32 hover:bg-destructive/4 data-pressed:border-destructive/32 data-pressed:bg-destructive/4 *:data-[slot=button-loading-indicator]:text-foreground dark:bg-input/32 dark:not-disabled:before:shadow-[0_-1px_--theme(--color-white/2%)] dark:not-disabled:not-active:not-data-pressed:before:shadow-[0_-1px_--theme(--color-white/6%)] [:disabled,:active,[data-pressed]]:shadow-none',
        ghost:
          'border-transparent text-foreground hover:bg-accent data-pressed:bg-accent *:data-[slot=button-loading-indicator]:text-foreground',
        link: 'border-transparent text-foreground underline-offset-4 hover:underline data-pressed:underline active:not-data-disabled:not-data-loading:not-[[aria-haspopup]:not([data-slot$=dialog-trigger],[data-slot=sheet-trigger],[data-slot=drawer-trigger])]:scale-100 *:data-[slot=button-loading-indicator]:text-foreground',
        outline:
          'border-input bg-popover not-dark:bg-clip-padding text-foreground shadow-xs/5 not-disabled:not-active:not-data-pressed:before:shadow-[0_1px_--theme(--color-black/4%)] hover:bg-accent/50 data-pressed:bg-accent/50 *:data-[slot=button-loading-indicator]:text-foreground dark:bg-input/32 dark:data-pressed:bg-input/64 dark:hover:bg-input/64 dark:not-disabled:before:shadow-[0_-1px_--theme(--color-white/2%)] dark:not-disabled:not-active:not-data-pressed:before:shadow-[0_-1px_--theme(--color-white/6%)] [:disabled,:active,[data-pressed]]:shadow-none',
        secondary:
          'border-transparent bg-secondary text-secondary-foreground hover:bg-secondary/90 data-pressed:bg-secondary/90 *:data-[slot=button-loading-indicator]:text-secondary-foreground [:active,[data-pressed]]:bg-secondary/80',
      },
      size: {
        default: 'h-9 px-[calc(--spacing(3)-1px)] sm:h-8',
        icon: 'size-9 sm:size-8',
        'icon-lg': 'size-10 sm:size-9',
        'icon-sm': 'size-8 rounded-md before:rounded-[calc(var(--radius-md)-1px)] sm:size-7',
        'icon-xl':
          "size-11 sm:size-10 [&_svg:not([class*='size-'])]:size-5 sm:[&_svg:not([class*='size-'])]:size-4.5",
        'icon-xs':
          "size-7 rounded-md before:rounded-[calc(var(--radius-md)-1px)] sm:size-6 not-in-data-[slot=input-group]:[&_svg:not([class*='size-'])]:size-4 sm:not-in-data-[slot=input-group]:[&_svg:not([class*='size-'])]:size-3.5",
        lg: 'h-10 px-[calc(--spacing(3.5)-1px)] sm:h-9',
        sm: 'h-8 gap-1.5 rounded-md px-[calc(--spacing(2.5)-1px)] before:rounded-[calc(var(--radius-md)-1px)] sm:h-7',
        xl: "h-11 px-[calc(--spacing(4)-1px)] text-lg sm:h-10 sm:text-base [&_svg:not([class*='size-'])]:size-5 sm:[&_svg:not([class*='size-'])]:size-4.5",
        xs: "h-7 gap-1 rounded-md px-[calc(--spacing(2)-1px)] text-sm before:rounded-[calc(var(--radius-md)-1px)] sm:h-6 sm:text-xs [&_svg:not([class*='size-'])]:size-4 sm:[&_svg:not([class*='size-'])]:size-3.5",
      },
    },
    defaultVariants: {
      variant: 'default',
      size: 'default',
    },
  }
);

type ButtonProps = Omit<EngineButtonProps, 'className'> &
  VariantProps<typeof buttonVariants> & {
    className?: string;
    icon?: ReactNode;
    loading?: boolean;
  };

export const Button = ({
  variant,
  size,
  icon,
  loading = false,
  disabled = false,
  className,
  children,
  ...props
}: ButtonProps) => (
  <EngineButton
    disabled={disabled || loading}
    data-slot="button"
    data-variant={variant ?? 'default'}
    data-loading={loading ? '' : undefined}
    // Only while it loads. An undefined here would wipe out what the engine says for a button that
    // is off but keeps its focus.
    {...(loading ? { 'aria-disabled': true } : {})}
    className={cn(buttonVariants({ variant, size }), className)}
    {...props}
  >
    {icon === undefined ? null : <span data-slot="button-icon">{icon}</span>}
    <span data-slot="button-label">{children}</span>
    {loading ? (
      <Loader
        size="compact"
        aria-hidden="true"
        data-slot="button-loading-indicator"
        className="pointer-events-none absolute"
      />
    ) : null}
  </EngineButton>
);

const placeOf = { '-1': 'past', 0: 'now', 1: 'next' } as const;
type Side = keyof typeof placeOf;

type ButtonStatesProps<State extends string> = {
  className?: string;
  states: Record<State, ReactNode>;
  value: State;
};

// All words lie on top of each other, so the button is as wide as the longest and never changes its
// size. The words that are over go down, and the next ones come from above.
export const ButtonStates = <State extends string>({
  className,
  states,
  value,
}: ButtonStatesProps<State>) => {
  const names = Object.keys(states) as State[];

  return (
    <span className={cn('inline-grid gap-[inherit]', className)} data-slot="button-states">
      {names.map((name, index) => (
        <span
          className="invisible col-start-1 row-start-1 inline-flex items-center justify-center gap-[inherit] opacity-0 transition-[opacity,translate,visibility] duration-150 ease-[cubic-bezier(0.22,1,0.36,1)] data-[place=now]:visible data-[place=now]:opacity-100 data-[place=now]:duration-250 motion-safe:data-[place=next]:-translate-y-3 motion-safe:data-[place=past]:translate-y-3"
          data-place={placeOf[Math.sign(index - names.indexOf(value)) as Side]}
          data-slot="button-state"
          key={name}
        >
          {states[name]}
        </span>
      ))}
    </span>
  );
};
