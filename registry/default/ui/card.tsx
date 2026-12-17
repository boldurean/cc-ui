'use client';

import { mergeProps } from '@base-ui/react/merge-props';
import { useRender } from '@base-ui/react/use-render';
import type React from 'react';
import { cn } from 'cn';

// The gray of the frame around the sheet. A CardFrame shares it, so a card inside melts into it.
const frameColor =
  '[--card-frame:color-mix(in_srgb,var(--background),var(--foreground)_8%)] dark:[--card-frame:color-mix(in_srgb,var(--background),var(--foreground)_7%)]';

// A white sheet in a gray frame. The frame is drawn over the content, so an image or a list that
// runs to the edge of the card still ends in round corners.
export function Card({
  className,
  render,
  ...props
}: useRender.ComponentProps<'div'>): React.ReactElement {
  const defaultProps = {
    className: cn(
      frameColor,
      'relative flex flex-col rounded-2xl border bg-background not-dark:bg-clip-padding text-card-foreground [--card-corner:calc(var(--radius-2xl)-1px)] [--card-ring:--spacing(1)]',
      'not-dark:[--input:color-mix(in_srgb,var(--foreground)_18%,transparent)] not-dark:**:data-[slot$=-track]:[--input:color-mix(in_srgb,var(--foreground)_10%,transparent)]',
      'after:pointer-events-none after:absolute after:inset-0 after:rounded-(--card-corner) after:shadow-[inset_0_0_0_var(--card-ring)_var(--card-frame)]',
      className
    ),
    'data-slot': 'card',
  };

  return useRender({
    defaultTagName: 'div',
    props: mergeProps<'div'>(defaultProps, props),
    render,
  });
}

export function CardFrame({
  className,
  render,
  ...props
}: useRender.ComponentProps<'div'>): React.ReactElement {
  const defaultProps = {
    className: cn(
      frameColor,
      'relative flex flex-col rounded-2xl border bg-(--card-frame) not-dark:bg-clip-padding p-1 text-card-foreground',
      '*:data-[slot=card]:rounded-(--card-corner) *:data-[slot=card]:border-0 *:data-[slot=card]:[--card-corner:calc(var(--radius-2xl)-5px)] *:data-[slot=card]:[--card-ring:0px]',
      '*:[[data-slot=card]+[data-slot=card]]:mt-1',
      className
    ),
    'data-slot': 'card-frame',
  };

  return useRender({
    defaultTagName: 'div',
    props: mergeProps<'div'>(defaultProps, props),
    render,
  });
}

export function CardFrameHeader({
  className,
  render,
  ...props
}: useRender.ComponentProps<'div'>): React.ReactElement {
  const defaultProps = {
    className: cn(
      'relative flex grid auto-rows-min grid-rows-[auto_auto] flex-col items-start gap-x-4 px-4 py-3 has-data-[slot=card-frame-action]:grid-cols-[1fr_auto]',
      className
    ),
    'data-slot': 'card-frame-header',
  };

  return useRender({
    defaultTagName: 'div',
    props: mergeProps<'div'>(defaultProps, props),
    render,
  });
}

export function CardFrameTitle({
  className,
  render,
  ...props
}: useRender.ComponentProps<'div'>): React.ReactElement {
  const defaultProps = {
    className: cn('self-center font-semibold text-sm', className),
    'data-slot': 'card-frame-title',
  };

  return useRender({
    defaultTagName: 'div',
    props: mergeProps<'div'>(defaultProps, props),
    render,
  });
}

export function CardFrameDescription({
  className,
  render,
  ...props
}: useRender.ComponentProps<'div'>): React.ReactElement {
  const defaultProps = {
    className: cn('self-center text-muted-foreground text-sm', className),
    'data-slot': 'card-frame-description',
  };

  return useRender({
    defaultTagName: 'div',
    props: mergeProps<'div'>(defaultProps, props),
    render,
  });
}

export function CardFrameAction({
  className,
  render,
  ...props
}: useRender.ComponentProps<'div'>): React.ReactElement {
  const defaultProps = {
    className: cn(
      'col-start-2 nth-3:row-span-2 nth-3:row-start-1 inline-flex self-center justify-self-end',
      className
    ),
    'data-slot': 'card-frame-action',
  };

  return useRender({
    defaultTagName: 'div',
    props: mergeProps<'div'>(defaultProps, props),
    render,
  });
}

export function CardFrameFooter({
  className,
  render,
  ...props
}: useRender.ComponentProps<'div'>): React.ReactElement {
  const defaultProps = {
    className: cn('px-4 py-3', className),
    'data-slot': 'card-frame-footer',
  };

  return useRender({
    defaultTagName: 'div',
    props: mergeProps<'div'>(defaultProps, props),
    render,
  });
}

export function CardHeader({
  className,
  render,
  ...props
}: useRender.ComponentProps<'div'>): React.ReactElement {
  const defaultProps = {
    className: cn(
      'grid auto-rows-min items-start gap-x-4 gap-y-1 p-5 in-[[data-slot=card]:has(>[data-slot=card-panel])]:pb-3.5 has-data-[slot=card-action]:grid-cols-[1fr_auto]',
      className
    ),
    'data-slot': 'card-header',
  };

  return useRender({
    defaultTagName: 'div',
    props: mergeProps<'div'>(defaultProps, props),
    render,
  });
}

export function CardTitle({
  className,
  render,
  ...props
}: useRender.ComponentProps<'div'>): React.ReactElement {
  const defaultProps = {
    className: cn('font-heading font-semibold text-base leading-5', className),
    'data-slot': 'card-title',
  };

  return useRender({
    defaultTagName: 'div',
    props: mergeProps<'div'>(defaultProps, props),
    render,
  });
}

export function CardDescription({
  className,
  render,
  ...props
}: useRender.ComponentProps<'div'>): React.ReactElement {
  const defaultProps = {
    className: cn(
      'text-muted-foreground text-sm in-data-[slot=card-footer]:min-w-0 in-data-[slot=card-footer]:flex-1 in-data-[slot=card-footer]:px-3',
      className
    ),
    'data-slot': 'card-description',
  };

  return useRender({
    defaultTagName: 'div',
    props: mergeProps<'div'>(defaultProps, props),
    render,
  });
}

export function CardAction({
  className,
  render,
  ...props
}: useRender.ComponentProps<'div'>): React.ReactElement {
  const defaultProps = {
    className: cn(
      'col-start-2 row-start-1 inline-flex items-center self-start h-5 justify-self-end in-[[data-slot=card-header]:has(>[data-slot=card-description])]:row-end-3 in-[[data-slot=card-header]:has(>[data-slot=card-description])]:h-auto',
      className
    ),
    'data-slot': 'card-action',
  };

  return useRender({
    defaultTagName: 'div',
    props: mergeProps<'div'>(defaultProps, props),
    render,
  });
}

export function CardPanel({
  className,
  render,
  ...props
}: useRender.ComponentProps<'div'>): React.ReactElement {
  const defaultProps = {
    className: cn(
      'flex-1 p-5 in-[[data-slot=card]:has(>[data-slot=card-header]:not(.border-b))]:pt-0',
      className
    ),
    'data-slot': 'card-panel',
  };

  return useRender({
    defaultTagName: 'div',
    props: mergeProps<'div'>(defaultProps, props),
    render,
  });
}

export function CardFooter({
  className,
  render,
  ...props
}: useRender.ComponentProps<'div'>): React.ReactElement {
  const defaultProps = {
    className: cn(
      'relative -mt-1 flex items-center gap-2 rounded-b-(--card-corner) bg-(--card-frame) p-2 before:pointer-events-none before:absolute before:inset-x-(--card-ring) before:bottom-full before:h-[calc(var(--radius-2xl)-5px)] before:rounded-b-[calc(var(--radius-2xl)-5px)] before:shadow-[0_0_0_var(--radius-2xl)_var(--card-frame)] before:[clip-path:inset(1px_0_-1px)]',
      className
    ),
    'data-slot': 'card-footer',
  };

  return useRender({
    defaultTagName: 'div',
    props: mergeProps<'div'>(defaultProps, props),
    render,
  });
}

export { CardPanel as CardContent };
