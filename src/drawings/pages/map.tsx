import { beat, box, circle, mix, path, seen, soft, type Spot } from '@/drawings/geometry';
import { Clip, Dot, Ink, Label, makePlan, Solid, Tint } from '@/drawings/plan';

type Place = { lon: number; lat: number };

const coasts = [
  [
    -5.7, 50.1, -5.2, 50, -4.2, 50.4, -3.6, 50.2, -3.4, 50.6, -2.5, 50.5, -1.3, 50.8, 0.3, 50.7,
    1.4, 51.2, 1.4, 51.4, 0.6, 51.5, 1.6, 52.1, 1.7, 52.7, 1.3, 52.9, 0.4, 53, 0.1, 52.9, 0.3, 53.2,
    -0.1, 53.7, -0.1, 54.1, -1.2, 54.6, -1.5, 55.1, -2, 55.8, -2.7, 56.05, -3.6, 56, -2.6, 56.3,
    -3.1, 56.4, -2.4, 56.7, -2, 57.2, -1.8, 57.6, -5.8, 57.6, -5.6, 57.2, -6.2, 56.7, -5.5, 56.4,
    -5.7, 55.4, -4.9, 55.9, -4.6, 55.4, -5.1, 54.8, -4.4, 54.7, -3.1, 54.95, -3.6, 54.5, -2.9, 54.1,
    -3.1, 53.4, -4.5, 53.4, -4.6, 52.85, -4.1, 52.7, -4.2, 52.3, -5.2, 51.9, -4.9, 51.6, -4.2, 51.6,
    -3.2, 51.4, -2.7, 51.6, -3.1, 51.2, -4.2, 51.2, -4.6, 50.9, -5.1, 50.4, -5.7, 50.1,
  ],
  [
    -7.4, 55.4, -6.1, 55.2, -5.5, 54.6, -5.7, 54.2, -6.3, 54, -6.1, 53.5, -6, 53, -6.4, 52.2, -8.2,
    51.8, -9.8, 51.5, -10.3, 52.1, -9.6, 52.5, -9.4, 53, -9, 53.2, -10.2, 53.4, -9.9, 54.2, -8.6,
    54.3, -8.2, 54.6, -8.7, 54.7, -8.3, 55.1, -7.4, 55.4,
  ],
  [
    0, 49.5, 0.3, 49.7, 1.5, 50.1, 1.6, 50.9, 3.4, 51.4, 4.1, 52, 4.8, 53, 7, 53.4, 9, 54, 9, 49, 0,
    49.5,
  ],
].map((numbers) =>
  numbers.flatMap((lon, index) =>
    index % 2 === 0 ? [{ lon, lat: numbers.at(index + 1) ?? 0 }] : []
  )
);
const cities = [
  { name: 'Dublin', lon: -6.26, lat: 53.35, dx: -8, dy: 0, anchor: 'end' },
  { name: 'Leeds', lon: -1.55, lat: 53.8, dx: 0, dy: 15, anchor: 'middle' },
  { name: 'Bristol', lon: -2.59, lat: 51.45, dx: 8, dy: 0, anchor: 'start' },
] as const;

const steps = (from: number, to: number, by: number) =>
  Array.from({ length: Math.round((to - from) / by) + 1 }, (_, index) => from + index * by);
const along = (lat: number, from = -180, to = 180, by = 7.5) =>
  steps(from, to, by).map((lon) => ({ lon, lat }));
const down = (lon: number, from = -90, to = 90, by = 7.5) =>
  steps(from, to, by).map((lat) => ({ lon, lat }));

const gridBy = (by: number) => [
  ...steps(by - 180, 180 - by, by).map((lon) => down(lon)),
  ...steps(by - 90, 90 - by, by).map((lat) => along(lat)),
];
const grid = gridBy(15);
const edges = [
  ...[-180, 180].map((lon) => down(lon, -90, 90, 2.5)),
  ...[-90, 90].map((lat) => along(lat, -180, 180, 2.5)),
];

const piece = { west: -16.4, east: 8, south: 49.75, north: 57.35 };
const outline = [
  ...along(piece.north, piece.west, piece.east, 6.1),
  ...along(piece.south, piece.west, piece.east, 6.1).toReversed(),
];
const fineGrid = [
  ...steps(-16, 7, 1).map((lon) => down(lon, piece.south, piece.north, 7.6)),
  ...steps(50, 57, 1).map((lat) => along(lat, piece.west, piece.east, 24.4)),
];

const degree = Math.PI / 180;
const tilt = 35 * degree;

const project = ({ lon, lat }: Place, bend: number) => {
  const [side, up, view] = [lon * degree * bend, lat * degree * bend, tilt * bend];
  return {
    x: (Math.cos(up) * Math.sin(side)) / bend,
    y: (Math.cos(up) * Math.cos(side) * Math.sin(view) - Math.sin(up) * Math.cos(view)) / bend,
    isInFront: Math.sin(up) * Math.sin(view) + Math.cos(up) * Math.cos(side) * Math.cos(view) >= 0,
  };
};
const inFront = (line: Place[], bend: number) =>
  line.map((place) => project(place, bend)).filter(({ isInFront }) => isInFront);

const horizon = (bend: number) =>
  [steps(-90, 90, 0.6), steps(90, 270, 0.6)].map((half) =>
    half
      .map((angle) => ({ x: Math.cos(angle * degree), y: Math.sin(angle * degree) }))
      .filter(({ x, y }) => {
        const up = Math.asin(-y * Math.cos(tilt * bend));
        const side = Math.atan2(x, y * Math.sin(tilt * bend));
        return Math.abs(up) <= 90 * degree * bend && Math.abs(side) <= 180 * degree * bend;
      })
      .map(({ x, y }) => ({ x: x / bend, y: y / bend }))
  );

const tidy = (value: number) => Math.round(value * 100) / 100;
const range = (values: number[]) => ({ low: Math.min(...values), high: Math.max(...values) });

const cameraFor = (world: Spot[], bend: number, zoom: number) => {
  const [x, y] = [range(world.map((spot) => spot.x)), range(world.map((spot) => spot.y))];
  const from = project({ lon: piece.west, lat: piece.north }, bend);
  const to = project({ lon: piece.east, lat: piece.south }, bend);
  const whole = Math.min(440 / (x.high - x.low), 224 / (y.high - y.low));
  const [wide, high] = [440 / (to.x - from.x), 228 / (to.y - from.y)];
  const [scaleX, scaleY] = [whole * (wide / whole) ** zoom, whole * (high / whole) ** zoom];
  const share = (1 / whole - 1 / scaleY) / (1 / whole - 1 / high);
  const middleX = mix(x.low + x.high, from.x + to.x, share) / 2;
  const middleY = mix(y.low + y.high, from.y + to.y, share) / 2;
  return (spot: Spot) => ({
    x: tidy(240 + (spot.x - middleX) * scaleX),
    y: tidy(128 + (spot.y - middleY) * scaleY),
  });
};

const globe = { x: 72, y: 186, r: 36 };
const onGlobe = (line: Place[]) =>
  path(
    inFront(line, 1).map(({ x, y }) => ({ x: globe.x + x * globe.r, y: globe.y + y * globe.r }))
  );
const globeGrid = gridBy(30).map(onGlobe).join('');

const Globe = () => (
  <>
    <Solid d={circle(globe.x, globe.y, globe.r)} />
    <Ink as="detail" d={globeGrid} />
    <Solid d={`${onGlobe(outline)}z`} />
    <Tint d={`${onGlobe(outline)}z`} opacity={4} />
  </>
);

const loop = 9;
const [unrolls, zooms, returns] = [0.9, 3.2, 7];

export const { Hero, Compact } = makePlan({
  loop,
  still: 6,
  compact: { x: 12, y: 6, width: 456, height: 244 },
  draw: (time, id) => {
    const bend = mix(1, 0.001, beat(time, unrolls, 2) - beat(time, returns + 0.6, 1.4));
    const zoom = beat(time, zooms, 1.5) - beat(time, returns, 1.2);
    const bent = (lines: Place[][]) => lines.map((line) => inFront(line, bend));
    const [world, rim] = [bent(grid), bent(edges)];
    const toSheet = cameraFor([...world, ...rim].flat(), bend, zoom);
    const drawn = (lines: Spot[][]) => lines.map((line) => path(line.map(toSheet))).join('');
    const sheet = `${drawn(bent([outline]))}z`;
    const land = drawn(bent(coasts));
    const near = soft(zoom, 0.5, 0.9);

    return (
      <>
        <Clip id={`${id}-view`} d={box({ x: 8, y: 8, w: 464, h: 240, r: 0 })} />
        <Clip id={`${id}-sheet`} d={sheet} />
        <g clipPath={`url(#${id}-view)`} opacity={1 - soft(zoom, 0.55, 0.95)}>
          <Ink as="detail" d={drawn(world)} />
          <Ink d={drawn([...rim, ...horizon(bend)])} />
        </g>
        <Solid d={sheet} />
        <Tint d={sheet} opacity={2 * (1 - near)} />
        <g clipPath={`url(#${id}-sheet)`} opacity={near}>
          <Ink as="guide" d={drawn(bent(fineGrid))} />
          <Solid d={land} />
          <Tint d={land} opacity={2} />
        </g>
        <Ink d={sheet} />
        <g opacity={seen(time, zooms + 1.45, returns)}>
          <Globe />
        </g>
        {cities.map(({ name, dx, dy, anchor, ...place }) => {
          const { x, y } = toSheet(project(place, bend));
          return (
            <g key={name}>
              <Dot r={mix(1.5, 3, near)} x={x} y={y} />
              <Label anchor={anchor} x={x + dx} y={y + dy} opacity={soft(zoom, 0.94, 1)}>
                {name}
              </Label>
            </g>
          );
        })}
      </>
    );
  },
});
