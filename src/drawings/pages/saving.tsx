import {
  middleOf,
  part,
  path,
  rod,
  runsEvenly,
  slants,
  soft,
  type Spot,
} from '@/drawings/geometry';
import { Clip, Dot, Drawn, Ink, Joint, Label, makePlan, Tint } from '@/drawings/plan';

const pivot: Spot = { x: 452, y: 206 };
const reach = 226;
const sheet: Spot[] = [
  { x: 28, y: 98 },
  { x: 150, y: 98 },
  { x: 178, y: 126 },
  { x: 178, y: 206 },
  { x: 28, y: 206 },
  { x: 28, y: 98 },
];
const copy = sheet.map((corner) => middleOf(corner, pivot));
const ground = { left: pivot.x - 18, right: pivot.x + 18, top: pivot.y + 9, bottom: pivot.y + 17 };

const sides = sheet.slice(1).map((to, index) => {
  const from = sheet.at(index) ?? to;
  return { from, to, length: Math.hypot(to.x - from.x, to.y - from.y) };
});
const lengthOf = (some: typeof sides) => some.reduce((sum, { length }) => sum + length, 0);

const handAt = (share: number) => {
  const place = share * lengthOf(sides);
  const starts = sides.map((_, index) => lengthOf(sides.slice(0, index)));
  const index = starts.findLastIndex((start) => start <= place);
  const { from, to, length } = sides.at(index) ?? { from: pivot, to: pivot, length: 1 };
  return middleOf(from, to, (place - (starts.at(index) ?? 0)) / length);
};

const elbowOf = (hand: Spot): Spot => {
  const [dx, dy] = [hand.x - pivot.x, hand.y - pivot.y];
  const far = Math.hypot(dx, dy);
  const up = Math.sqrt(reach ** 2 - (far / 2) ** 2) / far;
  const middle = middleOf(hand, pivot);
  return { x: middle.x - dy * up, y: middle.y + dx * up };
};

const Arms = ({ hand, pen }: { hand: Spot; pen: Spot }) => {
  const elbow = elbowOf(hand);
  const [near, far] = [middleOf(elbow, pivot), middleOf(elbow, hand)];
  return (
    <>
      <Ink d={rod(pivot, elbow) + rod(elbow, hand) + rod(near, pen) + rod(far, pen)} />
      <Joint {...elbow} />
      <Joint {...near} />
      <Joint {...far} />
      <Joint {...pivot} />
      <Joint {...hand} r={5} />
      <Joint {...pen} r={5} />
      <Dot {...hand} />
      <Dot {...pen} />
    </>
  );
};

const Ground = ({ id }: { id: string }) => (
  <>
    <Clip id={`${id}-ground`} d={`M${ground.left} ${ground.top}h36v8h-36z`} />
    <Ink d={`M${ground.left} ${ground.top}h36`} />
    <Ink as="detail" clip={`${id}-ground`} d={slants(ground, 6)} />
  </>
);

export const { Hero, Compact, Still } = makePlan({
  loop: 10,
  still: 3.1,
  compact: { x: 20, y: 0, width: 456, height: 226 },
  draw: (time, id) => {
    const drawn = runsEvenly(part(time, 0.6, 7));
    const hand = handAt(drawn);
    const stays = 1 - soft(time, 9, 9.7);
    const saved = soft(time, 7, 7.3) * stays;

    return (
      <>
        <Ink as="axis" d={path([pivot, hand])} />
        <Ink d={path(sheet)} />
        <Ink as="detail" d="M150 98V126H178M48 134h86M48 152h104M48 170h64" />
        <Tint d={path(copy)} opacity={saved} />
        <Ink as="hidden" d={path(copy)} />
        <Drawn d={path(copy)} share={drawn} opacity={stays} />
        <Ground id={id} />
        <Arms hand={hand} pen={middleOf(hand, pivot)} />
        <Label quiet x={103} y={228}>
          On the screen
        </Label>
        <Label opacity={0.6 + 0.4 * saved} x={284} y={228}>
          {saved > 0.5 ? 'Saved' : 'Saving'}
        </Label>
      </>
    );
  },
});
