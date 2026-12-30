import { type Box, box, mix, part, runsEvenly, soft, spring } from '@/drawings/geometry';
import { Pointer } from '@/drawings/parts';
import { Ink, Label, makePlan, Solid, Tint } from '@/drawings/plan';

const facts = [
  { name: 'Supplier', value: 'Hartmann' },
  { name: 'Goes to', value: 'Dublin' },
  { name: 'Arrives', value: '18 December' },
];
const tooth = 30;
const back = 8;
const page: Box = { x: 92, y: 22, w: 296, h: 212, r: 12 };
const floor = page.y + page.h;
const top = page.y + 14;
const topOf = (index: number) => top + 2 * index * tooth;

const nameEnds = page.x + 78;
const wide = page.x + page.w;
const narrow = nameEnds + tooth + back;
const valueLong = narrow - page.x - back;
const words = tooth / 2 + 12;
const slant = `l${-tooth} ${tooth}`;

const comes = { from: 0.8, to: 3.3 };
const goes = { from: 4.7, to: 6.8 };
const loop = 7.4;
const wallAt = (time: number) =>
  mix(
    wide,
    narrow,
    runsEvenly(part(time, comes.from, comes.to), 0.2) -
      runsEvenly(part(time, goes.from, goes.to), 0.2)
  );

const names = `M${page.x} ${top}${facts
  .map(() => `H${nameEnds + tooth}${slant}H${page.x + back + tooth}${slant}`)
  .join('')}H${page.x}`;

const valuesAt = (wall: number, sunk: number) => {
  const teeth = facts.map(() => `H${wall - valueLong + tooth}${slant}H${wall - back}`);
  return `M${wall} ${top + sunk}${teeth.join(slant)}H${wall}z`;
};

export const { Hero, Compact } = makePlan({
  loop,
  still: 3.7,
  compact: { x: 84, y: 14, width: 312, height: 228 },
  draw: (time) => {
    const wall = wallAt(time);
    const start = wall - valueLong;
    const sunk = Math.min(Math.max(nameEnds - start, 0), tooth);
    const values = valuesAt(wall, sunk);
    const foot = topOf(facts.length) - tooth + sunk;

    return (
      <>
        <Ink as="hidden" d={box(page)} />
        <Solid d={box({ ...page, w: wall - page.x })} />
        <Ink as="detail" d={names} />
        <Solid d={values} />
        <Tint d={values} opacity={2} />
        <Ink as="detail" d={spring(wall - valueLong / 2, foot, floor, 8, 4)} />
        {facts.map(({ name, value }, index) => (
          <g key={name}>
            <Label
              anchor="start"
              x={page.x + back + words}
              y={topOf(index) + tooth / 2}
              opacity={0.75}
            >
              {name}
            </Label>
            <Label anchor="start" x={start + words} y={topOf(index) + tooth / 2 + sunk}>
              {value}
            </Label>
          </g>
        ))}
        <Pointer x={wall} y={page.y + page.h / 2} />
        <Label
          quiet
          x={(narrow + wide) / 2}
          y={page.y + page.h / 2}
          opacity={soft(narrow + 8 - wall, 0, 8)}
        >
          No room beside, so below
        </Label>
      </>
    );
  },
});
