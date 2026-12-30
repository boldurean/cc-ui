import { type Box, box, mix, seen, soft } from '@/drawings/geometry';
import { Pointer } from '@/drawings/parts';
import { Dot, Drawn, Ink, Label, makePlan, Solid } from '@/drawings/plan';

const size = 28;
const parent: Box = { x: 74, y: 100, w: size, h: size, r: 8 };
const middle = parent.y + size / 2;
const bus = 196;
const children = ['Dublin', 'Leeds', 'Bristol', 'Cork'].map((name, index) => ({
  name,
  own: index % 2 === 0,
  y: 40 + index * 49,
}));

const each = 2;
const reaches = 0.55;
const turns = [
  { says: 'Some', on: () => false, dash: true },
  { says: 'All', on: () => true, dash: false },
  { says: 'None', on: () => false, dash: false },
].map((turn, index) => ({ ...turn, at: index * each }));
const loop = turns.length * each;

const isOn = (own: boolean, turn: number) => (turn === 0 ? own : turn === 1);
const shareOf = (own: boolean, time: number, wait: number) => {
  const turn = Math.floor(time / each);
  const [before, now] = [isOn(own, (turn + 2) % 3), isOn(own, turn)].map(Number);
  return mix(before ?? 0, now ?? 0, soft(time % each, wait, wait + 0.3));
};

const Tick = ({ at: { x, y }, share }: { at: Box; share: number }) => (
  <Drawn d={`M${x + 8} ${y + 15}l4.500 5l8 -12`} opacity={share > 0 ? 1 : 0} share={share} />
);

const Way = ({ y, time }: { y: number; time: number }) => {
  const share = (time % each) / reaches;
  const [across, down] = [bus - parent.x - size, Math.abs(y + size / 2 - middle)];
  const far = across + down + 24;
  const gone = share * far;
  const spot =
    gone < across
      ? { x: parent.x + size + gone, y: middle }
      : gone < across + down
        ? { x: bus, y: middle + Math.sign(y + size / 2 - middle) * (gone - across) }
        : { x: bus + gone - across - down, y: y + size / 2 };
  return share < 1 ? <Dot {...spot} r={2.5} /> : null;
};

export const { Hero, Compact } = makePlan({
  loop,
  still: 1.2,
  compact: { x: 40, y: 28, width: 330, height: 200 },
  draw: (time) => {
    const turn = turns.at(Math.floor(time / each));
    const local = time % each;
    const dashed = seen(time, 0.1, each, 0.12);
    const all = seen(time, each + 0.1, 2 * each + 0.1, 0.12);

    return (
      <>
        <Ink
          as="detail"
          d={`M${parent.x + size} ${middle}H${bus}M${bus} ${54}V${40 + 3 * 49 + size / 2}${children.map(({ y }) => `M${bus} ${y + size / 2}h24`).join('')}`}
        />
        <Solid d={box(parent)} />
        <Ink d={`M${parent.x + 8} ${middle}h12`} opacity={dashed} />
        <Tick at={parent} share={all} />
        {children.map(({ name, own, y }) => {
          const at = { x: bus + 24, y, w: size, h: size, r: 8 };
          return (
            <g key={name}>
              <Solid d={box(at)} />
              <Tick at={at} share={shareOf(own, time, reaches)} />
              <Label anchor="start" x={at.x + size + 14} y={y + size / 2}>
                {name}
              </Label>
              <Way time={time} y={y} />
            </g>
          );
        })}
        <Label anchor="middle" x={parent.x + size / 2} y={parent.y - 16}>
          All sites
        </Label>
        <Label quiet x={parent.x + size / 2} y={parent.y + size + 22}>
          {turn?.says}
        </Label>
        <Pointer press={soft(local, 0, 0.5)} x={parent.x + size - 3} y={parent.y + size - 1} />
      </>
    );
  },
});
