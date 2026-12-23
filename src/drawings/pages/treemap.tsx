import { makeDrawing, shown } from '@/drawings/kit';
import { Label, Quiet } from '@/drawings/ui';

// The bigger the box, the more room it takes. One after the other says how much.
const loop = 9;
const folders = [
  { name: 'backups', words: 'Backups', size: '32 TB', x: 0, y: 0, w: 128, h: 118, from: 0 },
  { name: 'videos', words: 'Videos', size: '16 TB', x: 132, y: 0, w: 108, h: 70, from: 2.9 },
  { name: 'files', words: 'Files', size: '7 TB', x: 132, y: 74, w: 72, h: 44, from: 5.8 },
];
const others = [
  { x: 208, y: 74, w: 32, h: 20 },
  { x: 208, y: 98, w: 32, h: 20 },
];
const until = (from: number) => Math.min(from + 2.9, 8.7);

export const { Hero, Compact } = makeDrawing({
  name: 'treemap',
  loop,
  width: 240,
  height: 146,
  scale: 1.5,
  tracks: Object.fromEntries(
    folders.map(({ name, from }) => [name, shown(loop, from, until(from))])
  ),
  part: (
    <>
      {[...folders, ...others].map(({ x, y, w, h }) => (
        <rect
          className="fill-(--chart-petrol)/20"
          height={h}
          key={`${x} ${y}`}
          rx={6}
          width={w}
          x={x}
          y={y}
        />
      ))}
      {folders.map(({ name, words, size, x, y, w, h }) => (
        <g key={name}>
          <Label size={13} x={x + 10} y={y + 16}>
            {words}
          </Label>
          <g className={`treemap-${name}`}>
            <rect className="fill-(--chart-petrol)" height={h} rx={6} width={w} x={x} y={y} />
            <Label className="fill-white" size={13} x={x + 10} y={y + 16}>
              {words}
            </Label>
            <Label size={13} x={0} y={136}>
              {size}
            </Label>
            <Quiet size={13} x={46} y={136}>
              of 58 TB
            </Quiet>
          </g>
        </g>
      ))}
    </>
  ),
});
