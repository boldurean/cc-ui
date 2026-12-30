import { around, beat, type Box, box, part, settle, soft, type Spot } from '@/drawings/geometry';
import { Clip, Dot, Ink, Joint, Label, makePlan, Solid } from '@/drawings/plan';

const page: Box = { x: 80, y: 14, w: 204, h: 230, r: 12 };
const right = page.x + page.w;
const bottom = page.y + page.h;
const today = 46;
const pitch = 33;
const entries = [
  { name: 'Forms', length: 74 },
  { name: 'Charts', length: 90 },
  { name: 'Sidebar', length: 60 },
  { name: 'Data table', length: 82 },
];
const rows = [-2, -1, 0, 1].flatMap((visit) =>
  entries.map((entry, index) => ({ ...entry, order: visit * entries.length + index }))
);

const lands = [0.7, 1.6, 2.5, 3.4];
const visits = 5.3;
const landedAt = (time: number) =>
  lands.reduce((sum, at) => sum + settle(part(time, at, at + 0.6)), 0);

const holder: Box = { x: 322, y: 22, w: 124, h: 124, r: 26 };
const hub: Spot = { x: holder.x + holder.w / 2, y: holder.y + holder.h / 2 };
const coil = { inner: 11, outer: 46, thick: 5 };
const roller = { x: 304, y: today, r: 8 };
const tape = roller.x - roller.r;

const spiralOf = (radius: number) => {
  const halves = (2 * (radius - coil.inner)) / coil.thick;
  const whole = Math.floor(halves);
  const heightAt = (half: number) => (half % 2 === 0 ? -1 : 1) * (radius - (half * coil.thick) / 2);
  const reachOf = (half: number) => Math.abs(heightAt(half + 1) - heightAt(half)) / 2;
  const middle = { x: hub.x, y: hub.y + (heightAt(whole) + heightAt(whole + 1)) / 2 };
  const end = around(middle, reachOf(whole), Math.PI * (halves - 0.5));
  const arcs = Array.from(
    { length: whole },
    (_, half) => `A${reachOf(half)} ${reachOf(half)} 0 0 1 ${hub.x} ${hub.y + heightAt(half + 1)}`
  );
  return `M${hub.x} ${hub.y - radius}${arcs.join('')}A${reachOf(whole)} ${reachOf(whole)} 0 0 1 ${end.x} ${end.y}`;
};

const Tape = ({ hook }: { hook: number }) => {
  const out = hook - today;
  const radius = Math.sqrt(coil.outer ** 2 - (out * coil.thick) / Math.PI);
  const ticks = Array.from({ length: Math.floor((4 * out) / pitch) }, (_, index) => index + 1);
  const marks = ticks.map(
    (tick) => `M${tape} ${hook - (tick * pitch) / 4}h${tick % 4 === 0 ? 10 : 5}`
  );
  return (
    <>
      <Solid d={box(holder)} />
      <Ink d={`${spiralOf(radius)}L${hub.x} ${hub.y}`} />
      <Joint {...hub} r={4} />
      <Ink
        d={`M${right} ${hook}H${tape}V${roller.y}a${roller.r} ${roller.r} 0 0 1 ${roller.r} ${-roller.r}L${hub.x} ${hub.y - radius}`}
      />
      <Ink as="detail" d={marks.join('')} />
      <Joint {...roller} r={5} />
    </>
  );
};

type EntryProps = (typeof rows)[number] & { landed: number; hook: number };

const Entry = ({ name, length, order, landed, hook }: EntryProps) => {
  const y = today + (landed - order - 0.5) * pitch;
  const fresh = soft(hook - y, -8, 8);
  const inside = soft(y, today + 7, today + 15) * (1 - soft(y, bottom - 15, bottom - 7));
  return (
    <>
      <Ink as="guide" d={`M${page.x} ${y + pitch / 2}h${page.w}`} />
      <g opacity={inside}>
        <g opacity={fresh}>
          <Dot x={page.x + 15} y={y} r={2.5} />
        </g>
        <Label anchor="start" x={page.x + 27} y={y} opacity={0.6 + 0.4 * fresh}>
          {name}
        </Label>
        <Ink as="detail" d={`M${page.x + 98} ${y}h${length}`} />
      </g>
    </>
  );
};

export const { Hero, Compact } = makePlan({
  loop: 7.3,
  still: 4.3,
  compact: { x: 70, y: 4, width: 384, height: 250 },
  draw: (time, id) => {
    const landed = landedAt(time);
    const hook = today + landed * pitch * (1 - beat(time, visits, 0.9));
    const count = Math.max(Math.round((hook - today) / pitch), 1);

    return (
      <>
        <Clip id={`${id}-list`} d={`M${page.x} ${today}h${page.w}V${bottom}H${page.x}z`} />
        <g clipPath={`url(#${id}-list)`}>
          {rows.map((row) => (
            <Entry key={row.order} {...row} hook={hook} landed={landed} />
          ))}
        </g>
        <Ink d={box(page)} />
        <Ink as="detail" d={`M${page.x} ${today}h${page.w}M${page.x + 15} 30h58`} />
        <Ink
          d={`M${page.x - 8} ${hook}H${right}`}
          opacity={soft(hook - today, 0, 12) * (1 - soft(time, visits - 0.2, visits + 0.1))}
        />
        <Tape hook={hook} />
        <Label anchor="end" quiet x={page.x - 14} y={today}>
          Today
        </Label>
        <Label anchor="end" quiet x={page.x - 14} y={hook} opacity={soft(hook - today, 14, 26)}>
          Last visit
        </Label>
        <Label note x={hub.x} y={holder.y + holder.h + 20} opacity={soft(hook - today, 8, 24)}>
          {`${count} new`}
        </Label>
      </>
    );
  },
});
