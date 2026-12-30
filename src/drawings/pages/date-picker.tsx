import type { ReactNode } from 'react';
import {
  beat,
  type Box,
  box,
  circle,
  mix,
  part,
  path,
  settle,
  soft,
  type Spot,
} from '@/drawings/geometry';
import { Pointer } from '@/drawings/parts';
import { Drawn, Ink, Joint, Label, makePlan, Solid, Tint } from '@/drawings/plan';

const field: Box = { x: 52, y: 24, w: 206, h: 34, r: 8 };
const middle = field.y + field.h / 2;
const hinge = field.y + field.h;
const right = field.x + field.w;
const side = 356;
const others: Box[] = [
  { ...field, y: 76 },
  { ...field, y: 128 },
  { x: right - 68, y: 182, w: 68, h: 28, r: 8 },
];

const panel = 30;
const pairs = [0, 1, 2];
const rows = [0, 1, 2, 3, 4, 5];
const [folded, open] = [Math.PI / 2, 0.2];

const text = field.x + 15;
const column = 27;
const days = Array.from({ length: 31 }, (_, index) => index + 1);
const xOf = (day: number) => text + 6 + (day % 7) * column;
const rowOf = (day: number) => Math.floor(day / 7) + 1;
const picked = 14;

const [opens, picks, closes, holds, clears] = [0.7, 2.2, 3.6, 4.2, 6.2];
const loop = 7.2;

const tiltAt = (time: number, pair: number) => {
  const goes = beat(time, opens + pair * 0.2, 0.75);
  const returns = beat(time, closes + (2 - pair) * 0.15, 0.7);
  return mix(folded, open, goes - returns);
};

type Fold = Spot & { fold: number };

const foldsAt = (time: number): Fold[] => {
  const tilts = pairs.map((pair) => tiltAt(time, pair));
  const drops = tilts.map((tilt) => panel * Math.cos(tilt));
  return [...rows, rows.length].map((fold) => {
    const pair = Math.floor(fold / 2);
    const y = drops.slice(0, pair).reduce((sum, drop) => sum + 2 * drop, hinge);
    const out = fold % 2;
    return {
      fold,
      x: side + out * panel * Math.sin(tilts.at(pair) ?? 0),
      y: y + out * (drops.at(pair) ?? 0),
    };
  });
};

const Form = () =>
  others.map((at) => (
    <g key={at.y}>
      <Ink as="detail" d={box(at)} />
      <Ink as="detail" d={`M${at.x + 15} ${at.y + at.h / 2}h${at.w * 0.56 - 1}`} />
    </g>
  ));

const Side = ({ folds }: { folds: Fold[] }) => (
  <>
    <Ink as="guide" d={folds.map(({ x, y }) => `M${right + 8} ${y}H${x - 6}`).join('')} />
    <Ink d={`M${side} ${hinge}V${field.y}h-9V${hinge}z`} />
    <Ink d={path(folds)} />
    {folds.map(({ fold, x, y }) => (
      <Joint key={fold} x={x} y={y} r={2.25} />
    ))}
  </>
);

type PanelProps = { row: number; top: number; bottom: number; children: ReactNode };

const Panel = ({ row, top, bottom, children }: PanelProps) => {
  const share = (bottom - top) / panel;
  return (
    <>
      <Tint d={`M${field.x} ${top}H${right}V${bottom}H${field.x}z`} opacity={(row % 2) * 1.2} />
      <g
        transform={`translate(0 ${(top + bottom) / 2}) scale(1 ${share})`}
        opacity={soft(share, 0.15, 0.6)}
      >
        {children}
      </g>
    </>
  );
};

const Caption = () => (
  <>
    <Label anchor="start" x={text + 15} y={0}>
      December 2026
    </Label>
    <Ink d={`M${right - 34} -4l-4 4l4 4M${right - 18} -4l4 4l-4 4`} opacity={0.6} />
  </>
);

const Week = ({ row }: { row: number }) =>
  days
    .filter((day) => rowOf(day) === row)
    .map((day) => (
      <Label key={day} x={xOf(day)} y={0} opacity={day === picked ? 1 : 0.7}>
        {`${day}`}
      </Label>
    ));

export const { Hero, Compact } = makePlan({
  loop,
  still: 3.1,
  compact: { x: 40, y: 14, width: 360, height: 232 },
  draw: (time) => {
    const folds = foldsAt(time);
    const yOf = (fold: number) => folds.at(fold)?.y ?? hinge;
    const ring = settle(part(time, picks, picks + 0.5));
    const taken = beat(time, holds, 0.6);
    const points = soft(time, 0.1, 0.4) * (1 - soft(time, opens + 0.4, opens + 0.7));
    const asks = 1 - soft(time, holds - 0.3, holds) + soft(time, clears + 0.3, clears + 0.6);

    return (
      <>
        <Form />
        <g opacity={soft(yOf(6), hinge, hinge + 6)}>
          <Solid d={`M${field.x} ${hinge - 8}V${yOf(6)}H${right}V${hinge - 8}z`} />
          <Ink as="guide" d={rows.map((row) => `M${field.x} ${yOf(row)}H${right}`).join('')} />
        </g>
        {rows.map((row) => (
          <Panel key={row} row={row} top={yOf(row)} bottom={yOf(row + 1)}>
            {row === 0 ? <Caption /> : <Week row={row} />}
            {row === rowOf(picked) && ring > 0 ? (
              <Drawn d={circle(xOf(picked), 0, 11)} share={ring} />
            ) : null}
          </Panel>
        ))}
        <Solid d={box(field)} />
        <Side folds={folds} />
        <Label quiet anchor="start" x={text} y={middle} opacity={asks}>
          Pick a date
        </Label>
        <g
          transform={`translate(0 ${mix(hinge, middle, taken)}) scale(1 ${taken})`}
          opacity={1 - soft(time, clears, clears + 0.3)}
        >
          <Label anchor="start" x={text} y={0}>
            14 December 2026
          </Label>
        </g>
        <g opacity={points}>
          <Pointer x={206} y={middle} press={part(time, opens - 0.15, opens + 0.35)} />
        </g>
        <Label quiet anchor="start" x={side + 22} y={middle}>
          From the side
        </Label>
      </>
    );
  },
});
