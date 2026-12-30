import {
  around,
  type Box,
  box,
  circle,
  ease,
  mix,
  part,
  path,
  type Spot,
} from '@/drawings/geometry';
import { Dot, Ink, Joint, Label, makePlan, Solid, Tint } from '@/drawings/plan';

const names = ['Day', 'Week', 'Month', 'Year'];
const width = 88;
const track: Box = { x: 64, y: 150, w: names.length * width, h: 44, r: 12 };
const ground = track.y - 14;
const leg = 92;
const spread = Math.asin(width / 2 / leg);

const each = 1.5;
const walks = 0.95;
const steps = names.length - 1;
const loop = 2 * steps * each;

const placeAt = (time: number) => {
  const turn = Math.floor(time / each);
  const moved = turn + ease(part(time % each, each - walks, each));
  return moved > steps ? 2 * steps - moved : moved;
};

const footAt = (index: number): Spot => ({ x: track.x + index * width, y: ground });

const Dividers = ({ place }: { place: number }) => {
  const stands = footAt(Math.min(Math.floor(place), steps - 1) + 1);
  const leans = spread * (2 * (place % 1 || Number(place === steps)) - 1);
  const top = around(stands, leg, leans - Math.PI / 2);
  const free = around(top, leg, Math.PI / 2 - leans);
  const handle = around(top, 20, -Math.PI / 2);

  return (
    <>
      <Ink
        as="transfer"
        d={path(
          [-1, -0.6, -0.2, 0.2, 0.6, 1].map((lean) =>
            around(stands, leg, lean * spread - Math.PI / 2)
          )
        )}
        opacity={0.5}
      />
      <Ink d={path([stands, top, free])} />
      <Ink d={path([top, handle])} />
      <Ink d={circle(top.x, top.y, 7)} />
      <Joint {...top} r={3} />
      <Dot {...stands} r={2.5} />
      <Dot {...free} r={2.5} />
    </>
  );
};

export const { Hero, Compact } = makePlan({
  loop,
  still: 1.1,
  compact: { x: 52, y: 20, width: 376, height: 186 },
  draw: (time) => {
    const place = placeAt(time);
    const thumb: Box = {
      x: track.x + 4 + place * width,
      y: track.y + 4,
      w: width - 8,
      h: 36,
      r: 8,
    };

    return (
      <>
        <Ink
          as="detail"
          d={`M${track.x - 16} ${ground}h${track.w + 32}${names.map((_, index) => `M${track.x + index * width} ${ground - 5}v10`).join('')}M${track.x + track.w} ${ground - 5}v10`}
        />
        <Tint d={box(track)} />
        <Ink d={box(track)} />
        <Solid d={box(thumb)} />
        {names.map((name, index) => (
          <Label
            key={name}
            quiet={Math.abs(place - index) > 0.5}
            x={track.x + (index + 0.5) * width}
            y={track.y + track.h / 2}
          >
            {name}
          </Label>
        ))}
        <Dividers place={place} />
        <Label quiet x={mix(track.x, track.x + track.w, 0.5)} y={track.y + track.h + 26}>
          Every step is the same
        </Label>
      </>
    );
  },
});
