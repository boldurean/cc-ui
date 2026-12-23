import { makeDrawing, opacity, shown } from '@/drawings/kit';
import { Label, Quiet } from '@/drawings/ui';

// One floor over a day. A room gets its color when people are in it, and gives it back.
const loop = 9;
const times = [
  { name: 'morning', words: '9:00', from: 0, to: 2.9 },
  { name: 'noon', words: '12:00', from: 2.9, to: 5.8 },
  { name: 'evening', words: '16:00', from: 5.8, to: 8.7 },
];
const rooms = [
  { room: 'Oak', x: 0, y: 28, w: 84, h: 50, busy: [1, 0, 1] },
  { room: 'Maple', x: 90, y: 28, w: 64, h: 50, busy: [0, 1, 1] },
  { room: 'Cedar', x: 160, y: 28, w: 80, h: 50, busy: [1, 1, 0] },
  { room: 'Alder', x: 0, y: 98, w: 60, h: 50, busy: [0, 0, 1] },
  { room: 'Birch', x: 66, y: 98, w: 100, h: 50, busy: [1, 0, 0] },
  { room: 'Elm', x: 172, y: 98, w: 68, h: 50, busy: [0, 1, 0] },
];

const fade = 0.3;
const busyOver = (busy: readonly number[]) =>
  opacity(
    ...times.flatMap(({ from, to }, index) => {
      const state = busy.at(index) ?? 0;
      return [[from === 0 ? 0 : from + fade, state] as const, [to, state] as const];
    }),
    [loop, busy.at(0) ?? 0]
  );

export const { Hero, Compact } = makeDrawing({
  name: 'map',
  loop,
  width: 240,
  height: 150,
  scale: 1.45,
  tracks: {
    ...Object.fromEntries(times.map(({ name, from, to }) => [name, shown(loop, from, to)])),
    ...Object.fromEntries(rooms.map(({ room, busy }) => [room, busyOver(busy)])),
  },
  part: (
    <>
      <Label x={0} y={8}>
        Floor 2
      </Label>
      {times.map(({ name, words }) => (
        <Quiet anchor="end" className={`map-${name}`} key={name} x={240} y={8}>
          {words}
        </Quiet>
      ))}
      {rooms.map(({ room, x, y, w, h }) => (
        <g key={room}>
          <rect className="fill-(--chart-petrol)/12" height={h} rx={6} width={w} x={x} y={y} />
          <Label anchor="middle" size={13} x={x + w / 2} y={y + h / 2}>
            {room}
          </Label>
          <g className={`map-${room}`}>
            <rect className="fill-(--chart-petrol)" height={h} rx={6} width={w} x={x} y={y} />
            <Label anchor="middle" className="fill-white" size={13} x={x + w / 2} y={y + h / 2}>
              {room}
            </Label>
          </g>
        </g>
      ))}
    </>
  ),
});
