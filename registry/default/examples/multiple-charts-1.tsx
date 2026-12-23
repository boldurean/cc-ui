import { areaY, defineChart, lineY } from '@tanstack/charts';
import { crosshair } from '@tanstack/charts/crosshair';
import { decorative } from '@tanstack/charts/mark/decorative';
import { scaleLinear } from '@tanstack/charts/scales/linear';
import { tooltip } from '@tanstack/charts/tooltip';
import { Chart } from '@/registry/default/ui/charts';

const load = [
  { server: 'SRV-01', shares: [32, 35, 41, 38, 44, 52, 49, 55] },
  { server: 'SRV-02', shares: [71, 68, 74, 82, 79, 88, 91, 86] },
  { server: 'SRV-03', shares: [18, 22, 19, 24, 21, 17, 23, 20] },
  { server: 'SRV-04', shares: [44, 61, 38, 72, 41, 66, 35, 58] },
  { server: 'SRV-05', shares: [55, 52, 48, 45, 41, 38, 33, 29] },
  { server: 'SRV-06', shares: [12, 14, 28, 47, 63, 58, 49, 44] },
];

// Every chart has the same two axes, or people could not compare them.
const chartOf = (shares: number[]) => {
  const hours = shares.map((share, index) => ({ share, hour: 8 + index }));
  return defineChart({
    marks: [
      crosshair({ x: true, y: false }),
      decorative(
        areaY(hours, { x: 'hour', y: 'share', fill: 'var(--chart-petrol)', fillOpacity: 0.12 })
      ),
      lineY(hours, { x: 'hour', y: 'share', stroke: 'var(--chart-petrol)' }),
    ],
    scales: {
      x: {
        scale: scaleLinear().domain([8, 15]),
        axis: { ticks: { values: [9, 14], format: (hour) => `${hour}:00` } },
      },
      y: {
        scale: scaleLinear().domain([0, 100]),
        grid: true,
        axis: { ticks: { count: 2, format: (share) => `${share}%` } },
      },
    },
    focus: 'nearest-x',
    tooltip: {
      use: tooltip,
      items: [
        { channel: 'x', label: 'Time', text: ({ datum }) => `${datum.hour}:00` },
        { channel: 'y', label: 'Load', text: ({ datum }) => `${datum.share}%` },
      ],
    },
  });
};
const charts = load.map(({ server, shares }) => ({ server, definition: chartOf(shares) }));

export function MultipleCharts1() {
  return (
    <div className="@container w-full">
      <ul className="grid gap-x-5 gap-y-6 @md:grid-cols-2 @2xl:grid-cols-3">
        {charts.map(({ server, definition }) => (
          <li className="min-w-0" key={server}>
            <p className="mb-2 font-medium text-sm">{server}</p>
            <Chart
              ariaLabel={`Load of ${server} from 8:00 to 15:00`}
              definition={definition}
              height={120}
              initialWidth={210}
            />
          </li>
        ))}
      </ul>
    </div>
  );
}
