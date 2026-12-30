import type { ReactNode } from 'react';
import { around, type Box, box, part, seen, soft, type Spot, trip } from '@/drawings/geometry';
import { Pointer } from '@/drawings/parts';
import { Ink, Joint, Label, makePlan, Solid, Tint } from '@/drawings/plan';

const screw: Spot = { x: 122, y: 128 };
const plate: Box = { x: screw.x - 24, y: screw.y - 22, w: 240, h: 44, r: 12 };
const tip = plate.x + plate.w;
const tinted = 1.6;

const spread = Math.PI / 10;
const layers = ['Behavior', 'Size', 'Look', 'Words'].map((name, index) => ({
  name,
  lean: (index - 1.5) * spread,
}));
const scale = tip - screw.x + 20;
const [first, last] = [around(screw, scale, -1.7 * spread), around(screw, scale, 1.7 * spread)];

const [closes, presses, opens] = [1.7, 3.7, 5.4];
const [takes, lag] = [1.25, 0.09];

const closedAt = (time: number, layer: number) =>
  trip(time, closes + lag * layer, opens + lag * layer, takes);
const leanAt = (time: number, layer: number) =>
  (layers.at(layer)?.lean ?? 0) * (1 - closedAt(time, layer));

const Layer = ({ lean, children }: { lean: number; children?: ReactNode }) => (
  <g transform={`rotate(${(lean * 180) / Math.PI} ${screw.x} ${screw.y})`}>
    <Solid d={box(plate)} />
    {children}
  </g>
);

const Scale = () => (
  <>
    <Ink as="guide" d={`M${first.x} ${first.y}A${scale} ${scale} 0 0 1 ${last.x} ${last.y}`} />
    {layers.map(({ name, lean }) => (
      <Label key={name} anchor="start" {...around(screw, scale + 10, lean)}>
        {name}
      </Label>
    ))}
  </>
);

const Height = () => (
  <Ink
    as="detail"
    d={`M${tip + 10} ${plate.y}v${plate.h}M${tip + 6} ${plate.y + 4}l8 -8M${tip + 6} ${plate.y + plate.h + 4}l8 -8`}
  />
);

const Screw = () => (
  <>
    <Joint {...screw} r={9} />
    <Ink d={`M${screw.x - 4.5} ${screw.y}h9M${screw.x} ${screw.y - 4.5}v9`} />
  </>
);

export const { Hero, Compact } = makePlan({
  loop: 7.6,
  still: 0.7,
  compact: { x: 90, y: 4, width: 302, height: 248 },
  draw: (time) => {
    const pressed = seen(time, presses, presses + 0.6);
    const shines = tinted * soft(closedAt(time, 3), 0.6, 1) + 1.4 * pressed;

    return (
      <>
        <Scale />
        <Layer lean={leanAt(time, 0)} />
        <Layer lean={leanAt(time, 1)}>
          <Height />
        </Layer>
        <Layer lean={leanAt(time, 2)}>
          <Tint d={box(plate)} opacity={tinted} />
        </Layer>
        <Layer lean={leanAt(time, 3)}>
          <Tint d={box(plate)} opacity={shines} />
          <Label anchor="start" x={screw.x + 22} y={screw.y}>
            Add docking station
          </Label>
        </Layer>
        <Pointer
          {...around(screw, 180, leanAt(time, 0))}
          press={part(time, presses, presses + 0.6)}
        />
        <Screw />
      </>
    );
  },
});
