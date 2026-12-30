import { around, type Box, box, part, rod, soft, type Spot, trip } from '@/drawings/geometry';
import { Pointer } from '@/drawings/parts';
import { Ink, Joint, Label, makePlan, Solid, Tint } from '@/drawings/plan';

const root: Spot = { x: 140, y: 34 };
const [step, pitch] = [36, 37];
const arm = Math.hypot(step, pitch);
const tray = { wide: 256, high: 28 };
const levels = [
  { name: 'Hall 1', level: 1 },
  { name: 'Rack A4', level: 2 },
  { name: 'SR-220', level: 3 },
];
const below = [
  { name: 'Leeds', row: 1 },
  { name: 'Cork', row: 2 },
];
const [opens, closes, takes] = [0.9, 4.5, 1.2];

type TrayProps = { name: string; at: Spot; size?: typeof tray; shown?: number; tint?: number };

const Tray = ({ name, at, size = tray, shown, tint = 0 }: TrayProps) => {
  const shape: Box = { x: at.x + 10, y: at.y - size.high / 2, w: size.wide, h: size.high, r: 8 };
  return (
    <>
      <Solid d={box(shape)} />
      <Tint d={box(shape)} opacity={tint} />
      <Label anchor="start" x={at.x + 24} y={at.y} opacity={shown}>
        {name}
      </Label>
      <Joint {...at} r={4} />
    </>
  );
};

const Branch = ({ share }: { share: number }) => {
  const lean = Math.asin((share * pitch) / arm);
  return levels.toReversed().map(({ name, level }) => {
    const at = around(root, level * arm, lean);
    return (
      <g key={name}>
        <Solid d={rod(around(root, (level - 1) * arm, lean), at, 4)} />
        <Tray
          name={name}
          at={at}
          size={{ wide: tray.wide - level * arm - 1, high: tray.high - 2 }}
          shown={soft(share, 0.65, 0.95)}
        />
      </g>
    );
  });
};

const Room = ({ share }: { share: number }) => {
  const x = root.x - 28;
  const top = root.y + pitch / 2;
  const bottom = top + levels.length * pitch * share;
  const slash = (y: number) => `M${x - 4} ${y + 4}l8 -8`;
  return (
    <g opacity={soft(share, 0, 0.3)}>
      <Ink as="guide" d={`M${x - 6} ${top}H${root.x}M${x - 6} ${bottom}H${root.x}`} />
      <Ink as="detail" d={`M${x} ${top}V${bottom}${slash(top)}${slash(bottom)}`} />
      <Label quiet anchor="end" x={x - 11} y={(top + bottom) / 2} opacity={soft(share, 0.7, 1)}>
        3 rows
      </Label>
    </g>
  );
};

export const { Hero, Compact } = makePlan({
  loop: 6.6,
  still: 3,
  compact: { x: 96, y: 8, width: 316, height: 236 },
  draw: (time) => {
    const share = trip(time, opens, closes, takes);
    const presses = [opens, closes].map((at) => part(time, at - 0.25, at + 0.25));

    return (
      <>
        <Ink as="axis" d={`M${root.x} 8V244`} />
        <Ink as="guide" d={levels.map(({ level }) => `M${root.x + level * step} 8V244`).join('')} />
        <Room share={share} />
        <Branch share={share} />
        <Tray name="Dublin" at={root} tint={2} />
        {below.map(({ name, row }) => (
          <Tray
            key={name}
            name={name}
            at={{ x: root.x, y: root.y + (row + levels.length * share) * pitch }}
          />
        ))}
        <Pointer
          x={root.x + 236}
          y={root.y}
          press={presses.find((press) => press > 0 && press < 1)}
        />
      </>
    );
  },
});
