import { type Box, box, mix, path, seen, trip } from '@/drawings/geometry';
import { Clip, Dot, Ink, Joint, Label, makePlan, Tint } from '@/drawings/plan';

const table: Box = { x: 12, y: 40, w: 126, h: 160, r: 10 };
const rowHeight = table.h / 5;
const ruler = { x: 222, zero: 212, full: 28 };
const chartEnds = 468;

const takes = 1.1;
const returns = 6;
const months = [
  { name: 'Sep', was: 34, becomes: 16, at: 3.8, x: 270 },
  { name: 'Oct', was: 62, becomes: 62, at: returns, x: 328 },
  { name: 'Nov', was: 44, becomes: 78, at: 0.6, x: 386 },
  { name: 'Dec', was: 90, becomes: 50, at: 2.2, x: 444 },
];

const heightOf = (tickets: number) => mix(ruler.zero, ruler.full, tickets / 100);
const marks = Array.from({ length: 11 }, (_, index) => index * 10);
const ticks = marks
  .map((tickets) => `M${ruler.x} ${heightOf(tickets)}h${tickets % 50 === 0 ? -9 : -5}`)
  .join('');

const placesAt = (time: number) =>
  months.map(({ name, was, becomes, at, x }, index) => {
    const tickets = mix(was, becomes, trip(time, at, returns, takes));
    const y = heightOf(tickets);
    const changes = at < returns ? seen(time, at - 0.3, at + takes + 0.4, 0.3) : 0;
    return {
      name,
      tickets: `${Math.round(tickets)}`,
      row: { x: table.x + table.w, y: table.y + (index + 1.5) * rowHeight },
      ring: { x: ruler.x, y },
      spot: { x, y },
      changes: Math.max(changes, seen(time, returns - 0.3, returns + takes + 0.4, 0.3)),
    };
  });

type Place = ReturnType<typeof placesAt>[number];

const Row = ({ name, tickets, row, changes, clip }: Place & { clip: string }) => {
  const top = row.y - rowHeight / 2;
  return (
    <>
      <g clipPath={`url(#${clip})`}>
        <Tint
          d={`M${table.x} ${top}h${table.w}v${rowHeight}h${-table.w}z`}
          opacity={1.6 * changes}
        />
      </g>
      <Ink as="guide" d={`M${table.x} ${top}h${table.w}`} />
      <Label anchor="start" x={table.x + 14} y={row.y} opacity={0.7}>
        {name}
      </Label>
      <Label anchor="end" x={table.x + table.w - 14} y={row.y}>
        {tickets}
      </Label>
    </>
  );
};

const Way = ({ row, ring, spot, changes }: Place) => (
  <>
    <Ink as="guide" d={`M${spot.x} ${ruler.zero}V${spot.y}`} />
    <Ink as="guide" d={path([row, ring, spot])} opacity={1 - changes} />
    <Ink as="transfer" d={path([row, ring, spot])} opacity={changes} />
  </>
);

const Ruler = () => (
  <>
    <Ink d={`M${ruler.x} ${ruler.full}V${ruler.zero}`} />
    <Ink as="detail" d={`${ticks}M${ruler.x} ${ruler.zero}H${chartEnds}`} />
    <Label quiet anchor="end" x={ruler.x - 15} y={ruler.full}>
      100
    </Label>
    <Label quiet anchor="end" x={ruler.x - 15} y={ruler.zero}>
      0
    </Label>
  </>
);

export const { Hero, Compact } = makePlan({
  loop: 8.4,
  still: 1.75,
  compact: { x: 4, y: 20, width: 472, height: 204 },
  draw: (time, id) => {
    const places = placesAt(time);

    return (
      <>
        <Clip id={`${id}-table`} d={box(table)} />
        <Label anchor="start" x={table.x + 14} y={table.y + rowHeight / 2} opacity={0.7}>
          Closed tickets
        </Label>
        {places.map((place) => (
          <Row key={place.name} {...place} clip={`${id}-table`} />
        ))}
        <Ink d={box(table)} />
        {places.map((place) => (
          <Way key={place.name} {...place} />
        ))}
        <Ruler />
        <Ink d={path(places.map(({ spot }) => spot))} />
        {places.map(({ name, ring, spot, changes }) => (
          <g key={name}>
            <Joint {...ring} />
            <Dot {...spot} r={3.5} />
            <Label x={spot.x} y={ruler.zero + 18} opacity={changes}>
              {name}
            </Label>
          </g>
        ))}
      </>
    );
  },
});
