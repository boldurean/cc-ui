import { barY, defineChart, link } from '@tanstack/charts';
import { scaleBand } from '@tanstack/charts/scales/band';
import { scaleLinear } from '@tanstack/charts/scales/linear';
import { Chart } from '@/registry/default/ui/charts';
import { still } from './still';

const priceAt = (step: number) => 190 + Math.sin(step / 9) * 14 + Math.sin(step * 1.7) * 4;
const candles = (count: number, size: number) =>
  Array.from({ length: count }, (_, index) => {
    const days = Array.from({ length: size + 1 }, (__, day) => priceAt(index * size + day));
    return {
      id: `${index}`,
      open: days.at(0) ?? 0,
      close: days.at(-1) ?? 0,
      high: Math.max(...days) + 2.5,
      low: Math.min(...days) - 2.5,
    };
  });
type Candle = ReturnType<typeof candles>[number];
const rises = ({ open, close }: Candle) => close >= open;
const colorOf = (candle: Candle) => (rises(candle) ? 'var(--chart-teal)' : 'var(--chart-orange)');

const pricesOf = (count: number, size: number) => {
  const rows = candles(count, size);
  return defineChart({
    marks: [
      link(rows, { x1: 'id', x2: 'id', y1: 'low', y2: 'high', key: 'id', stroke: colorOf }),
      barY(rows, {
        x: 'id',
        y1: 'open',
        y2: 'close',
        fill: (candle) => (rises(candle) ? 'var(--background)' : colorOf(candle)),
        stroke: colorOf,
        strokeWidth: 1.5,
        maxThickness: 12,
        radius: 1,
      }),
    ],
    scales: {
      x: { scale: () => scaleBand<string>().padding(0.25), axis: false },
      y: {
        scale: scaleLinear().domain([165, 215]),
        grid: true,
        axis: { ticks: { count: 3, format: (price) => `€${price}` } },
      },
    },
    ...still,
  });
};
const everyDay = pricesOf(80, 1);
const everyWeek = pricesOf(16, 5);

export const DailyCandles = () => (
  <Chart
    ariaLabel="Eighty candles, one for each day"
    className="w-full"
    definition={everyDay}
    height={180}
  />
);
export const WeeklyCandles = () => (
  <Chart
    ariaLabel="Sixteen candles, one for each week"
    className="w-full"
    definition={everyWeek}
    height={180}
  />
);
