import {
  around,
  type Box,
  box,
  circle,
  part,
  path,
  rod,
  scaled,
  soft,
  type Spot,
  swing,
} from '@/drawings/geometry';
import { Lines } from '@/drawings/parts';
import { Clip, Dot, Drawn, Ink, Joint, Label, makePlan, Solid, Tint } from '@/drawings/plan';

const card: Box = { x: 26, y: 58, w: 152, h: 116, r: 18 };
const panel: Box = { x: 30, y: 62, w: 144, h: 108, r: 14 };
const save: Box = { x: 94, y: 134, w: 76, h: 32, r: 10 };
const cornerCenter = ({ x, y, w, h, r }: Box): Spot => ({ x: x + w - r, y: y + h - r });

const zoom = 7;
const loupe = { x: 332, y: 128, r: 116 };
const spot = { x: cornerCenter(card).x + 4.5, y: cornerCenter(card).y + 5.5, r: loupe.r / zoom };
const eye: Spot = {
  x: (loupe.x - zoom * spot.x) / (1 - zoom),
  y: (loupe.y - zoom * spot.y) / (1 - zoom),
};
const grown = (shape: Box) => scaled(shape, eye, zoom);
const needle = cornerCenter(grown(card));
const pens = [save, panel, card].map(({ r }) => r * zoom);
const paddings = [12, 16].map((radius) => radius * zoom);

const far = Math.hypot(loupe.x - eye.x, loupe.y - eye.y);
const reach = Math.sqrt(far ** 2 - loupe.r ** 2);
const rays = [-1, 1].map((side) => {
  const heading = Math.atan2(loupe.y - eye.y, loupe.x - eye.x) + side * Math.asin(loupe.r / far);
  return path([around(eye, reach / zoom, heading), around(eye, reach, heading)]);
});

const sidesOf = ({ x, y, w, h, r }: Box) =>
  `M${x + w} ${y + h - r}v${2 * r - h}a${r} ${r} 0 0 0 ${-r} ${-r}h${2 * r - w}a${r} ${r} 0 0 0 ${-r} ${r}v${h - 2 * r}a${r} ${r} 0 0 0 ${r} ${r}h${w - 2 * r}`;
const cornerOf = ({ x, y, w, h, r }: Box) => `M${x + w} ${y + h - r}a${r} ${r} 0 0 1 ${-r} ${r}`;

const [draws, returns, forgets] = [0.7, 4, 5.6];
const turnedAt = (time: number) =>
  swing(part(time, draws, draws + 1.8)) - swing(part(time, returns, returns + 1.5));

type NestProps = { id: string; size?: (shape: Box) => Box; share: number; kept: number };

const Nest = ({ id, size = (shape) => shape, share, kept }: NestProps) => (
  <>
    <Clip id={id} d={box(size(card)) + box(size(panel))} />
    <g clipPath={`url(#${id})`}>
      <Tint d={box(size(card))} opacity={2} />
    </g>
    <Tint d={box(size(save))} />
    {[card, panel, save].map((shape) => (
      <g key={shape.r}>
        <Ink d={sidesOf(size(shape))} />
        <Drawn d={cornerOf(size(shape))} opacity={kept} share={share} />
      </g>
    ))}
  </>
);

const Arm = ({ heading }: { heading: number }) => (
  <>
    <Solid d={rod(needle, around(needle, card.r * zoom, heading), 8)} />
    {pens.map((radius) => (
      <Joint key={radius} {...around(needle, radius, heading)} />
    ))}
    {paddings.map((radius) => (
      <Label key={radius} {...around(needle, radius, heading)}>
        4
      </Label>
    ))}
    <Joint {...needle} r={4.5} />
    <Dot {...needle} />
  </>
);

const names = [
  { name: 'Button 10', y: needle.y + 8 * zoom },
  { name: 'Panel 14', y: needle.y + 12 * zoom },
  { name: 'Card 18', y: needle.y + 16 * zoom },
];

export const { Hero, Compact } = makePlan({
  loop: 6.6,
  still: 4.75,
  compact: { x: 18, y: 4, width: 440, height: 248 },
  draw: (time, id) => {
    const turned = turnedAt(time);
    const share = time < returns ? turned : 1;
    const kept = 1 - soft(time, forgets, forgets + 0.5);

    return (
      <>
        <Clip id={`${id}-loupe`} d={circle(loupe.x, loupe.y, loupe.r)} />
        <Nest id={`${id}-small`} kept={kept} share={share} />
        <Lines lengths={[52, 104, 84]} pitch={15} x={card.x + 18} y={card.y + 25} />
        <Label x={save.x + save.w / 2 - 3} y={save.y + save.h / 2}>
          Save
        </Label>
        <Ink as="guide" d={rays.join('')} />
        <Ink d={circle(spot.x, spot.y, spot.r) + circle(loupe.x, loupe.y, loupe.r)} />
        <g clipPath={`url(#${id}-loupe)`}>
          <Nest id={`${id}-large`} kept={kept} share={share} size={grown} />
          {names.map(({ name, y }) => (
            <Label anchor="end" key={name} x={needle.x - 13} y={y}>
              {name}
            </Label>
          ))}
          <Arm heading={(turned * Math.PI) / 2} />
        </g>
      </>
    );
  },
});
