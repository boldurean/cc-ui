import { defineChart, rect, text } from '@tanstack/charts';
import { decorative } from '@tanstack/charts/mark/decorative';
import { scaleLinear } from '@tanstack/charts/scales/linear';
import { tooltip } from '@tanstack/charts/tooltip';
import { Badge } from '@/registry/default/ui/badge';
import { Button } from '@/registry/default/ui/button';
import { Chart } from '@/registry/default/ui/charts';
import { Frame, FrameHeader, FramePanel, FrameTitle } from '@/registry/default/ui/frame';

const petrol = (share: number) =>
  `color-mix(in oklab, var(--chart-petrol) ${share}%, var(--background))`;
// The coolest first. The ink is the one that reads best on the color.
const levels = [
  { upTo: 21, level: 'Cool', color: petrol(14), ink: 'var(--foreground)' },
  { upTo: 23, level: 'Fine', color: petrol(32), ink: 'var(--foreground)' },
  { upTo: 25, level: 'Warm', color: petrol(54), ink: 'var(--foreground)' },
  { upTo: 27, level: 'At the limit', color: petrol(100), ink: 'var(--color-white)' },
  { upTo: 99, level: 'Too hot', color: 'var(--chart-orange)', ink: 'var(--color-black)' },
];
const levelOf = (degrees: number) => levels.find(({ upTo }) => degrees <= upTo);

// Two rows of ten racks, with the cold aisle between them.
const heat = [
  [21, 21, 22, 22, 23, 23, 22, 22, 21, 21],
  [22, 23, 23, 24, 25, 27, 31, 28, 25, 23],
];
const racks = heat.flatMap((row, line) =>
  row.map((degrees, place) => ({
    name: `RK-${`${line * 10 + place + 1}`.padStart(2, '0')}`,
    degrees,
    level: levelOf(degrees)?.level ?? '',
    ink: levelOf(degrees)?.ink ?? 'var(--foreground)',
    left: place * 3,
    right: place * 3 + 3,
    top: line * 9 + 2.6,
    bottom: line * 9 + 7.4,
    x: place * 3 + 1.5,
    y: line * 9 + 5,
  }))
);
const tooHot = racks.filter(({ level }) => level === 'Too hot');
const hottest = racks.reduce((most, rack) => (rack.degrees > most.degrees ? rack : most));

const fans = [
  { name: 'Fan 1', left: 0, right: 12, x: 6, color: 'var(--muted)', opacity: 1 },
  { name: 'Fan 2, off', left: 18, right: 30, x: 24, color: 'var(--chart-orange)', opacity: 0.16 },
];
const label = { x: 'x', y: 'y', fontSize: 12 } as const;

const definition = defineChart({
  marks: [
    ...fans.map(({ color, opacity, ...fan }) =>
      decorative(
        rect([{ ...fan, top: 0, bottom: 2 }], {
          x1: 'left',
          x2: 'right',
          y1: 'top',
          y2: 'bottom',
          inset: 1,
          radius: 4,
          fill: color,
          fillOpacity: opacity,
        })
      )
    ),
    decorative(
      text(
        fans.map((fan) => ({ ...fan, y: 1 })),
        { ...label, text: 'name' }
      )
    ),
    rect(racks, {
      x1: 'left',
      x2: 'right',
      y1: 'top',
      y2: 'bottom',
      key: 'name',
      inset: 1,
      radius: 4,
      color: 'level',
      states: [{ when: { focus: 'primary' }, style: { stroke: 'var(--ring)', strokeWidth: 2 } }],
    }),
    decorative(
      text(racks, {
        ...label,
        text: ({ degrees }) => `${degrees}°`,
        key: 'name',
        fill: ({ ink }) => ink,
        fontWeight: 500,
      })
    ),
    decorative(
      text([{ x: 15, y: 9.5 }], {
        ...label,
        text: () => 'Cold aisle',
        fill: 'var(--muted-foreground)',
      })
    ),
  ],
  scales: {
    x: { scale: scaleLinear().domain([0, 30]), axis: false },
    y: { scale: scaleLinear().domain([16.6, 0]), axis: false },
  },
  color: { domain: levels.map(({ level }) => level), range: levels.map(({ color }) => color) },
  margin: 0,
  focusRing: false,
  tooltip: {
    use: tooltip,
    items: [
      { id: 'rack', label: 'Rack', text: ({ datum }) => datum.name },
      { id: 'heat', label: 'Heat', text: ({ datum }) => `${datum.degrees}°` },
      { id: 'level', label: 'State', text: ({ datum }) => datum.level },
    ],
  },
});

export function Map5() {
  return (
    <Frame className="@container w-full max-w-2xl">
      <FrameHeader className="h-12 flex-row items-center justify-between gap-4 px-4 py-0">
        <FrameTitle>Hall 1 from above</FrameTitle>
        <Badge variant="warning">{tooHot.length} racks too hot</Badge>
      </FrameHeader>
      <FramePanel className="grid @xl:grid-cols-[1fr_11rem] gap-5 p-4">
        <Chart
          ariaLabel={`Twenty racks in two rows. ${hottest.name} is the hottest, with ${hottest.degrees}°, right under the fan that is off`}
          definition={definition}
          height={230}
          initialWidth={434}
        />
        <div className="flex flex-col items-start gap-3 text-muted-foreground text-sm">
          <p>
            <span className="block font-bold text-3xl text-foreground tabular-nums">
              {hottest.degrees}°
            </span>
            in {hottest.name}, the hottest rack
          </p>
          <p>Fan 2 is off since 10:40. The limit is 27°.</p>
          <Button className="mt-auto" size="sm" variant="outline">
            Send someone
          </Button>
        </div>
      </FramePanel>
    </Frame>
  );
}
