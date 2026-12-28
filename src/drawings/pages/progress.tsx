import { makeDrawing, type Stop, shown } from '@/drawings/kit';
import { Label, Quiet } from '@/drawings/ui';

const loop = 8;
const steps = [
  { key: 'quarter', value: 0.25, words: '25%', from: 0, to: 1.8 },
  { key: 'half', value: 0.5, words: '50%', from: 1.8, to: 3.4 },
  { key: 'most', value: 0.75, words: '75%', from: 3.4, to: 5 },
  { key: 'done', value: 1, words: 'Done', from: 5, to: 7.5 },
];
const bar: Stop[] = [
  ...steps.flatMap(({ value, from, to }): Stop[] => [
    [from === 0 ? 0 : from + 0.5, `transform:scaleX(${value});opacity:1`],
    [to, `transform:scaleX(${value});opacity:1`],
  ]),
  [7.7, 'transform:scaleX(1);opacity:0'],
  [7.71, 'transform:scaleX(.25);opacity:0'],
  [loop, 'transform:scaleX(.25);opacity:1'],
];

export const { Hero, Compact } = makeDrawing({
  name: 'progress',
  loop,
  width: 300,
  height: 42,
  scale: 1.5,
  tracks: {
    bar,
    ...Object.fromEntries(steps.map(({ key, from, to }) => [key, shown(loop, from, to)])),
  },
  part: (
    <>
      <Label x={0} y={8}>
        Export data
      </Label>
      {steps.map(({ key, words }) => (
        <Quiet key={key} x={300} y={8} anchor="end" className={`progress-${key}`}>
          {words}
        </Quiet>
      ))}
      <g style={{ clipPath: 'inset(0 round 3px)' }}>
        <rect y="28" width="300" height="6" className="fill-input" />
        <rect y="28" width="300" height="6" className="progress-bar fill-primary" />
      </g>
    </>
  ),
});
