'use client';

import { type DateLib, DayPicker } from '@daypicker/react';
import { ChevronLeftIcon, ChevronRightIcon, ChevronsUpDownIcon } from 'lucide-react';
import type * as React from 'react';
import { cn } from 'cn';

const buttonClassNames =
  "relative flex size-(--cell-size) text-base sm:text-sm items-center justify-center rounded-lg text-foreground outline-hidden focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-1 focus-visible:ring-offset-background not-in-data-selected:hover:bg-accent disabled:pointer-events-none disabled:opacity-64 [&_svg:not([class*='opacity-'])]:opacity-80 [&_svg:not([class*='size-'])]:size-4.5 sm:[&_svg:not([class*='size-'])]:size-4 [&_svg]:pointer-events-none [&_svg]:shrink-0";

// The band of a range lies under its days, so the two ends keep their full shape on top of it. It is
// round where it starts and stops: at the ends of a week and next to a hidden day.
const bandClassNames =
  'bg-primary/8 bg-clip-content first-of-type:rounded-s-lg last-of-type:rounded-e-lg has-[+[data-hidden]]:rounded-e-lg [[data-hidden]+&]:rounded-s-lg';

type CalendarClassNames = NonNullable<React.ComponentProps<typeof DayPicker>['classNames']>;
type CalendarFormatters = NonNullable<React.ComponentProps<typeof DayPicker>['formatters']>;

// A key set to `undefined` counts as not provided, so it never clears a default.
function withoutUndefined<T extends object>(value: T | undefined): Partial<T> {
  return Object.fromEntries(
    Object.entries(value ?? {}).filter(([, entry]) => entry !== undefined)
  ) as Partial<T>;
}

export function Calendar({
  className,
  classNames,
  fixedWeeks = true,
  showOutsideDays = true,
  components: userComponents,
  formatters: userFormatters,
  mode = 'single',
  ...props
}: React.ComponentProps<typeof DayPicker>): React.ReactElement {
  const defaultClassNames = {
    button_next: buttonClassNames,
    button_previous: buttonClassNames,
    caption_label: 'text-base sm:text-sm font-medium flex items-center gap-2 h-full',
    day: 'size-(--cell-size) text-sm py-px',
    day_button: cn(
      buttonClassNames,
      'in-data-disabled:pointer-events-none in-[.range-middle]:in-data-selected:bg-transparent in-data-selected:bg-primary in-[.range-middle]:in-data-selected:text-foreground in-data-disabled:text-muted-foreground/72 in-data-outside:text-muted-foreground/72 in-data-selected:in-data-outside:text-primary-foreground in-data-selected:text-primary-foreground in-data-disabled:line-through in-[[data-selected]:not(.range-middle)]:transition-shadow focus-visible:z-1'
    ),
    dropdown: 'absolute bg-popover inset-0 opacity-0',
    dropdown_root:
      "relative has-focus:border-ring has-focus:ring-ring/50 has-focus:ring-[3px] border border-input shadow-xs/5 rounded-lg px-[calc(--spacing(3)-1px)] h-9 sm:h-8 [&_svg:not([class*='opacity-'])]:opacity-80 [&_svg:not([class*='size-'])]:size-4.5 sm:[&_svg:not([class*='size-'])]:size-4 [&_svg]:pointer-events-none [&_svg]:-me-1",
    dropdowns:
      'w-full flex items-center text-base sm:text-sm justify-center h-(--cell-size) gap-1.5 *:[span]:font-medium',
    hidden: 'invisible',
    month: 'w-full',
    month_caption:
      'relative mx-(--cell-size) px-1 mb-1 flex h-(--cell-size) items-center justify-center z-2',
    months: 'relative flex flex-col sm:flex-row gap-2',
    nav: 'absolute top-0 flex w-full justify-between z-1',
    outside: 'text-muted-foreground',
    range_end: cn('range-end rounded-e-lg', bandClassNames),
    range_middle: cn('range-middle', bandClassNames),
    range_start: cn('range-start rounded-s-lg', bandClassNames),
    today:
      '*:after:pointer-events-none *:after:absolute *:after:bottom-1 *:after:start-1/2 *:after:z-1 *:after:size-[3px] *:after:-translate-x-1/2 *:after:rounded-full *:after:bg-primary [&[data-selected]:not(.range-middle)>*]:after:bg-background [&[data-disabled]>*]:after:bg-foreground/30',
    week_number: 'size-(--cell-size) p-0 text-xs font-medium text-muted-foreground/72',
    week_number_header: 'size-(--cell-size) p-0 text-xs font-medium text-muted-foreground/72',
    weekday: 'size-(--cell-size) p-0 text-xs font-medium text-muted-foreground/72',
  };
  const mergedClassNames: CalendarClassNames = Object.keys(defaultClassNames).reduce(
    (acc, key) => {
      const userClass = classNames?.[key as keyof typeof classNames];
      const baseClass = defaultClassNames[key as keyof typeof defaultClassNames];

      acc[key as keyof typeof defaultClassNames] = userClass ? cn(baseClass, userClass) : baseClass;

      return acc;
    },
    // Parts without a default class keep the consumer's classes as passed.
    withoutUndefined<CalendarClassNames>(classNames)
  );

  const defaultComponents = {
    Chevron: ({
      className,
      orientation,
      ...props
    }: {
      className?: string;
      orientation?: 'left' | 'right' | 'up' | 'down';
    }): React.ReactElement => {
      if (orientation === 'left') {
        return (
          <ChevronLeftIcon
            className={cn(className, 'rtl:rotate-180')}
            {...props}
            aria-hidden="true"
          />
        );
      }

      if (orientation === 'right') {
        return (
          <ChevronRightIcon
            className={cn(className, 'rtl:rotate-180')}
            {...props}
            aria-hidden="true"
          />
        );
      }

      return <ChevronsUpDownIcon className={className} {...props} aria-hidden="true" />;
    },
  };

  const mergedComponents = {
    ...defaultComponents,
    ...userComponents,
  };

  const dayPickerProps = {
    className: cn(
      'w-fit [--cell-size:min(--spacing(10),calc((100vw-4.5rem)/7))] sm:[--cell-size:--spacing(9)]',
      className
    ),
    classNames: mergedClassNames,
    components: mergedComponents,
    'data-slot': 'calendar',
    fixedWeeks,
    formatters: {
      formatMonthDropdown: (month: Date, dateLib: DateLib) => dateLib.format(month, 'LLL'),
      ...withoutUndefined<CalendarFormatters>(userFormatters),
    } as CalendarFormatters,
    mode,
    showOutsideDays,
    ...props,
  };

  return <DayPicker {...(dayPickerProps as React.ComponentProps<typeof DayPicker>)} />;
}
