import {
  around,
  beat,
  type Box,
  box,
  journey,
  middleOf,
  path,
  soft,
  type Spot,
} from '@/drawings/geometry';
import { Ink, Joint, Label, makePlan, Solid, Tint } from '@/drawings/plan';

const whole: Box = { x: 32, y: 30, w: 380, h: 160, r: 0 };
const bar: Box = { x: 32, y: 214, w: 380, h: 22, r: 0 };
const [total, over] = [100, 12];
const folders = [
  { name: 'Backups', amount: 45 },
  { name: 'Photos', amount: 25 },
  { name: 'Videos', amount: 15 },
  { name: 'Logs', amount: 10 },
  { name: 'Mail', amount: 5 },
];

const [starts, runs, each] = [0.7, 0.75, 1.2];
const [parks, heals] = [5.6, 6.8];
const loop = 7.8;

type Piece = { name: string; amount: number; at: Box; rest: Box; left: number };

const pieces = folders.reduce<Piece[]>((done, { name, amount }, index) => {
  const { rest, left } = done.at(-1) ?? { rest: whole, left: total };
  const { x, y, w, h } = rest;
  const [across, down] = index % 2 === 0 ? [amount / left, 1] : [1, amount / left];
  const next = {
    ...rest,
    x: across < 1 ? x + w * across : x,
    y: down < 1 ? y + h * down : y,
    w: across < 1 ? w * (1 - across) : w,
    h: down < 1 ? h * (1 - down) : h,
  };
  const at = { ...rest, w: w * across, h: h * down };
  return [...done, { name, amount, at, rest: next, left: left - amount }];
}, []);

const cuts = pieces.slice(0, -1).map(({ at, rest, left }, index) => {
  const outside = index % 2 === 0 ? { x: rest.x, y: at.y + at.h } : { x: at.x + at.w, y: rest.y };
  const top = { x: rest.x, y: rest.y };
  const [from, to] = index === 0 ? [top, { x: rest.x, y: bar.y + bar.h }] : [outside, top];
  const long = Math.hypot(to.x - from.x, to.y - from.y);
  return {
    from,
    to,
    long,
    before: middleOf(from, to, -over / long),
    mark: bar.x + (bar.w * (total - left)) / total,
    at: starts + index * each,
  };
});

const home: Spot = { x: 440, y: 40 };
const wayOut: Spot = { ...home, y: cuts.at(-1)?.to.y ?? home.y };
const stops = [
  ...cuts.flatMap(({ before, to, at }) => [
    { ...before, at, takes: 0.4 },
    { ...to, at: at + runs, takes: runs },
  ]),
  { ...wayOut, at: parks, takes: 0.4 },
  { ...home, at: parks + 0.5, takes: 0.5 },
];

const blade = ({ x, y }: Spot) =>
  path(
    Array.from({ length: 20 }, (_, index) =>
      around({ x, y }, index % 2 === 0 ? 10 : 7.5, (index * Math.PI) / 10 + (x + y) / 36)
    )
  );

const Folder = ({ piece, isWhole }: { piece: Piece; isWhole: number }) => {
  const { name, amount, at, left } = piece;
  const w = (bar.w * amount) / total;
  const share = { ...bar, x: bar.x + bar.w - (bar.w * left) / total - w, w };
  return (
    <>
      <Tint d={box(at) + box(share)} opacity={2 * isWhole} />
      <Label x={at.x + at.w / 2} y={at.y + at.h / 2} opacity={1 - isWhole}>
        {name}
      </Label>
      <Label quiet x={share.x + w / 2} y={bar.y + bar.h / 2} opacity={1 - isWhole}>
        {`${amount}`}
      </Label>
    </>
  );
};

export const { Hero, Compact } = makePlan({
  loop,
  still: 3.5,
  compact: { x: 22, y: 12, width: 400, height: 234 },
  draw: (time) => {
    const mill = journey(time, home, stops);
    const heal = soft(time, heals, heals + 0.5);
    const lines = cuts.flatMap(({ from, to, long, mark, at }, index) => {
      const share = Math.max(beat(time, at, runs) * (1 + over / long) - over / long, 0);
      const cut = path([from, middleOf(from, to, share)]);
      return index === 0 ? [cut] : [cut, `M${mark} ${bar.y}v${bar.h * share}`];
    });

    return (
      <>
        {pieces.map((piece, index) => {
          const done = starts + Math.min(index, cuts.length - 1) * each + runs;
          const isWhole = 1 - soft(time, done - 0.1, done + 0.3) * (1 - heal);
          return <Folder key={piece.name} isWhole={isWhole} piece={piece} />;
        })}
        <Ink d={box(whole) + box(bar)} />
        <Ink d={lines.join('')} opacity={1 - heal} />
        <Label anchor="start" x={bar.x + bar.w + 10} y={bar.y + bar.h / 2}>
          100 GB
        </Label>
        <Solid d={`${blade(mill)}z`} />
        <Joint {...mill} r={2} />
      </>
    );
  },
});
