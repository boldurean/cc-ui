import { makeDrawing, Measure, Note } from '@/drawings/kit';
import { LoaderDots } from '@/drawings/ui';

// The loader's dot grid: two rows on a 6 px pitch. A lit cell holds a 3 px dot, the rest is empty.
const columns = 24;
const width = columns * 6 - 3;
const scale = 3.2;

export const { Hero, Compact } = makeDrawing({
  name: 'paper-loader',
  loop: 1,
  width,
  height: 9,
  scale,
  tracks: {},
  part: (
    <>
      {[1.5, 7.5].flatMap((cy) =>
        Array.from({ length: columns }, (_, index) => (
          <circle
            key={`${cy}-${index}`}
            cx={index * 6 + 1.5}
            cy={cy}
            r="1.5"
            className="fill-foreground/6"
          />
        ))
      )}
      <LoaderDots x={0} y={0} columns={columns} seed="paper loader" className="fill-loader" />
    </>
  ),
  notes: ({ x, y }) => (
    <>
      <Measure from={x(1.5)} to={x(7.5)} at={y(-12)} foot={y(-3)} label="" />
      <Note x={x(11)} y={y(-12)}>
        6 px from dot to dot
      </Note>
      <Measure from={x(0)} to={x(3)} at={y(20)} foot={y(12)} label="" />
      <Note x={x(11)} y={y(20)}>
        3 px wide
      </Note>
    </>
  ),
});
