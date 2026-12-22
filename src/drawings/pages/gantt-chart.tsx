import { across, makeDrawing, moves } from '@/drawings/kit';
import { Quiet, Rule } from '@/drawings/ui';

// One task takes longer, and everything that waits for it moves to the right.
const loop = 8;
const row = 34;
const late = 44;
const start = 2.2;
const end = 6.8;
const tasks = [
  { name: 'Order', x: 74, width: 58, waits: false, done: true },
  { name: 'Racks', x: 132, width: 52, waits: false, done: false },
  { name: 'Cables', x: 184, width: 38, waits: true, done: false },
  { name: 'Test', x: 222, width: 30, waits: true, done: false },
].map((task, index) => ({ ...task, y: index * row }));

export const { Hero, Compact } = makeDrawing({
  name: 'gantt-chart',
  loop,
  width: 300,
  height: 4 * row + 20,
  scale: 1.35,
  tracks: {
    later: moves(loop, 0.7, [start, across(0)], [end, across(late)]),
    longer: moves(loop, 0.7, [start, 'scaleX(0)'], [end, 'scaleX(1)']),
  },
  part: (
    <>
      {[74, 130, 186, 242, 298].map((x) => (
        <Rule d={`M${x} 0V${4 * row}`} key={x} />
      ))}
      {['Mon', 'Tue', 'Wed', 'Thu'].map((day, index) => (
        <Quiet anchor="middle" key={day} size={12} x={102 + index * 56} y={4 * row + 12}>
          {day}
        </Quiet>
      ))}
      {tasks.map(({ name, y }) => (
        <Quiet key={name} size={13} x={0} y={y + row / 2}>
          {name}
        </Quiet>
      ))}
      <rect
        className="gantt-chart-longer fill-(--chart-orange)"
        height={18}
        rx={4}
        style={{ transformOrigin: `${132 + 48}px 0` }}
        width={late + 4}
        x={132 + 48}
        y={row + 8}
      />
      {tasks.map(({ name, x, width, y, waits, done }) => (
        <g className={waits ? 'gantt-chart-later' : undefined} key={name}>
          <rect
            className={done ? 'fill-(--chart-teal)' : 'fill-(--chart-petrol)'}
            height={18}
            rx={4}
            width={width}
            x={x}
            y={y + 8}
          />
        </g>
      ))}
      <path className="stroke-foreground/64" d={`M150 -4V${4 * row}`} strokeDasharray="3 4" />
    </>
  ),
});
