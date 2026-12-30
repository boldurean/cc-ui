import { around, beat, type Box, box, mix, path, soft, type Spot } from '@/drawings/geometry';
import { Lines, Plate } from '@/drawings/parts';
import { Ink, Joint, Label, makePlan, Solid, Tint, Words } from '@/drawings/plan';

const frame: Box = { x: 28, y: 54, w: 246, h: 190, r: 22 };
const seat: Box = { x: 33, y: 59, w: 236, h: 129, r: 17 };
const button: Box = { x: 186, y: 198, w: 78, h: 36, r: 12 };
const floor = frame.y + frame.h;
const face = 382;
const thick = { frame: 14, sheet: 8 };
const side: Box = { x: face, y: frame.y, w: thick.frame, h: frame.h, r: 3 };
const arm = 45;
const hinges = [78, 78 + arm].map((y) => ({ x: face, y }));
const [lies, lifted] = [Math.PI / 2, Math.PI + 0.06];

const headingAt = (time: number) => mix(lies, lifted, beat(time, 2.2, 1.4) - beat(time, 4.5, 1.5));

const Front = ({ sheet, raised }: { sheet: Box; raised: number }) => (
  <>
    <Tint d={box(frame)} opacity={2} />
    <Ink d={box(frame)} />
    <Ink as="hidden" d={box(seat)} opacity={raised} />
    <Plate at={button} name="Create" />
    <Solid d={box(sheet)} />
    <Label anchor="start" x={sheet.x + 18} y={sheet.y + 26}>
      New project
    </Label>
    <Lines lengths={[182, 152, 168]} pitch={18} x={sheet.x + 18} y={sheet.y + 52} />
  </>
);

const Side = ({ sheet, back, heading }: { sheet: Box; back: number; heading: number }) => (
  <>
    <Tint d={box(side)} opacity={2} />
    <Ink d={box(side)} />
    <Solid d={box({ ...sheet, x: back - thick.sheet, w: thick.sheet, r: 3 })} />
    {hinges.map((hinge) => {
      const end = around(hinge, arm, heading);
      return (
        <g key={hinge.y}>
          <Ink d={path([hinge, end])} />
          <Joint {...hinge} />
          <Joint {...end} />
        </g>
      );
    })}
  </>
);

const Free = ({ from, back }: { from: number; back: number }) => {
  const x = face + 34;
  return (
    <Words>
      <Ink as="guide" d={`M${back} ${from}H${x + 5}M${x - 10} ${floor}h15`} />
      <Ink
        as="detail"
        d={`M${x} ${from}V${floor}M${x - 4} ${from + 4}l8 -8M${x - 4} ${floor + 4}l8 -8`}
      />
    </Words>
  );
};

export const { Hero, Compact } = makePlan({
  loop: 6.6,
  still: 1,
  compact: { x: 20, y: 6, width: 384, height: 248 },
  draw: (time) => {
    const heading = headingAt(time);
    const shift: Spot = around({ x: 0, y: -arm }, arm, heading);
    const sheet = { ...seat, y: seat.y + shift.y };
    const back = face + shift.x;
    const end = sheet.y + sheet.h;
    const raised = soft(-shift.y, 0, 14);
    const from = sheet.x + sheet.w - sheet.r;

    return (
      <>
        <Ink as="guide" d={`M${from} ${sheet.y}H${back}M${from} ${end}H${back}`} />
        <Free back={back} from={end} />
        <Front raised={raised} sheet={sheet} />
        <Side back={back} heading={heading} sheet={sheet} />
        <Label anchor="end" quiet x={back - 16} y={sheet.y + sheet.h / 2}>
          Sheet
        </Label>
        <Label anchor="start" quiet x={face + 24} y={90}>
          Frame
        </Label>
        <Label anchor="start" x={face + 44} y={(end + floor) / 2} opacity={1 - raised}>
          Footer
        </Label>
      </>
    );
  },
});
