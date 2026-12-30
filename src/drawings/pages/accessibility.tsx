import {
  type Box,
  box,
  middleOf,
  mix,
  part,
  path,
  seen,
  settle,
  soft,
  type Spot,
  trip,
} from '@/drawings/geometry';
import { Pointer } from '@/drawings/parts';
import { Drawn, Ink, Label, makePlan, Solid, Tint } from '@/drawings/plan';

const middle = 128;
const lane = 90;
const save: Box = { x: 340, y: middle - 26, w: 112, h: 52, r: 13 };
const pitch = 63;
const fields = ['Part', 'Packs', 'Site', 'Date'].map((name, order) => ({
  name,
  at: { x: 80 + order * pitch, y: middle - 14, w: 46, h: 28, r: 7 },
}));
const stops: Box[] = [...fields.map(({ at }) => at), save];
const ways = [
  { name: 'Hand', y: middle - lane },
  { name: 'Key', y: middle },
  { name: 'Voice', y: middle + lane },
];

const glides = { at: 0.6, takes: 0.9 };
const tabs = [2.4, 2.75, 3.1, 3.45, 3.8];
const speaks = { at: 5, takes: 0.9 };
const answers = [1.5, 4.25, 5.9];
const forgets = 7.3;

const bend = (from: Spot, over: Spot, down: Spot, to: Spot, share: number) => {
  const [first, second, third] = [
    middleOf(from, over, share),
    middleOf(over, down, share),
    middleOf(down, to, share),
  ];
  return middleOf(middleOf(first, second, share), middleOf(second, third, share), share);
};
const glideAt = (share: number) =>
  bend(
    { x: 80, y: middle - lane },
    { x: 220, y: middle - lane - 14 },
    { x: 390, y: middle - lane - 8 },
    { x: 428, y: middle - 9 },
    share
  );

const shares = Array.from({ length: 321 }, (_, index) => index / 320);
const glide = shares.map((share) => ({ share, spot: glideAt(share) }));
const wave = path(
  glide.map(({ share, spot }) => {
    const loud = Math.sin(Math.PI * share) ** 0.7 * (9 + 6 * Math.sin(share * 9 + 0.6));
    const y = 2 * middle - spot.y;
    return { x: spot.x, y: y + loud * Math.sin(share * 2 * Math.PI * 27) };
  })
);

const grown = ({ x, y, w, h, r }: Box, by: number): Box => ({
  x: x - by,
  y: y - by,
  w: w + 2 * by,
  h: h + 2 * by,
  r: r + by,
});

const Hops = ({ time }: { time: number }) =>
  fields.map(({ name, at }, order) => {
    const goes = tabs.at(order + 1) ?? 0;
    const [from, to] = [at.x + at.w / 2, at.x + at.w / 2 + pitch];
    const [leaves, lands] = [at.y - 5, (stops.at(order + 1) ?? save).y - 5];
    return (
      <Drawn
        d={`M${from} ${leaves}C${from} ${leaves - 18} ${to} ${lands - 18} ${to} ${lands}`}
        key={name}
        share={settle(part(time, goes, goes + 0.25))}
      />
    );
  });

const Ring = ({ time }: { time: number }) =>
  stops.map((stop, order) => {
    const [comes, leaves] = [(tabs.at(order) ?? 0) + 0.12, (tabs.at(order + 1) ?? forgets) + 0.05];
    return <Ink d={box(grown(stop, 4))} key={stop.x} opacity={seen(time, comes, leaves, 0.1)} />;
  });

const Answer = ({ time }: { time: number }) => {
  const lit = answers.reduce((sum, at) => sum + seen(time, at, at + 0.75), 0);
  return (
    <>
      <Solid d={box(save)} />
      <Tint d={box(save)} opacity={4 * lit} />
      <Label x={save.x + save.w / 2} y={middle}>
        Save
      </Label>
      {answers.map((at) => {
        const spreads = part(time, at, at + 0.6);
        return spreads > 0 && spreads < 1 ? (
          <Ink d={box(grown(save, mix(4, 18, spreads)))} key={at} opacity={1 - spreads} />
        ) : null;
      })}
    </>
  );
};

export const { Hero, Compact } = makePlan({
  loop: 8.2,
  still: 6.7,
  compact: { x: 70, y: 14, width: 394, height: 228 },
  draw: (time) => {
    const kept = 1 - soft(time, forgets, forgets + 0.5);
    const moved = trip(time, glides.at, forgets, glides.takes - 0.1);

    return (
      <>
        {ways.map(({ name, y }) => (
          <Label anchor="end" key={name} x={64} y={y}>
            {name}
          </Label>
        ))}
        {fields.map(({ name, at }) => (
          <g key={name} opacity={0.75}>
            <Ink as="detail" d={box(at)} />
            <Label x={at.x + at.w / 2} y={middle}>
              {name}
            </Label>
          </g>
        ))}
        <g opacity={kept}>
          <Hops time={time} />
          <Drawn d={wave} share={part(time, speaks.at, speaks.at + speaks.takes)} />
          <Ring time={time} />
        </g>
        <Answer time={time} />
        <Ink d={path(glide.filter(({ share }) => share <= moved).map(({ spot }) => spot))} />
        <Pointer {...glideAt(moved)} press={part(time, 1.45, 1.95)} />
      </>
    );
  },
});
