'use client';

import { Dialog as DialogPrimitive } from '@base-ui/react/dialog';
import { mergeProps } from '@base-ui/react/merge-props';
import { useRender } from '@base-ui/react/use-render';
import { XIcon } from 'lucide-react';
import type React from 'react';
import { cn } from 'cn';
import { Button } from '@/registry/default/ui/button';
import { ScrollArea } from '@/registry/default/ui/scroll-area';

export const DialogCreateHandle: typeof DialogPrimitive.createHandle = DialogPrimitive.createHandle;

export const Dialog: typeof DialogPrimitive.Root = DialogPrimitive.Root;

export const DialogPortal: typeof DialogPrimitive.Portal = DialogPrimitive.Portal;

export function DialogTrigger(props: DialogPrimitive.Trigger.Props): React.ReactElement {
  return <DialogPrimitive.Trigger data-slot="dialog-trigger" {...props} />;
}

export function DialogClose(props: DialogPrimitive.Close.Props): React.ReactElement {
  return <DialogPrimitive.Close data-slot="dialog-close" {...props} />;
}

export function DialogBackdrop({
  className,
  ...props
}: DialogPrimitive.Backdrop.Props): React.ReactElement {
  return (
    <DialogPrimitive.Backdrop
      className={cn(
        'fixed inset-0 z-50 bg-black/32 backdrop-blur-sm transition-all duration-200 data-ending-style:opacity-0 data-starting-style:opacity-0 supports-[-webkit-touch-callout:none]:absolute',
        className
      )}
      data-slot="dialog-backdrop"
      {...props}
    />
  );
}

export function DialogViewport({
  className,
  ...props
}: DialogPrimitive.Viewport.Props): React.ReactElement {
  return (
    <DialogPrimitive.Viewport
      className={cn(
        'fixed inset-0 z-50 grid grid-rows-[1fr_auto_3fr] justify-items-center p-4',
        className
      )}
      data-slot="dialog-viewport"
      {...props}
    />
  );
}

export function DialogPopup({
  className,
  children,
  variant = 'default',
  showCloseButton = true,
  bottomStickOnMobile = true,
  closeProps,
  portalProps,
  viewportProps,
  ...props
}: DialogPrimitive.Popup.Props & {
  variant?: 'default' | 'bare';
  showCloseButton?: boolean;
  bottomStickOnMobile?: boolean;
  closeProps?: DialogPrimitive.Close.Props;
  portalProps?: DialogPrimitive.Portal.Props;
  viewportProps?: DialogPrimitive.Viewport.Props;
}): React.ReactElement {
  const { className: viewportClassName, ...viewportRest } = viewportProps ?? {};
  // With a footer the dialog is a white sheet in a gray frame, and the buttons stand on the frame
  // (owner, 15 December 2026, Paper Dialog · R6 · 4c). The popup stays white and draws a 4 px ring
  // along its edge, the footer paints the rest and rounds the sheet above it. So whatever is inside
  // keeps the white ground. Fields get a darker edge here, or they would sink into the white. The tracks of a
  // slider, a meter or a progress bar use the same token as a fill, so they keep the usual one.
  // The bare variant keeps the motion, the focus and the layout, and drops the surface: no
  // background, edge, shadow or width. Draw your own surface inside it.
  const hasSurface = variant === 'default';

  return (
    <DialogPortal {...portalProps}>
      <DialogBackdrop />
      <DialogViewport
        className={cn(
          bottomStickOnMobile && 'max-sm:grid-rows-[1fr_auto] max-sm:p-0 max-sm:pt-12',
          viewportClassName
        )}
        {...viewportRest}
      >
        <DialogPrimitive.Popup
          className={cn(
            'relative row-start-2 flex max-h-full min-h-0 w-full min-w-0 origin-center flex-col opacity-[calc(1-var(--nested-dialogs))] outline-hidden transition-[scale,opacity,translate] duration-200 ease-in-out will-change-transform data-ending-style:opacity-0 data-starting-style:opacity-0 motion-reduce:transition-opacity sm:scale-[calc(1-0.1*var(--nested-dialogs))] motion-safe:sm:data-ending-style:scale-98 motion-safe:sm:data-starting-style:scale-98',
            '[--dialog-corner:calc(var(--radius-2xl)-1px)] [--dialog-frame:color-mix(in_srgb,var(--popover),var(--foreground)_10%)] [--dialog-ring:--spacing(1)] dark:[--dialog-frame:color-mix(in_srgb,var(--popover),var(--foreground)_7%)]',
            hasSurface &&
              'after:pointer-events-none after:absolute after:inset-0 after:hidden after:rounded-[calc(var(--radius-2xl)-1px)] after:shadow-[inset_0_0_0_--spacing(1)_var(--dialog-frame)] has-[[data-slot=dialog-footer][data-variant=default]]:after:block',
            hasSurface &&
              'not-dark:[--input:color-mix(in_srgb,var(--foreground)_18%,transparent)] not-dark:**:data-[slot$=-track]:[--input:color-mix(in_srgb,var(--foreground)_10%,transparent)]',
            hasSurface &&
              'max-w-lg rounded-2xl border bg-popover not-dark:bg-clip-padding text-popover-foreground shadow-lg/5 before:pointer-events-none before:absolute before:inset-0 before:rounded-[calc(var(--radius-2xl)-1px)] before:shadow-[0_1px_--theme(--color-black/4%)] dark:before:shadow-[0_-1px_--theme(--color-white/6%)]',
            bottomStickOnMobile &&
              'max-sm:max-w-none max-sm:origin-bottom motion-safe:max-sm:data-ending-style:translate-y-4 motion-safe:max-sm:data-starting-style:translate-y-4',
            bottomStickOnMobile &&
              hasSurface &&
              'max-sm:rounded-none max-sm:border-x-0 max-sm:border-t max-sm:border-b-0 max-sm:not-has-[[data-slot=dialog-footer][data-variant=default]]:pb-[env(safe-area-inset-bottom,0px)] max-sm:before:hidden max-sm:before:rounded-none',
            bottomStickOnMobile &&
              'max-sm:[--dialog-corner:0px] max-sm:[--dialog-ring:0px] max-sm:[--dialog-safe:env(safe-area-inset-bottom,0px)] max-sm:after:hidden!',
            className
          )}
          data-variant={variant}
          data-slot="dialog-popup"
          {...props}
        >
          {children}
          {showCloseButton && (
            <DialogPrimitive.Close
              aria-label="Close"
              className="absolute end-2 top-2"
              render={<Button size="icon" variant="ghost" />}
              {...closeProps}
            >
              <XIcon />
            </DialogPrimitive.Close>
          )}
        </DialogPrimitive.Popup>
      </DialogViewport>
    </DialogPortal>
  );
}

export function DialogHeader({
  className,
  render,
  ...props
}: useRender.ComponentProps<'div'>): React.ReactElement {
  const defaultProps = {
    className: cn(
      'flex flex-col gap-2 p-6 in-[[data-slot=dialog-popup]:has([data-slot=dialog-panel])]:pb-3 max-sm:pb-4',
      className
    ),
    'data-slot': 'dialog-header',
  };

  return useRender({
    defaultTagName: 'div',
    props: mergeProps<'div'>(defaultProps, props),
    render,
  });
}

export function DialogFooter({
  className,
  variant = 'default',
  render,
  ...props
}: useRender.ComponentProps<'div'> & {
  variant?: 'default' | 'bare';
}): React.ReactElement {
  const defaultProps = {
    className: cn(
      'flex flex-col-reverse gap-2 sm:flex-row sm:justify-end',
      variant === 'default' &&
        'relative -mt-1 rounded-b-(--dialog-corner) bg-(--dialog-frame) p-2 pb-[calc(--spacing(2)+var(--dialog-safe,0px))] before:pointer-events-none before:absolute before:inset-x-(--dialog-ring) before:bottom-full before:h-[calc(var(--radius-2xl)-5px)] before:rounded-b-[calc(var(--radius-2xl)-5px)] before:shadow-[0_0_0_var(--radius-2xl)_var(--dialog-frame)] before:[clip-path:inset(1px_0_-1px)]',
      variant === 'bare' &&
        'px-6 in-[[data-slot=dialog-popup]:has([data-slot=dialog-panel])]:pt-3 pt-4 pb-6',
      className
    ),
    'data-slot': 'dialog-footer',
    'data-variant': variant,
  };

  return useRender({
    defaultTagName: 'div',
    props: mergeProps<'div'>(defaultProps, props),
    render,
  });
}

export function DialogTitle({
  className,
  ...props
}: DialogPrimitive.Title.Props): React.ReactElement {
  return (
    <DialogPrimitive.Title
      className={cn('font-bold font-heading text-xl leading-none', className)}
      data-slot="dialog-title"
      {...props}
    />
  );
}

export function DialogDescription({
  className,
  ...props
}: DialogPrimitive.Description.Props): React.ReactElement {
  return (
    <DialogPrimitive.Description
      className={cn('text-muted-foreground text-sm', className)}
      data-slot="dialog-description"
      {...props}
    />
  );
}

export function DialogPanel({
  className,
  scrollFade = true,
  render,
  ...props
}: useRender.ComponentProps<'div'> & {
  scrollFade?: boolean;
}): React.ReactElement {
  const defaultProps = {
    className: cn(
      'p-6 in-[[data-slot=dialog-popup]:has([data-slot=dialog-header])]:pt-1 in-[[data-slot=dialog-popup]:has([data-slot=dialog-footer][data-variant=bare])]:pb-1',
      className
    ),
    'data-slot': 'dialog-panel',
  };

  return (
    <ScrollArea overscrollContain scrollFade={scrollFade}>
      {useRender({
        defaultTagName: 'div',
        props: mergeProps<'div'>(defaultProps, props),
        render,
      })}
    </ScrollArea>
  );
}

export { DialogPrimitive, DialogBackdrop as DialogOverlay, DialogPopup as DialogContent };
