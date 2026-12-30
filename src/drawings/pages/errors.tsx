import {
  areaOf,
  arrow,
  beat,
  type Box,
  box,
  mix,
  morph,
  settle,
  part,
  soft,
  slants,
} from '@/drawings/geometry';
import { Clip, Drawn, Ink, Label, makePlan, Tint, Words } from '@/drawings/plan';

const form: Box = { x: 28, y: 22, w: 272, h: 212, r: 12 };
const fieldAt = (y: number): Box => ({ x: 44, y, w: 240, h: 26, r: 6 });
const fields = [
  { name: 'Part', value: 'Patch cable, 3 m', at: fieldAt(48) },
  { name: 'Packs', value: '', at: fieldAt(104) },
  { name: 'Arrives', value: '18 December', at: fieldAt(160) },
];
const send: Box = { x: 220, y: 200, w: 64, h: 22, r: 6 };
const wrong = fieldAt(104);
const middleOf = ({ y, h }: Box) => y + h / 2;

const inStock = 2410;
const wanted = 3000;
const limit = 176;
const lengthOf = (packs: number) => (packs / inStock) * limit;

const passes = [0.95, 4.75, 5.15];
const done = 5.6;
const forgets = 7.7;
const start = 32;

const packsAt = (time: number) =>
  mix(wanted, inStock, beat(time, 3.4, 0.9) - beat(time, forgets, 0.7));

const checkAt = (time: number) => {
  const first = mix(start, middleOf(wrong), settle(part(time, 0.6, 1.5)));
  return mix(first, send.y - 7, beat(time, 4.5, 1));
};

const numberOf = (packs: number) => Math.round(packs).toLocaleString('en-US');

const Tick = ({ x, y, share }: { x: number; y: number; share: number }) => (
  <Drawn d={`M${x - 5} ${y}l3.500 3.500 6.500 -7`} opacity={share > 0 ? 1 : 0} share={share} />
);

const Fields = ({ time }: { time: number }) => {
  const kept = 1 - soft(time, forgets, forgets + 0.4);
  return fields.map(({ name, value, at }, index) => {
    const pass = passes.at(index) ?? 0;
    return (
      <g key={name}>
        <Ink as={at.y === wrong.y ? 'form' : 'detail'} d={box(at)} />
        <g opacity={kept}>
          <Tick x={at.x + at.w - 14} y={middleOf(at)} share={soft(time, pass, pass + 0.25)} />
        </g>
        <Label quiet anchor="start" x={at.x + 1} y={at.y - 12}>
          {name}
        </Label>
        <Label anchor="start" x={at.x + 12} y={middleOf(at)}>
          {value}
        </Label>
      </g>
    );
  });
};

const Packs = ({ id, packs, said }: { id: string; packs: number; said: number }) => {
  const { x, y, h } = wrong;
  const [edge, end] = [x + limit, x + lengthOf(packs)];
  return (
    <>
      <Clip id={`${id}-field`} d={box(wrong)} />
      <g clipPath={`url(#${id}-field)`}>
        <Tint d={`M${x} ${y}H${Math.min(edge, end)}V${y + h}H${x}z`} />
        <Clip id={`${id}-over`} d={`M${edge} ${y}H${end}V${y + h}H${edge}z`} />
        <Ink clip={`${id}-over`} as="detail" d={slants(areaOf(wrong), 6)} opacity={said} />
      </g>
      <Ink d={`M${end} ${y}v${h}`} />
      <Ink as="transfer" d={`M${edge} ${y - 8}V${y + h + 14}`} />
      <Label anchor="start" x={x + 12} y={middleOf(wrong)}>
        {numberOf(packs)}
      </Label>
    </>
  );
};

const Says = ({ packs, opacity }: { packs: number; opacity: number }) => {
  const [edge, end] = [wrong.x + limit, wrong.x + lengthOf(packs)];
  const under = wrong.y + wrong.h + 9;
  return (
    <g opacity={opacity}>
      <Ink d={arrow({ x: edge + 2, y: under }, Math.PI, 5)} opacity={0.6} />
      <Ink as="detail" d={`M${edge + 2} ${under}H${Math.max(end, edge + 8)}`} />
      <Words>
        <Ink as="detail" d={`M${end + 6} ${middleOf(wrong)}H316`} />
      </Words>
      <Label anchor="start" x={322} y={middleOf(wrong)}>
        {`${numberOf(packs - inStock)} too many`}
      </Label>
      <Label quiet anchor="start" x={322} y={middleOf(wrong) + 18}>
        {`${numberOf(inStock)} in stock`}
      </Label>
    </g>
  );
};

const grow = ({ x, y, w, h, r }: Box): Box => ({
  x: x - 4,
  y: y - 4,
  w: w + 8,
  h: h + 8,
  r: r + 4,
});

export const { Hero, Compact, Still } = makePlan({
  loop: 9,
  still: 2.7,
  compact: { x: 12, y: 16, width: 304, height: 224 },
  draw: (time, id) => {
    const packs = packsAt(time);
    const check = checkAt(time);
    const runs = soft(time, 0.4, 0.6) * (1 - soft(time, 5.4, 5.7));
    const stopped = soft(time, 1.5, 1.8) * (1 - soft(time, 4.2, 4.5));
    const sent = soft(time, done, done + 0.25) * (1 - soft(time, forgets, forgets + 0.4));

    return (
      <>
        <Ink as="detail" d={box(form)} />
        <Packs id={id} packs={packs} said={stopped} />
        <Fields time={time} />
        <Ink d={box(morph(form, grow(wrong), soft(time, 1.45, 1.9)))} opacity={stopped} />
        <Ink d={box(send)} />
        <Tint d={box(send)} opacity={3 * soft(time, 0.2, 0.35) * (1 - soft(time, 0.5, 0.7))} />
        <Label x={send.x + send.w / 2} y={middleOf(send)}>
          {sent > 0.5 ? 'Sent' : 'Send'}
        </Label>
        <Ink
          d={`M${form.x - 12} ${check}H${form.x + form.w + 12}M${form.x - 12} ${check - 4}v8M${form.x + form.w + 12} ${check - 4}v8`}
          opacity={runs * (1 - stopped)}
        />
        <Says packs={packs} opacity={stopped} />
        <Label quiet anchor="start" x={322} y={start}>
          Checked from the top
        </Label>
      </>
    );
  },
});
