import { areaOf, type Box, box, mix, seen, soft, trip } from '@/drawings/geometry';
import { Lines, Plate, Pointer } from '@/drawings/parts';
import { Clip, Ink, Label, makePlan, Span, Tint } from '@/drawings/plan';

const page: Box = { x: 40, y: 18, w: 400, h: 186, r: 14 };
const { left, right, top, bottom } = areaOf(page);
const open = 236;
const pitch = 25;
const rows = [
  { starts: 58, middle: 70 },
  { starts: 44, middle: 92 },
  { starts: 66, middle: 60 },
  { starts: 50, middle: 84 },
  { starts: 60, middle: 72 },
  { starts: 46, middle: 88 },
].map((row, index) => ({ ...row, y: top + 38 + index * pitch }));
const picked = 2;
const row = rows.at(picked) ?? { y: 0 };

const List = () => (
  <>
    {rows.map(({ starts, y }) => (
      <Ink as="detail" d={`M${left + 20} ${y}h${starts}`} key={y} />
    ))}
    {rows.map(({ middle, y }) => (
      <Ink as="detail" d={`M236 ${y}h${middle}M372 ${y}h44`} key={y} opacity={0.8} />
    ))}
    <Ink as="guide" d={rows.map(({ y }) => `M${left} ${y + pitch / 2}H${right}`).join('')} />
  </>
);

const Facts = ({ edge }: { edge: number }) => (
  <>
    <Ink d={`M${edge} ${top}V${bottom}`} />
    <Label anchor="start" x={edge + 16} y={top + 22}>
      PO-48221
    </Label>
    <Lines lengths={[52, 44, 58]} pitch={20} x={edge + 16} y={top + 50} />
    <Ink
      as="detail"
      d={`M${edge + 128} ${top + 50}h52M${edge + 140} ${top + 70}h40M${edge + 118} ${top + 90}h62`}
    />
    <Ink as="detail" d={`M${edge} ${bottom - 38}H${right}`} />
    <Plate at={{ x: edge + 118, y: bottom - 29, w: 66, h: 20, r: 6 }} name="Approve" tint={1} />
  </>
);

export const { Hero, Compact } = makePlan({
  loop: 7,
  still: 3,
  compact: { x: 32, y: 10, width: 416, height: 202 },
  draw: (time, id) => {
    const share = trip(time, 1.1, 5, 0.9);
    const edge = mix(right + 1, open, share);
    const rests = soft(time, 1.9, 2.3) * (1 - soft(time, 4.6, 5));

    return (
      <>
        <Clip id={`${id}-page`} d={box(page)} />
        <Clip id={`${id}-free`} d={`M${left} ${top}H${edge}V${bottom}H${left}z`} />
        <Ink d={box(page)} />
        <g clipPath={`url(#${id}-page)`}>
          <g clipPath={`url(#${id}-free)`}>
            <List />
            <Tint
              d={`M${left} ${row.y - pitch / 2}H${edge}v${pitch}H${left}z`}
              opacity={1.6 * seen(time, 0.6, 6.4)}
            />
          </g>
          <Tint d={`M${edge} ${top}H${right}V${bottom}H${edge}z`} opacity={share} />
          <Facts edge={edge} />
        </g>
        <Ink as="transfer" d={`M${left + 96} ${row.y}H${edge - 8}`} opacity={rests} />
        <Pointer press={soft(time, 0.7, 1.2)} x={left + 134} y={row.y} />
        <g opacity={rests}>
          <Span at={226} foot={bottom + 4} from={left} to={open}>
            Still in view
          </Span>
          <Span at={226} foot={bottom + 4} from={open} to={right}>
            One order
          </Span>
        </g>
      </>
    );
  },
});
