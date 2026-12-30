import { beat, type Box, box, morph, soft } from '@/drawings/geometry';
import { Ink, Label, makePlan, Tint } from '@/drawings/plan';

const menu: Box = { x: 32, y: 64, w: 108, h: 112, r: 10 };
const remove: Box = { x: 38, y: 146, w: 96, h: 24, r: 6 };
const question: Box = { x: 182, y: 68, w: 144, h: 104, r: 10 };
const keep: Box = { x: 212, y: 142, w: 46, h: 20, r: 6 };
const go: Box = { x: 266, y: 142, w: 50, h: 20, r: 6 };
const answer: Box = { x: 362, y: 100, w: 106, h: 40, r: 9 };
const middle = 120;

const parts = [
  { name: 'Menu', at: menu },
  { name: 'Alert dialog', at: question },
  { name: 'Toast', at: answer },
];

const outlineAt = (time: number) =>
  morph(morph(remove, question, beat(time, 1.2, 0.9)), answer, beat(time, 3.9, 0.9));

const Menu = () => (
  <>
    <Ink d={box(menu)} />
    <Ink as="detail" d="M50 82h52M50 102h64M50 122h44M32 138h108" />
  </>
);

const Question = ({ opacity }: { opacity: number }) => (
  <g opacity={opacity}>
    <Ink as="detail" d={`M198 90h74M198 110h104M198 122h70${box(keep)}${box(go)}`} />
  </g>
);

const Answer = ({ opacity }: { opacity: number }) => (
  <g opacity={opacity}>
    <Ink as="detail" d="M376 114h44M376 127h30" />
    <Label x={446} y={middle}>
      Undo
    </Label>
  </g>
);

export const { Hero, Compact, Still } = makePlan({
  loop: 8,
  still: 2.9,
  compact: { x: 26, y: 58, width: 448, height: 124 },
  draw: (time) => {
    const asked = beat(time, 1.2, 0.9);
    const told = beat(time, 3.9, 0.9);
    const stays = (1 - soft(time, 6.8, 7.2)) * soft(time, 0, 0.3) + soft(time, 7.5, 8);
    const outline = time > 7.4 ? remove : outlineAt(time);

    return (
      <>
        <Ink as="axis" d={`M144 ${middle}H178M330 ${middle}H358`} />
        <Menu />
        <Ink as="hidden" d={box(question)} opacity={1 - asked + told} />
        <Ink as="hidden" d={box(answer)} opacity={1 - told} />
        <Tint d={box(outline)} opacity={stays} />
        <Ink d={box(outline)} opacity={Math.min(1, stays)} />
        <Question opacity={soft(asked, 0.85, 1) * (1 - soft(told, 0, 0.15))} />
        <Answer opacity={soft(told, 0.85, 1) * (1 - soft(time, 6.8, 7.2))} />
        <Label x={86} y={158}>
          Delete…
        </Label>
        {parts.map(({ name, at }) => (
          <Label key={name} quiet x={at.x + at.w / 2} y={198}>
            {name}
          </Label>
        ))}
        <Label x={middle * 2} y={32}>
          One job goes through several parts
        </Label>
      </>
    );
  },
});
