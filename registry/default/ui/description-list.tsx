'use client';

import { cva, type VariantProps } from 'class-variance-authority';
import { cn } from 'cn';
import type React from 'react';

// Facts about one thing. The list knows the layout, and each item follows it.
const descriptionListVariants = cva(
  'group/description-list @container/description-list min-w-0 text-base sm:text-sm',
  {
    defaultVariants: { layout: 'aside' },
    variants: {
      layout: {
        aside: 'flex flex-col *:not-first:border-t [--label-width:min(--spacing(34),40%)]',
        between: 'flex flex-col tabular-nums *:not-first:border-t',
        stacked: 'grid grid-cols-[repeat(auto-fill,minmax(min(--spacing(30),100%),1fr))] gap-4',
      },
    },
  }
);

export function DescriptionList({
  className,
  layout = 'aside',
  ...props
}: React.ComponentProps<'dl'> & VariantProps<typeof descriptionListVariants>): React.ReactElement {
  return (
    <dl
      className={cn(descriptionListVariants({ layout }), className)}
      data-layout={layout}
      data-slot="description-list"
      {...props}
    />
  );
}

export function DescriptionItem({
  className,
  total = false,
  ...props
}: React.ComponentProps<'div'> & {
  /** The sum at the end of a list. */
  total?: boolean;
}): React.ReactElement {
  return (
    <div
      className={cn(
        'group/description-item flex min-w-0',
        'group-data-[layout=stacked]/description-list:flex-col group-data-[layout=stacked]/description-list:gap-0.5',
        'group-not-data-[layout=stacked]/description-list:items-start group-not-data-[layout=stacked]/description-list:gap-x-3 group-not-data-[layout=stacked]/description-list:py-2.5',
        // Too narrow for two columns: the value goes under its label.
        '@max-[15rem]/description-list:group-data-[layout=aside]/description-list:flex-col',
        className
      )}
      data-slot="description-item"
      data-total={total ? '' : undefined}
      {...props}
    />
  );
}

export function DescriptionLabel({
  className,
  ...props
}: React.ComponentProps<'dt'>): React.ReactElement {
  return (
    <dt
      className={cn(
        'text-muted-foreground',
        'group-data-[layout=aside]/description-list:w-(--label-width) group-data-[layout=aside]/description-list:shrink-0',
        'group-data-[layout=between]/description-list:min-w-0 group-data-[layout=between]/description-list:flex-1',
        'group-data-[layout=stacked]/description-list:text-sm sm:group-data-[layout=stacked]/description-list:text-[0.8125rem]/4.5',
        'group-data-total/description-item:font-semibold group-data-total/description-item:text-foreground',
        className
      )}
      data-slot="description-label"
      {...props}
    />
  );
}

const isMissing = (value: React.ReactNode) =>
  value === undefined || value === null || value === false || value === '';

export function DescriptionValue({
  action,
  children,
  className,
  emptyText = 'None',
  ...props
}: React.ComponentProps<'dd'> & {
  /** Stands at the end of the row: a small button, such as Change or Copy. */
  action?: React.ReactNode;
  /** What a screen reader says in place of the dash when there is no value. */
  emptyText?: string;
}): React.ReactElement {
  const missing = isMissing(children);

  return (
    <dd
      className={cn(
        'flex min-w-0 items-start gap-2 font-medium',
        'group-data-[layout=aside]/description-list:flex-1 group-data-[layout=between]/description-list:max-w-[70%] group-data-[layout=between]/description-list:text-end',
        'group-data-total/description-item:font-bold group-data-total/description-item:text-lg group-data-total/description-item:leading-5 sm:group-data-total/description-item:text-base',
        className
      )}
      data-missing={missing ? '' : undefined}
      data-slot="description-value"
      {...props}
    >
      <div className="wrap-anywhere min-w-0 flex-1" data-slot="description-content">
        {missing ? (
          <>
            <span aria-hidden="true" className="text-muted-foreground">
              –
            </span>
            <span className="sr-only">{emptyText}</span>
          </>
        ) : (
          children
        )}
      </div>
      {action !== undefined && (
        // The button is higher than a line of text, and the row keeps its height.
        <div className="-my-1.5 flex shrink-0 self-center" data-slot="description-action">
          {action}
        </div>
      )}
    </dd>
  );
}

export function DescriptionNote({
  className,
  ...props
}: React.ComponentProps<'span'>): React.ReactElement {
  return (
    <span
      className={cn('block font-normal text-muted-foreground text-xs', className)}
      data-slot="description-note"
      {...props}
    />
  );
}
