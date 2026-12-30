import {
  beat,
  type Box,
  box,
  circle,
  morph,
  part,
  settle,
  slants,
  soft,
  type Spot,
  spring,
} from '@/drawings/geometry';
import { Lines, Pointer } from '@/drawings/parts';
import { Clip, Drawn, Ink, Joint, Label, makePlan, Solid, Tint } from '@/drawings/plan';

const travel = 20;
const cap = { y: 38, h: 34 };
const deck = { y: 112, h: 9, from: 52, to: 264 };
const wire = 186;
const back = 226;
const reach = 17;
const source = { x: 28, y: 206 };
const command = { x: 104, from: 2.2, to: 5 };
const letter = { x: 212, from: 3.1, to: 4.8 };
const keys = [
  {
    name: 'Command',
    x: command.x,
    holds: [command],
    sign: 'M3 -6v12a3 3 0 1 0 3 -3h-12a3 3 0 1 0 3 3v-12a3 3 0 1 0 -3 3h12a3 3 0 1 0 -3 -3',
  },
  {
    name: 'K',
    x: letter.x,
    holds: [{ from: 0.7, to: 1.5 }, letter],
    sign: 'M-4 -5.5v11M4 -5.5l-8 7M-0.6 -1.4L4.4 5.5',
  },
];
type Key = (typeof keys)[number];

const small: Box = { x: 300, y: 172, w: 34, h: 28, r: 8 };
const large: Box = { x: 300, y: 44, w: 164, h: 156, r: 14 };
const [opens, shuts, loop] = [letter.from + 0.45, 6.6, 7.8];

const depthAt = (time: number, { holds }: Key) =>
  holds.reduce(
    (sum, { from, to }) =>
      sum + settle(part(time, from, from + 0.2)) - settle(part(time, to, to + 0.3)),
    0
  );
const liveAt = (time: number, from: number, to: number) => ({
  share: part(time, from, from + 0.3),
  opacity: 1 - soft(time, to, to + 0.2),
});

const capAt = (x: number, y: number) =>
  `M${x - 31} ${y + 34}Q${x - 37} ${y + 34} ${x - 36} ${y + 29}L${x - 29} ${y + 6}Q${x - 27} ${y} ${x - 21} ${y}H${x + 21}Q${x + 27} ${y} ${x + 29} ${y + 6}L${x + 36} ${y + 29}Q${x + 37} ${y + 34} ${x + 31} ${y + 34}z`;

const KeyCap = ({ of, time }: { of: Key; time: number }) => {
  const { x, sign, holds } = of;
  const depth = depthAt(time, of);
  const y = cap.y + travel * depth;
  const foot = wire - 3.5 - travel * (1 - depth);
  const touching = holds.reduce(
    (sum, { from, to }) => sum + soft(time, from - 0.35, from - 0.1) - soft(time, to, to + 0.25),
    0
  );
  return (
    <>
      <Ink as="detail" d={spring(x, y + cap.h, deck.y, 17, 3)} />
      <Ink d={`M${x - 5} ${y + cap.h}V${foot - 7}M${x + 5} ${y + cap.h}V${foot - 7}`} />
      <Solid d={box({ x: x - 24, y: foot - 7, w: 48, h: 7, r: 2 })} />
      <Solid d={capAt(x, y)} />
      <Tint d={capAt(x, y)} opacity={2.4 * depth} />
      <g transform={`translate(${x} ${y + 18})`}>
        <Ink d={sign} />
      </g>
      <g opacity={touching}>
        <Pointer x={x} y={y - 8 - 10 * (1 - touching)} />
      </g>
    </>
  );
};

const wires = {
  first: `M${source.x} ${source.y - 4}V${wire}H${command.x - reach}`,
  between: `M${command.x + reach} ${wire}H${letter.x - reach}`,
  last: `M${letter.x + reach} ${wire}H${small.x}`,
  home: `M${small.x + small.w / 2} ${small.y + small.h}V${back}H${source.x}V${source.y + 4}`,
};

const Circuit = ({ time }: { time: number }) => (
  <>
    <Ink as="detail" d={wires.between + wires.last + wires.home} />
    <Ink d={wires.first} />
    <Ink d={`M${source.x - 11} ${source.y - 4}h22M${source.x - 6} ${source.y + 4}h12`} />
    <Drawn d={wires.between} {...liveAt(time, command.from + 0.15, command.to)} />
    <Drawn d={wires.last} {...liveAt(time, letter.from + 0.15, letter.to)} />
    <Drawn d={wires.home} {...liveAt(time, opens, letter.to)} />
    {keys.flatMap(({ x }) =>
      [x - reach, x + reach].map((at) => <Joint key={at} x={at} y={wire} r={3} />)
    )}
  </>
);

const Search = ({ share }: { share: number }) => {
  const at = morph(small, large, share);
  const glass: Spot = { x: at.x + 16, y: at.y + 13 + 4 * share };
  return (
    <>
      <Ink as="hidden" d={box(large)} opacity={1 - share} />
      <Solid d={box(at)} />
      <Ink d={`${circle(glass.x, glass.y, 4.5)}M${glass.x + 3.3} ${glass.y + 3.3}l4 4`} />
      {share > 0.75 ? (
        <g opacity={soft(share, 0.75, 1)}>
          <Ink as="detail" d={`M${at.x} ${at.y + 34}h${at.w}`} />
          <Label anchor="start" x={at.x + 32} y={at.y + 17}>
            Rack A4
          </Label>
          <Lines lengths={[92, 120, 76, 104]} pitch={24} x={at.x + 16} y={at.y + 58} />
        </g>
      ) : null}
    </>
  );
};

const plate = [deck.from, ...keys.map(({ x }) => x + 8)]
  .map((from, index) => ({ from, to: keys.at(index)?.x ?? deck.to + 8 }))
  .map(({ from, to }) => `M${from} ${deck.y}H${to - 8}v${deck.h}H${from}z`)
  .join('');
const plateArea = { left: deck.from, right: deck.to, top: deck.y, bottom: deck.y + deck.h };

export const { Hero, Compact } = makePlan({
  loop,
  still: 4.3,
  compact: { x: 8, y: 22, width: 464, height: 212 },
  draw: (time, id) => (
    <>
      <Clip id={`${id}-plate`} d={plate} />
      <Ink as="hatch" clip={`${id}-plate`} d={slants(plateArea, 7)} />
      <Ink as="detail" d={plate} />
      <Circuit time={time} />
      {keys.map((key) => (
        <KeyCap key={key.name} of={key} time={time} />
      ))}
      <Search share={settle(part(time, opens, opens + 0.5)) - beat(time, shuts, 0.5)} />
      <Label quiet x={158} y={242}>
        One key alone does nothing
      </Label>
    </>
  ),
});
