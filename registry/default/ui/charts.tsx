'use client';

import type { ChartValue } from '@tanstack/charts';
import {
  Chart as ChartPrimitive,
  type ChartProps,
  RendererChart as RendererChartPrimitive,
  type RendererChartProps,
} from '@tanstack/charts/react/tooltip';
import { cn } from 'cn';

// TanStack Charts draws the chart and gives each part a class. These lines put our look on them.
const look = cn(
  'relative min-w-0 text-foreground tabular-nums',
  // The six colors a chart takes on its own, in an order that keeps neighbors apart.
  '[--ts-chart-1:var(--chart-petrol)] [--ts-chart-2:var(--chart-orange)] [--ts-chart-3:var(--chart-amber)] [--ts-chart-4:var(--chart-teal)] [--ts-chart-5:var(--chart-sky)] [--ts-chart-6:var(--chart-gray)]',
  // The grid.
  '[&_[class$=grid]]:stroke-border [&_[class$=grid]]:[stroke-opacity:1]',
  // The line and the ticks of an axis are hidden, until a chart gives them a stroke of its own.
  // TanStack takes 10 px for a narrow chart, which is hard to read, so it is 11 px everywhere.
  '[&_[class$=axes]_text]:text-[11px] [&_[class$=axes]_line[stroke=currentColor]]:hidden [&_[class$=axes]_text]:fill-muted-foreground [&_[class$=axes]_text]:[fill-opacity:1]',
  // The legend.
  '[&_[class$=legend]_text]:fill-muted-foreground [&_[class$=legend]_text]:[fill-opacity:1]',
  // The legend people can press. Its buttons look like an outline Toggle, and a hidden name is gray.
  '[&_[class$=interactive-legend]]:flex! [&_[class$=interactive-legend]]:flex-wrap! [&_[class$=interactive-legend]]:gap-2! [&_[data-chart-legend-key]]:min-h-8! [&_[data-chart-legend-key]]:rounded-lg! [&_[data-chart-legend-key]]:border-input! [&_[data-chart-legend-key]]:bg-background! [&_[data-chart-legend-key]]:px-2.5! [&_[data-chart-legend-key]]:py-0! [&_[data-chart-legend-key]]:text-foreground! [&_[data-chart-legend-key]]:[font:500_14px/1_var(--font-sans)]! [&_[data-chart-legend-key][data-visible=false]]:border-transparent! [&_[data-chart-legend-key][data-visible=false]]:bg-input/64! [&_[data-chart-legend-key][data-visible=false]]:text-muted-foreground! [&_[data-chart-legend-key]:focus-visible]:outline-2 [&_[data-chart-legend-key]:focus-visible]:outline-ring [&_[data-chart-legend-swatch]]:size-2! [&_[data-chart-legend-swatch]]:rounded-full!',
  // An outline goes around a tile of a treemap, never around the letters of its name.
  '[&_[class*=treemap]_text]:stroke-none',
  // The bands of a Sankey chart are lines, as wide as their number. On a phone the drawing of the server
  // shrinks until the browser draws its own, and the bands shrink with it.
  '[&_[class$=link]_path]:[vector-effect:none]',
  // The tooltip is a small popover.
  '[--ts-chart-tooltip-background:var(--popover)] [--ts-chart-tooltip-border-radius:var(--radius-lg)] [--ts-chart-tooltip-border:1px_solid_var(--border)] [--ts-chart-tooltip-color:var(--popover-foreground)] [--ts-chart-tooltip-font:400_12px/16px_var(--font-sans)] [--ts-chart-tooltip-padding:8px_10px] [--ts-chart-tooltip-shadow:0_4px_12px_rgb(0_0_0/8%)] [&_[class$=title]]:font-medium!',
  // It is as wide as its words, also over a tiny chart, and breaks only between words.
  '[--ts-chart-tooltip-max-width:min(24rem,max(80%,14rem))] [&_.ts-chart-tooltip]:w-max [&_.ts-chart-tooltip]:[overflow-wrap:break-word]! [&_.ts-chart-tooltip_[class$=row]]:grid-cols-[.55rem_minmax(min-content,1fr)_auto]!',
  // Every row keeps a place for a color. A tooltip without colors needs none, so its words start at the edge.
  '[&_.ts-chart-tooltip:not(:has([class$=swatch]))_[class$=row]]:grid-cols-[minmax(min-content,1fr)_auto]! [&_.ts-chart-tooltip:not(:has([class$=swatch]))_[class$=row]]:gap-x-3! [&_.ts-chart-tooltip:not(:has([class$=swatch]))_[class$=row]>span:first-child]:hidden',
  // The handles of a brush are thin lines. The clear stroke keeps them 22 px wide for the pointer.
  // They are 8 px wide from the server and 24 px in the browser, so each has its own way to the middle.
  '[&_.handle]:w-[2px] [&_.handle]:translate-x-[11px] [&_.handle--end]:translate-x-[3px] [&_.handle--start]:translate-x-[3px] [&_.handle]:rounded-full [&_.handle]:fill-(--chart-petrol) [&_.handle]:stroke-[20px] [&_.handle]:stroke-transparent [&_.handle]:outline-offset-4 [&_.handle]:[pointer-events:all] [&_.handle:focus-visible]:outline-2 [&_.handle:focus-visible]:outline-ring [&_.selection]:fill-(--chart-petrol) [&_.selection]:stroke-none [&_.selection]:[fill-opacity:0.1]',
  // While a zoom is active, TanStack draws a dashed frame. Ours is the ring of every component.
  '[&_[data-zoom-active=true]]:stroke-ring [&_[data-zoom-active=true]]:[stroke-dasharray:none] [&_[data-zoom-active=true]]:[stroke-width:2px]',
  // The focus ring of every component. Browsers give a drawing a ring of their own after a click too,
  // so that one is off, and only the keyboard shows ours.
  '[--ts-chart-focus-fill:var(--background)] [&_.ts-chart:focus:not(:focus-visible)]:outline-none [&_.ts-chart]:rounded-md [&_.ts-chart]:outline-offset-4 [&_.ts-chart:focus-visible]:outline-2 [&_.ts-chart:focus-visible]:outline-ring'
);

/** Chart of TanStack Charts, with our look. It takes the same props and the same definition. */
export function Chart<Datum, X extends ChartValue = ChartValue, Y extends ChartValue = ChartValue>({
  className,
  ...props
}: ChartProps<Datum, X, Y>) {
  return (
    <div className={cn(look, className)} data-slot="chart">
      <ChartPrimitive {...props} />
    </div>
  );
}

/** Chart with a renderer you choose, such as `motion()` for lines that roll and springs. */
export function RendererChart<
  Datum,
  X extends ChartValue = ChartValue,
  Y extends ChartValue = ChartValue,
>({ className, ...props }: RendererChartProps<Datum, X, Y>) {
  return (
    <div className={cn(look, className)} data-slot="chart">
      <RendererChartPrimitive {...props} />
    </div>
  );
}
