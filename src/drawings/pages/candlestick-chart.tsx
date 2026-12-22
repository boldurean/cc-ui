import { makeDrawing, opacity } from '@/drawings/kit';
import { lineThrough, type Point } from '@/drawings/shapes';
import { Label, Quiet, Rule } from '@/drawings/ui';

// One day, twice: as the way the price went, and as one candle. Four places are the same in both.
const loop = 9;
const day: Point[] = [
  [8, 98],
  [28, 112],
  [48, 132],
  [66, 110],
  [84, 84],
  [104, 50],
  [118, 20],
  [136, 36],
  [152, 44],
];
const prices = [
  { name: 'open', words: 'Open', price: '€196', x: 8, y: 98, from: 0 },
  { name: 'low', words: 'Low', price: '€188', x: 48, y: 132, from: 2.2 },
  { name: 'high', words: 'High', price: '€228', x: 118, y: 20, from: 4.4 },
  { name: 'close', words: 'Close', price: '€218', x: 152, y: 44, from: 6.6 },
].map((price) => ({ ...price, to: Math.min(price.from + 2.2, 8.7) }));

const quiet = 0.6;
const lit = (from: number, to: number) =>
  from === 0
    ? opacity([0, 1], [to, 1], [to + 0.2, quiet], [loop - 0.2, quiet], [loop, 1])
    : opacity(
        [0, quiet],
        [from, quiet],
        [from + 0.2, 1],
        [to, 1],
        [to + 0.2, quiet],
        [loop, quiet]
      );

export const { Hero, Compact } = makeDrawing({
  name: 'candlestick-chart',
  loop,
  width: 300,
  height: 156,
  scale: 1.4,
  tracks: Object.fromEntries(prices.map(({ name, from, to }) => [name, lit(from, to)])),
  part: (
    <>
      <Rule d="M0 146H160" />
      <path className="stroke-(--chart-gray)" d={lineThrough(day)} strokeWidth="2" />
      <path className="stroke-(--chart-teal)" d="M200 20V132" strokeWidth="2" />
      <rect className="fill-(--chart-teal)" height={54} rx={4} width={26} x={187} y={44} />
      {prices.map(({ name, words, price, x, y }) => (
        <g className={`candlestick-chart-${name}`} key={name}>
          <path className="stroke-draw-line" d={`M${x + 8} ${y}H228`} strokeDasharray="2 4" />
          <circle
            className="fill-background stroke-foreground"
            cx={x}
            cy={y}
            r="4.5"
            strokeWidth="1.5"
          />
          <Quiet size={12} x={234} y={y}>
            {words}
          </Quiet>
          <Label anchor="end" size={12} x={300} y={y}>
            {price}
          </Label>
        </g>
      ))}
    </>
  ),
});
