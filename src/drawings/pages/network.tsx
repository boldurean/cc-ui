import { beat, circle, middleOf, part, seen, springAcross, type Spot } from '@/drawings/geometry';
import { Pointer } from '@/drawings/parts';
import { Ink, Joint, Label, makePlan, Tint } from '@/drawings/plan';

type Device = Spot & { name: string; dx: number; dy: number };

const tangle: Device[] = [
  { name: 'Router', x: 339, y: 145 },
  { name: 'Switch', x: 280, y: 77 },
  { name: 'Firewall', x: 218, y: 61 },
  { name: 'Laptop', x: 174, y: 173 },
  { name: 'Printer', x: 145, y: 129 },
  { name: 'Phone', x: 292, y: 183 },
  { name: 'Server', x: 340, y: 97 },
  { name: 'Storage', x: 229, y: 197 },
  { name: 'Camera', x: 172, y: 88 },
].map((device) => ({ ...device, dx: 0, dy: 0 }));

const links = [
  ['Router', 'Switch'],
  ['Router', 'Firewall'],
  ['Switch', 'Laptop'],
  ['Switch', 'Printer'],
  ['Switch', 'Phone'],
  ['Firewall', 'Server'],
  ['Firewall', 'Storage'],
  ['Firewall', 'Camera'],
  ['Server', 'Storage'],
];
const isJoined = (one: string, other: string) =>
  links.some((ends) => one !== other && ends.includes(one) && ends.includes(other));

const pointed = 'Switch';
const isNear = (name: string) => name === pointed || isJoined(name, pointed);
const namedAbove = ['Switch', 'Router', 'Printer'];

const middle: Spot = { x: 240, y: 124 };
const [size, room, rest] = [7, 26, 80];

const forceOn = (device: Device, all: Device[]): Spot =>
  all
    .filter(({ name }) => name !== device.name)
    .map((other) => {
      const far = Math.max(Math.hypot(other.x - device.x, other.y - device.y), 12);
      const pull = isJoined(device.name, other.name) ? 0.03 * (1 - rest / far) : 0;
      const push = 2300 / far ** 3;
      return { x: (other.x - device.x) * (pull - push), y: (other.y - device.y) * (pull - push) };
    })
    .reduce((sum, { x, y }) => ({ x: sum.x + x, y: sum.y + y }), {
      x: (middle.x - device.x) * 0.0008,
      y: (middle.y - device.y) * 0.007,
    });

const moved = (devices: Device[]) =>
  devices.map((device) => {
    const force = forceOn(device, devices);
    const [dx, dy] = [(device.dx + force.x) * 0.86, (device.dy + force.y) * 0.86];
    return { ...device, dx, dy, x: device.x + dx, y: device.y + dy };
  });

const film = Array.from({ length: 240 }).reduce<Device[][]>(
  (frames) => [...frames, moved(frames.at(-1) ?? tangle)],
  [tangle]
);

const [starts, ends, points, leaves, back] = [0.5, 3.9, 4.4, 6.9, 7.2];
const loop = 8.4;

const tidy = (value: number) => Math.round(value * 100) / 100;

const devicesAt = (time: number) => {
  const frame = part(time, starts, ends) ** 1.5 * (film.length - 1);
  const now = film.at(Math.floor(frame)) ?? tangle;
  const next = film.at(Math.ceil(frame)) ?? now;
  return now.map(({ name, ...place }, index) => {
    const between = middleOf(place, next.at(index) ?? place, frame % 1);
    const { x, y } = middleOf(between, tangle.at(index) ?? place, beat(time, back, 0.9));
    return { name, x: tidy(x), y: tidy(y) };
  });
};

const Spring = ({ from, to, opacity }: { from: Spot; to: Spot; opacity: number }) => {
  const far = Math.hypot(to.x - from.x, to.y - from.y);
  const turn = (Math.atan2(to.y - from.y, to.x - from.x) * 180) / Math.PI;
  const half = Math.min(4, (4 * rest) / far);
  return (
    <g opacity={opacity} transform={`translate(${from.x} ${from.y}) rotate(${tidy(turn)})`}>
      <Ink d={springAcross(0, size, far - size, half, 6)} opacity={0.8} />
    </g>
  );
};

export const { Hero, Compact } = makePlan({
  loop,
  still: 5.6,
  compact: { x: 20, y: 18, width: 440, height: 220 },
  draw: (time) => {
    const devices = devicesAt(time);
    const isPointed = seen(time, points, leaves, 0.4);
    const strengthOf = (isStrong: boolean) => (isStrong ? 1 : 1 - 0.75 * isPointed);

    return (
      <>
        {devices.map(({ name, x, y }) => (
          <Tint key={name} d={circle(x, y, room)} opacity={0.8 * strengthOf(isNear(name))} />
        ))}
        {links.map((names) => {
          const [from, to] = names.map((name) => devices.find((device) => device.name === name));
          return from && to ? (
            <Spring
              key={names.join()}
              from={from}
              opacity={strengthOf(names.includes(pointed))}
              to={to}
            />
          ) : null;
        })}
        {devices.map(({ name, x, y }) => (
          <g key={name} opacity={strengthOf(isNear(name))}>
            <Joint r={size} x={x} y={y} />
            {isNear(name) ? (
              <Label x={x} y={namedAbove.includes(name) ? y - 20 : y + 20} opacity={isPointed}>
                {name}
              </Label>
            ) : null}
            {name === pointed ? (
              <g opacity={isPointed}>
                <Pointer x={x} y={y} />
              </g>
            ) : null}
          </g>
        ))}
      </>
    );
  },
});
