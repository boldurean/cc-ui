import { makeDrawing, Note, opacity, shown } from '@/drawings/kit';
import { Label } from '@/drawings/ui';

// The outer radius is the inner radius plus the padding, so the gap stays even around the corner.
// Two corners of the same three parts, 8 px apart, drawn large.
const loop = 7;
const pad = 8;
const size = { w: 84, h: 44 };
const nested = [26, 18, 10];
const same = [10, 10, 10];
const fills = ['fill-foreground/8', 'fill-background', 'fill-primary'];

const corner = (inset: number, radius: number) =>
  `M${inset} ${size.h}V${inset + radius}a${radius} ${radius} 0 0 1 ${radius} -${radius}H${size.w}V${size.h}z`;

const Corner = ({ radii, className }: { radii: readonly number[]; className: string }) => (
  <g className={className}>
    {radii.map((radius, index) => (
      <path key={fills.at(index)} d={corner(index * pad, radius)} className={fills.at(index)} />
    ))}
  </g>
);

export const { Hero, Compact } = makeDrawing({
  name: 'layout',
  loop,
  width: size.w,
  height: size.h,
  scale: 4.2,
  top: 18,
  tracks: {
    nested: opacity([0, 1], [3, 1], [3.3, 0], [5.9, 0], [6.2, 1], [loop, 1]),
    same: opacity([0, 0], [3, 0], [3.3, 1], [5.9, 1], [6.2, 0], [loop, 0]),
    good: shown(loop, 0, 3),
    bad: shown(loop, 3.3, 5.9),
  },
  part: (
    <>
      <Corner radii={nested} className="layout-nested" />
      <Corner radii={same} className="layout-same" />
      <Label x={34} y={30} size={6} className="fill-primary-foreground">
        New order
      </Label>
    </>
  ),
  notes: ({ x, y }) => (
    <>
      {[
        ['Dialog', 0, 26],
        ['Card', 1, 18],
        ['Button', 2, 10],
      ].map(([name, index, radius]) => {
        const at = y(size.h) - 18 - (2 - Number(index)) * 26;
        return (
          <g key={name}>
            <path
              d={`M${x(Number(index) * pad) + (index === 0 ? 3 : 6)} ${at}H${x(0) - 14}`}
              className="stroke-draw-line"
            />
            <Note x={x(0) - 20} y={at} anchor="end" className="layout-good">
              {`${name} ${radius}`}
            </Note>
            <Note x={x(0) - 20} y={at} anchor="end" className="layout-bad">
              {`${name} 10`}
            </Note>
          </g>
        );
      })}
      <Note x={x(size.w)} y={y(size.h) + 12} anchor="end" className="layout-good">
        Each radius is the next one in plus 8, and the gap stays even
      </Note>
      <Note x={x(size.w)} y={y(size.h) + 12} anchor="end" className="layout-bad">
        All 10, and the gap swells at the corner
      </Note>
    </>
  ),
});
