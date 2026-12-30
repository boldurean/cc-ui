import {
  around,
  beat,
  type Box,
  box,
  mix,
  path,
  rod,
  slants,
  type Spot,
} from '@/drawings/geometry';
import { Lines } from '@/drawings/parts';
import { Clip, Dot, Ink, Joint, Label, makePlan } from '@/drawings/plan';

const paper: Box = { x: 12, y: 12, w: 280, h: 136, r: 10 };
const table: Box = { x: 12, y: 164, w: 456, h: 78, r: 10 };
const row = 44;

const small = 0.3;
const pitch = 38;
const unit = 2.4;
const usual = 108;
const tickets = [98, 88, 106, 100, 120, 110, 128];
const past = Array.from({ length: 9 }, (_, index) => 8 - index);
const [each, takes] = [1.15, 0.85];

const pen: Spot = { x: paper.x + paper.w, y: paper.y + paper.h / 2 };
const pin: Spot = { x: pen.x + 30, y: pen.y };
const smallPen: Spot = { x: 402, y: table.y + row / 2 };
const pivot: Spot = { x: (smallPen.x - small * pin.x) / (1 - small), y: pen.y };
const lever = { reach: 131, slot: { from: 111, to: 124 } };
const ground = { left: pivot.x - 14, right: pivot.x + 14, top: pivot.y + 20, bottom: pivot.y + 26 };

const ticketsOn = (day: number) => tickets.at(day % tickets.length) ?? usual;
const ticketsAt = (moment: number) => {
  const day = Math.floor(moment);
  return mix(ticketsOn(day), ticketsOn(day + 1), moment - day);
};
const momentAt = (time: number) =>
  tickets.reduce((moment, _, index) => moment + beat(time, 0.2 + index * each, takes), -1);

const lineTo = ({ x, y }: Spot, moment: number, by: number) => {
  const spotOf = (day: number, count: number) => ({
    x: x - (moment - day) * pitch * by,
    y: y - (count - usual) * unit * by,
  });
  const days = past.map((ago) => Math.floor(moment) - ago);
  return path([
    ...days.map((day) => spotOf(day, ticketsOn(day))),
    spotOf(moment, ticketsAt(moment)),
  ]);
};

const Lever = ({ lifts }: { lifts: number }) => {
  const heading = Math.atan2(-lifts, pin.x - pivot.x);
  const spotAt = (far: number) => around(pivot, far, heading);
  const holder = { x: pin.x, y: pin.y - lifts };
  const hanger = { x: smallPen.x, y: pivot.y - lifts * small };
  return (
    <>
      <Ink d={`M${pivot.x} ${pivot.y}l-11 20h22z`} />
      <Ink as="detail" d={slants(ground, 6)} />
      <Ink d={rod(pivot, spotAt(lever.reach), 6)} />
      <Ink as="detail" d={rod(spotAt(lever.slot.from), spotAt(lever.slot.to), 3)} />
      <Ink
        d={`M${pen.x} ${holder.y}H${holder.x}M${hanger.x} ${hanger.y}V${smallPen.y - lifts * small}`}
      />
      <Joint {...holder} r={3} />
      <Joint {...hanger} r={3} />
      <Joint {...pivot} />
    </>
  );
};

const Table = ({ count }: { count: number }) => {
  const [left, right, next] = [table.x + 18, table.x + table.w - 18, table.y + (table.h + row) / 2];
  return (
    <>
      <Ink as="detail" d={`${box(table)}M${table.x} ${table.y + row}h${table.w}`} />
      <Label anchor="start" x={left} y={smallPen.y}>
        Tickets
      </Label>
      <Label anchor="end" x={right} y={smallPen.y}>
        {`${Math.round(count)}`}
      </Label>
      <Lines lengths={[54]} x={left} y={next} opacity={0.6} />
      <Lines lengths={[14]} x={right - 14} y={next} opacity={0.6} />
    </>
  );
};

export const { Hero, Compact } = makePlan({
  loop: 8.6,
  still: 8.3,
  compact: { x: 4, y: 4, width: 472, height: 246 },
  draw: (time, id) => {
    const moment = momentAt(time);
    const count = ticketsAt(moment);
    const lifts = (count - usual) * unit;
    const width = paper.w * small;

    return (
      <>
        <Clip id={`${id}-paper`} d={box(paper)} />
        <Clip
          id={`${id}-cell`}
          d={`M${smallPen.x - width} ${table.y}h${width}v${row}h${-width}z`}
        />
        <Ink as="detail" d={box(paper)} />
        <Ink
          as="guide"
          clip={`${id}-paper`}
          d={past
            .map((ago) => `M${pen.x - (((moment + 1) % 1) + ago) * pitch} ${paper.y}v${paper.h}`)
            .join('')}
        />
        <Ink clip={`${id}-paper`} d={lineTo(pen, moment, 1)} />
        <Table count={count} />
        <Ink clip={`${id}-cell`} d={lineTo(smallPen, moment, small)} />
        <Lever lifts={lifts} />
        <Dot x={pen.x} y={pen.y - lifts} r={4} />
        <Dot x={smallPen.x} y={smallPen.y - lifts * small} r={4} />
      </>
    );
  },
});
