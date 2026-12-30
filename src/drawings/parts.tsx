import { type Box, box, circle, type Spot } from '@/drawings/geometry';
import { Dot, Ink, Label, Solid, Tint } from '@/drawings/plan';

export const Pointer = ({ x, y, press = 0 }: Spot & { press?: number }) => (
  <>
    <Dot x={x} y={y} r={2.5} />
    <Ink d={circle(x, y, 7)} opacity={0.6} />
    {press > 0 && press < 1 ? <Ink d={circle(x, y, 7 + 11 * press)} opacity={1 - press} /> : null}
  </>
);

type PlateProps = { at: Box; name?: string; tint?: number; quiet?: boolean };

export const Plate = ({ at, name, tint = 0, quiet }: PlateProps) => (
  <>
    <Solid d={box(at)} />
    {tint > 0 ? <Tint d={box(at)} opacity={tint} /> : null}
    <Label quiet={quiet} x={at.x + at.w / 2} y={at.y + at.h / 2}>
      {name}
    </Label>
  </>
);

type LinesProps = Spot & { lengths: readonly number[]; pitch?: number; opacity?: number };

export const Lines = ({ x, y, lengths, pitch = 14, opacity }: LinesProps) => (
  <Ink
    as="detail"
    d={lengths.map((length, index) => `M${x} ${y + index * pitch}h${length}`).join('')}
    opacity={opacity}
  />
);
