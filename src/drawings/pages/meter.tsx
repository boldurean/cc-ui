import { type Box, box, mix, part, runsEvenly, seen, soft } from '@/drawings/geometry';
import { Pointer } from '@/drawings/parts';
import { Ink, Label, makePlan, Solid, Tint } from '@/drawings/plan';

const tank = { left: 72, right: 272 };
const glass = { left: 372, right: 388 };
const [rim, floor] = [76, 222];
const pipe = floor - 16;
const [full, empty] = [84, floor];
const room = tank.right - tank.left + glass.right - glass.left;
const file: Omit<Box, 'y'> = { x: 120, w: 104, h: 48, r: 8 };

const at75 = mix(empty, full, 0.75);
const [above, below] = [12, floor - file.h];
const [goesIn, comesOut] = [0.6, 4.4];
const takes = 2;
const loop = 8;

const vessel = `M${tank.left} ${rim}V${floor - 12}a12 12 0 0 0 12 12H${glass.right - 12}a12 12 0 0 0 12 -12V${rim}M${glass.left} ${rim}V${pipe}H${tank.right}V${rim}`;
const filledTo = (level: number, inGlass: number) =>
  `M${tank.left} ${level}V${floor - 12}a12 12 0 0 0 12 12H${glass.right - 12}a12 12 0 0 0 12 -12V${inGlass}H${glass.left}V${pipe}H${tank.right}V${level}z`;
const risenTo = (level: number, inGlass: number) =>
  `M${tank.left} ${level}H${tank.right}V${at75}H${tank.left}zM${glass.left} ${Math.min(inGlass, at75)}H${glass.right}V${at75}H${glass.left}z`;

const levelAbove = (bottom: number) => {
  const dips = (at75 * room - file.w * bottom) / (room - file.w);
  const rises = Math.min(Math.max(0, bottom - dips), file.h) * (file.w / room);
  return at75 - rises;
};

const evenly = 0.25;
const sunkAt = (time: number) =>
  runsEvenly(part(time, goesIn, goesIn + takes), evenly) -
  runsEvenly(part(time, comesOut, comesOut + takes), evenly);
const rise = (file.w * file.h) / room;
const momentOf = (bottom: number) =>
  takes * (evenly / 2 + (1 - evenly) * part(bottom, above + file.h, floor));
const [touches, covers] = [momentOf(at75), momentOf(at75 - rise + file.h)];
const changes = [
  { at: goesIn + touches, by: 1 },
  { at: goesIn + covers, by: -1 },
  { at: comesOut + takes - covers, by: -1 },
  { at: comesOut + takes - touches, by: 1 },
];
const pace = 10;
const swingAt = (time: number) =>
  changes
    .filter(({ at }) => at < time)
    .map(({ at, by }) => by * Math.exp(-5 * (time - at)) * Math.sin(pace * (time - at)))
    .reduce((sum, one) => sum + one * (rise / (covers - touches) / pace), 0);

const ticks = Array.from({ length: 11 }, (_, index) => ({
  y: mix(empty, full, index / 10),
  length: index % 5 === 0 ? 10 : 6,
}));

export const { Hero, Compact } = makePlan({
  loop,
  still: 1.85,
  compact: { x: 60, y: 6, width: 356, height: 224 },
  draw: (time) => {
    const y = mix(above, below, sunkAt(time));
    const level = levelAbove(y + file.h);
    const inGlass = level + swingAt(time);
    const share = part(level, empty, full) * 100;
    const holds = 1 - seen(time, goesIn + takes, comesOut);

    return (
      <>
        <Tint d={filledTo(level, inGlass)} opacity={1.6} />
        <Tint d={risenTo(level, inGlass)} opacity={1.6} />
        <Ink d={vessel} />
        <Ink d={`M${tank.left} ${level}H${tank.right}M${glass.left} ${inGlass}H${glass.right}`} />
        <Ink as="axis" d={`M${tank.right + 6} ${level}H${glass.left - 6}`} />
        <Ink
          as="detail"
          d={ticks.map((tick) => `M${glass.right + 6} ${tick.y}h${tick.length}`).join('')}
        />
        <Solid d={box({ ...file, y })} />
        <Tint d={box({ ...file, y })} opacity={3.2} />
        <Label anchor="start" x={file.x + 14} y={y + file.h / 2}>
          Backup
        </Label>
        <g opacity={holds}>
          <Pointer x={file.x + file.w - 22} y={y + file.h / 2} />
        </g>
        <Label x={(tank.right + glass.left) / 2} y={level - 12}>
          {`${Math.round(share)}%`}
        </Label>
        <Label x={(glass.left + glass.right) / 2} y={rim - 16} opacity={soft(share, 87, 90)}>
          Almost full
        </Label>
        <Label x={(tank.left + tank.right) / 2} y={floor + 17}>
          Storage
        </Label>
      </>
    );
  },
});
